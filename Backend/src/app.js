require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const passport = require("passport");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const dns = require("dns");

const productRoutes = require("./routes/product.route");
const authRoutes = require("./routes/auth.route");
const orderRoutes = require("./routes/order.route");

if (process.env.NODE_ENV !== "production" || process.env.CUSTOM_DNS === "true") {
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
}

const app = express();

app.set("trust proxy", 1);

const configuredOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const isOriginAllowed = (origin) => {
  if (!origin) return true; // Mobile apps, curl, server-to-server
  if (process.env.NODE_ENV !== "production") return true; // Development mode allows all origins

  const cleanOrigin = origin.trim().replace(/\/+$/, "");

  // Match configured origins (e.g. CLIENT_URL)
  if (configuredOrigins.some((allowed) => allowed === cleanOrigin)) return true;

  // Allow local development and testing origins
  if (cleanOrigin.includes("localhost") || cleanOrigin.includes("127.0.0.1")) return true;

  // Automatically allow any Vercel deployment domain (*.vercel.app)
  if (cleanOrigin.endsWith(".vercel.app")) return true;

  return false;
};

app.use(
  cors({
    origin: (origin, callback) => {
      if (isOriginAllowed(origin)) {
        callback(null, true);
      } else {
        console.warn(`[CORS Blocked] Origin: ${origin}. Configured: ${process.env.CLIENT_URL}`);
        callback(null, false);
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Cookie", "X-Requested-With", "Accept"],
    exposedHeaders: ["Set-Cookie"],
  }),
);

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

connectDB();

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Server is healthy" });
});

app.post("/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Server is healthy" });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", productRoutes);
app.use("/api/user", productRoutes);
app.use("/api/user", orderRoutes);
app.use("/api/admin", orderRoutes);

module.exports = app;
