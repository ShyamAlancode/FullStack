const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

// Sign a JWT for the user and store it in an HTTP-only cookie.
const issueToken = (userId, res) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000
  });

  return token;
};

// POST /api/auth/register
const register_user = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email and password"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing_user = await User.findOne({ email: normalizedEmail });

    if (existing_user) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email"
      });
    }

    const hashed_password = await bcrypt.hash(password, 10);
    const new_user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashed_password
    });

    const token = issueToken(new_user._id.toString(), res);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: new_user._id,
        name: new_user.name,
        email: new_user.email
      }
    });
  } catch (err) {
    console.error("Error in registering user:", err.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// POST /api/auth/login
const login_user = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing_user = await User.findOne({ email: normalizedEmail }).select("+password");

    if (!existing_user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const is_password_valid = await bcrypt.compare(password, existing_user.password);

    if (!is_password_valid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const token = issueToken(existing_user._id.toString(), res);

    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      token,
      user: {
        id: existing_user._id,
        name: existing_user.name,
        email: existing_user.email
      }
    });
  } catch (err) {
    console.error("Error in logging in user:", err.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

// POST /api/auth/logout
const logout_user = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax"
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
};

// GET /api/auth/me
const get_me = (req, res) => {
  return res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email
    }
  });
};

module.exports = {
  register_user,
  login_user,
  logout_user,
  get_me
};
