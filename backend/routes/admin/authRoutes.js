 const express = require("express");
const router = express.Router();
const {
  adminLogin,
  adminRegister,
  adminProfile,
  adminLogout,
} = require("../../controllers/admin/authController");
const { protectAdmin } = require("../../middleware/authMiddleware");
const { isSuperAdmin } = require("../../middleware/adminMiddleware");

// Public routes
router.post("/login", adminLogin);

// Superadmin only
router.post("/register", protectAdmin, isSuperAdmin, adminRegister);

// Private routes
router.get("/profile", protectAdmin, adminProfile);
router.post("/logout", protectAdmin, adminLogout);

module.exports = router;