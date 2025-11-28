const express = require('express');
const router = express.Router();
const controller = require('../controllers/menu.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

router.post('/', [verifyToken, isAdmin, upload.single('image')], controller.create);
router.get('/', controller.findAll);
router.get('/:id', controller.findOne);
router.put('/:id', [verifyToken, isAdmin, upload.single('image')], controller.update);
router.delete('/:id', [verifyToken, isAdmin], controller.delete);

module.exports = router;
