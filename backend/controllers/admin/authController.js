 const Admin = require("../../models/Admin");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Token generate karo
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// @desc    Admin Login
// @route   POST /api/admin/auth/login
// @access  Public
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email aur password dono required hain",
      });
    }

    // Admin dhundo
    const admin = await Admin.findOne({ where: { email } });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email ya password",
      });
    }

    // Active hai ya nahi
    if (!admin.isActive) {
      return res.status(401).json({
        success: false,
        message: "Account deactivated hai, admin se contact karo",
      });
    }

    // Password match karo
    const isMatch = await admin.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email ya password",
      });
    }

    // Last login update karo
    admin.lastLogin = new Date();
    await admin.save();

    // Token banao
    const token = generateToken(admin.id, admin.role);

    res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        avatar: admin.avatar,
      },
    });
  } catch (error) {
    console.error("Admin Login Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Admin Register (sirf superadmin kar sakta hai)
// @route   POST /api/admin/auth/register
// @access  Private (superadmin only)
const adminRegister = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email aur password required hain",
      });
    }

    // Email already exists?
    const existingAdmin = await Admin.findOne({ where: { email } });
    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: "Ye email already registered hai",
      });
    }

    // Admin banao
    const admin = await Admin.create({
      name,
      email,
      password,
      role: role || "admin",
    });

    const token = generateToken(admin.id, admin.role);

    res.status(201).json({
      success: true,
      message: "Admin successfully created!",
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Admin Register Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Admin Profile
// @route   GET /api/admin/auth/profile
// @access  Private
const adminProfile = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.admin.id, {
      attributes: { exclude: ["password"] },
    });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin nahi mila",
      });
    }

    res.status(200).json({
      success: true,
      admin,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Admin Logout
// @route   POST /api/admin/auth/logout
// @access  Private
const adminLogout = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logout successful!",
  });
};

module.exports = {
  adminLogin,
  adminRegister,
  adminProfile,
  adminLogout,
};