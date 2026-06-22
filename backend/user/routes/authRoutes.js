const express = require('express');
const { login, me, register } = require('../controllers/authController');
const authMiddleware = require('../../shared/middleware/authMiddleware');
const requireRole = require('../../shared/middleware/roleMiddleware');
const asyncHandler = require('../../shared/utils/asyncHandler');

const router = express.Router();

router.post('/register', asyncHandler(register));
router.post('/login', asyncHandler(login));
router.get('/me', authMiddleware, requireRole('user'), asyncHandler(me));
router.get('/verify', authMiddleware, requireRole('user'), (req, res) => {
  res.json({ valid: true, user: req.user });
});

module.exports = router;
