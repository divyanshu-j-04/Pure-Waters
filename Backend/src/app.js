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

const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== "production") {
        callback(null, true);
      } else {
        callback(new Error(`Origin ${origin} not allowed by CORS`));
      }
    },
    credentials: true,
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
