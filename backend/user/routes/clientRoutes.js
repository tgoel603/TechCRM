const express = require('express');
const { list, create, update, remove } = require('../controllers/clientController');
const authMiddleware = require('../../shared/middleware/authMiddleware');
const requireRole = require('../../shared/middleware/roleMiddleware');
const asyncHandler = require('../../shared/utils/asyncHandler');

const router = express.Router();

router.use(authMiddleware, requireRole('user'));

router.get('/', asyncHandler(list));
router.post('/', asyncHandler(create));
router.put('/:id', asyncHandler(update));
router.delete('/:id', asyncHandler(remove));

module.exports = router;