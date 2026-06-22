const express = require('express');
const { login, register, verifyToken } = require('../controllers/authController');
const authMiddleware = require('../../shared/middleware/authMiddleware');
const requireRole = require('../../shared/middleware/roleMiddleware');
const asyncHandler = require('../../shared/utils/asyncHandler');

const router = express.Router();

router.post('/login', asyncHandler(login));
router.post('/register', asyncHandler(register));
router.get('/verify', authMiddleware, requireRole('admin'), asyncHandler(verifyToken));

module.exports = router;
