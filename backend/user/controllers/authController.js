const User = require("../models/userModel");
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} = require("../config/jwtConfig");

// Helper: send tokens
const sendTokenResponse = async (user, statusCode, res, message) => {
  const payload = { id: user.id, role: user.role };

  const accessToken  = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  // Save refresh token + lastLogin
  await user.update({ refreshToken, lastLogin: new Date() });

  const safeUser = user.toSafeJSON();

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };

  res
    .status(statusCode)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, { ...cookieOptions, path: "/api/user/auth/refresh-token" })
    .json({ success: true, message, data: { user: safeUser, accessToken, refreshToken } });
};

// POST /api/user/auth/signup
const signup = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Name, email aur password zaroori hain." });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ success: false, message: "Yeh email already registered hai." });
    }

    const user = await User.create({
      name,
      email,
      password,
      phone: phone || null,
      role: role || "user",
    });

    return sendTokenResponse(user, 201, res, "Account ban gaya!");
  } catch (error) {
    console.error("Signup error:", error);
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({ success: false, message: error.errors[0].message });
    }
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// POST /api/user/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email aur password daalo." });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ success: false, message: "Email ya password galat hai." });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: "Account deactivate ho gaya hai." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Email ya password galat hai." });
    }

    return sendTokenResponse(user, 200, res, "Login successful!");
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// POST /api/user/auth/logout
const logout = async (req, res) => {
  try {
    await req.user.update({ refreshToken: null });
    res.clearCookie("accessToken").clearCookie("refreshToken").status(200).json({
      success: true,
      message: "Logout ho gaye.",
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// POST /api/user/auth/refresh-token
const refreshToken = async (req, res) => {
  try {
    const token = req.body.refreshToken || req.cookies?.refreshToken;
    if (!token) {
      return res.status(401).json({ success: false, message: "Refresh token chahiye." });
    }

    const decoded = verifyRefreshToken(token);
    const user    = await User.findOne({ where: { id: decoded.id, refreshToken: token } });

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid refresh token." });
    }

    return sendTokenResponse(user, 200, res, "Token refresh ho gaya.");
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid ya expired token." });
  }
};

// GET /api/user/auth/me
const getProfile = async (req, res) => {
  try {
    return res.status(200).json({ success: true, data: { user: req.user.toSafeJSON() } });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// PUT /api/user/auth/me
const updateProfile = async (req, res) => {
  try {
    const { name, phone, profileImage } = req.body;
    await req.user.update({ name, phone, profileImage });
    return res.status(200).json({ success: true, message: "Profile update ho gaya.", data: { user: req.user.toSafeJSON() } });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// PUT /api/user/auth/change-password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: "Dono passwords chahiye." });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ success: false, message: "Naya password kam se kam 6 characters ka ho." });
    }

    const isMatch = await req.user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Purana password galat hai." });
    }

    await req.user.update({ password: newPassword });
    return res.status(200).json({ success: true, message: "Password change ho gaya." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

module.exports = { signup, login, logout, refreshToken, getProfile, updateProfile, changePassword };
