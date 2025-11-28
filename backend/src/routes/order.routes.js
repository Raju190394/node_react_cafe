const express = require('express');
const router = express.Router();
const controller = require('../controllers/order.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.post('/', [verifyToken], controller.create);
router.get('/', [verifyToken], controller.findAll);
router.get('/:id', [verifyToken], controller.findOne);
router.put('/:id/status', [verifyToken, isAdmin], controller.updateStatus);

module.exports = router;
