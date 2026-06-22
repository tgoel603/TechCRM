const express = require("express");
const router  = express.Router();

const {
  signup,
  login,
  logout,
  refreshToken,
  getProfile,
  updateProfile,
  changePassword,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Public Routes
router.post("/signup",        signup);        // POST /api/auth/signup
router.post("/login",         login);         // POST /api/auth/login
router.post("/refresh-token", refreshToken);  // POST /api/auth/refresh-token

// Protected Routes (JWT required)
router.post("/logout",           protect, logout);          // POST /api/auth/logout
router.get("/me",                protect, getProfile);      // GET  /api/auth/me
router.put("/me",                protect, updateProfile);   // PUT  /api/auth/me
router.put("/change-password",   protect, changePassword);  // PUT  /api/auth/change-password

module.exports = router;
