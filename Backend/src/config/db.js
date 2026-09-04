const mongoose = require('mongoose');
const dns = require('dns');

// Ensure reliable DNS resolution for MongoDB Atlas SRV records
try {
  dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (err) {
  console.warn("DNS server configuration warning:", err.message);
}

// Connection event listeners
mongoose.connection.on('connected', () => {
  console.log("Database connected successfully to:", mongoose.connection.name || "MongoDB Atlas");
});

mongoose.connection.on('error', (err) => {
  console.error("MongoDB connection error:", err.message);
});

mongoose.connection.on('disconnected', () => {
  console.warn("MongoDB disconnected. Attempting reconnection...");
});

let isConnecting = false;

async function connectDB(retries = 5, delay = 3000) {
  if (mongoose.connection.readyState === 1) {
    return;
  }
  if (isConnecting) {
    return;
  }

  if (!process.env.MONGODB_URI) {
    console.error("CRITICAL: MONGODB_URI is not defined in environment variables!");
    return;
  }

  isConnecting = true;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
      });
      isConnecting = false;
      return;
    } catch (err) {
      console.error(`Database connection attempt ${attempt}/${retries} failed:`, err.message);
      if (attempt < retries) {
        console.log(`Retrying database connection in ${delay / 1000}s...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  isConnecting = false;
  console.error("CRITICAL: Could not establish database connection after maximum retries.");
}

module.exports = connectDB;