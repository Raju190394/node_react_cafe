const express = require('express');
const router = express.Router();
const controller = require('../controllers/category.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.post('/', [verifyToken, isAdmin], controller.create);
router.get('/', controller.findAll);
router.get('/:id', controller.findOne);
router.put('/:id', [verifyToken, isAdmin], controller.update);
router.delete('/:id', [verifyToken, isAdmin], controller.delete);

module.exports = router;
