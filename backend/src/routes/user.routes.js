const express = require('express');
const router = express.Router();
const controller = require('../controllers/user.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.get('/', [verifyToken, isAdmin], controller.findAll);
router.put('/:id/block', [verifyToken, isAdmin], controller.toggleBlock);

module.exports = router;
