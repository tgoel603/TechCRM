 const express = require('express');
const router = express.Router();
const { login, register, verifyToken } = require('../../controllers/admin/authController');
const authMiddleware = require('../../middleware/authMiddleware');

router.post('/login', login);
router.post('/register', register);
router.get('/verify', authMiddleware, verifyToken);

module.exports = router;