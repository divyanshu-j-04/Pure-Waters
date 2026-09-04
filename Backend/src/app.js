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

const mongoose = require("mongoose");

try {
  dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);
} catch (err) {
  console.warn("Could not set DNS servers:", err.message);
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
  const dbState = mongoose.connection.readyState;
  const states = { 0: "disconnected", 1: "connected", 2: "connecting", 3: "disconnecting" };
  const isHealthy = dbState === 1;

  res.status(isHealthy ? 200 : 503).json({
    status: isHealthy ? "ok" : "degraded",
    message: isHealthy ? "Server and database are healthy" : "Database is not connected",
    database: states[dbState] || "unknown",
    timestamp: new Date().toISOString(),
  });
});

app.post("/health", (req, res) => {
  const dbState = mongoose.connection.readyState;
  res.status(200).json({ status: "ok", message: "Server is healthy", databaseState: dbState });
});

// Guard API routes: Fail fast if database is disconnected instead of buffering 10s
app.use("/api", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: "Database connection is not ready. Please try again in a moment.",
    });
  }
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", productRoutes);
app.use("/api/user", productRoutes);
app.use("/api/user", orderRoutes);
app.use("/api/admin", orderRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Unhandled API Error:", err);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;
