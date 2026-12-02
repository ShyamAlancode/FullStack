const dns = require("dns");
const mongoose = require("mongoose");

// Connect the application to MongoDB.
const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error("MongoDB connection failed: MONGO_URI is not set in .env");
    process.exit(1);
  }

  if (process.env.MONGO_URI.startsWith("mongodb+srv://")) {
    // Bypass local/ISP DNS resolvers that refuse SRV lookups
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
