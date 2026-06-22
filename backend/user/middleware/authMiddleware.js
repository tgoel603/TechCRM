const { verifyAccessToken } = require("../config/jwtConfig");
const User = require("../models/userModel");

const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }
    if (!token && req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }
    if (!token) {
      return res.status(401).json({ success: false, message: "Token nahi mila. Login karo." });
    }

    const decoded = verifyAccessToken(token);
    const user    = await User.findOne({ where: { id: decoded.id } });

    if (!user)          return res.status(401).json({ success: false, message: "User nahi mila." });
    if (!user.isActive) return res.status(403).json({ success: false, message: "Account deactivate hai." });

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ success: false, message: "Token expire ho gaya. Dobara login karo." });
    }
    return res.status(401).json({ success: false, message: "Invalid token." });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: `Access denied for role '${req.user.role}'.` });
  }
  next();
};

module.exports = { protect, authorize };
