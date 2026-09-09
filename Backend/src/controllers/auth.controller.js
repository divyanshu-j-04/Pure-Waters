const passport = require("passport");
const jwt = require("jsonwebtoken");
require("../config/passport");

const authController = (req, res, next) => {
  passport.authenticate(
    "google-token-strategy",
    { session: false },
    (err, user, info) => {
      if (err || !user) {
        console.error("Authentication failed error:", err || info);
        return res
          .status(401)
          .json({
            message: "Authentication failed",
            error: err?.message || info?.message || "Unauthorized",
          });
      }

      if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is not defined in environment variables");
        return res.status(500).json({ message: "Server configuration error" });
      }

      const jwtToken = jwt.sign(
        {
          id: user._id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET,
        { expiresIn: "7d" },
      );

      const isSecure =
        process.env.NODE_ENV === "production" ||
        req.secure ||
        req.headers["x-forwarded-proto"] === "https";

      res.cookie("token", jwtToken, {
        httpOnly: true,
        secure: isSecure,
        sameSite: isSecure ? "none" : "lax",
        partitioned: true,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      return res.status(200).json({
        success: true,
        message: "Authentication successful",
        token: jwtToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          mobileNumber: user.mobileNumber,
        },
      });
    },
  )(req, res, next);
};

const verifyMe = (req, res) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ success: false, message: "No token found" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return res.status(200).json({ success: true, user: decoded });
  } catch (err) {
    console.error("Token verification failed: ", err);
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};

module.exports = { authController, verifyMe };
