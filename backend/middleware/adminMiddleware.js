 // Superadmin check karo
const isSuperAdmin = (req, res, next) => {
  if (req.admin && req.admin.role === "superadmin") {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Access denied, superadmin required hai",
    });
  }
};

// Admin ya superadmin check karo
const isAdmin = (req, res, next) => {
  if (
    req.admin &&
    (req.admin.role === "admin" || req.admin.role === "superadmin")
  ) {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: "Access denied, admin required hai",
    });
  }
};

module.exports = { isSuperAdmin, isAdmin };