require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");

const app = express();
const PORT = process.env.PORT || 3000;

// Required environment variables.
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error("Please set MONGO_URI and JWT_SECRET in your .env file");
  process.exit(1);
}

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Auth API is running" });
});

app.use("/api/auth", authRoutes);

// Handle unknown routes.
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Handle unexpected errors.
app.use((error, req, res, next) => {
  console.error("Unexpected error:", error.message);
  res.status(500).json({ success: false, message: "Internal server error" });
});

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
};

startServer();
