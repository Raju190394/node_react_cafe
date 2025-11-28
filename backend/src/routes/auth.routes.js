const express = require('express');
const router = express.Router();
const controller = require('../controllers/auth.controller');
const { check } = require('express-validator');

router.post(
    '/register',
    [
        check('email', 'Please include a valid email').isEmail(),
        check('password', 'Password must be 6 or more characters').isLength({ min: 6 }),
        check('name', 'Name is required').not().isEmpty()
    ],
    controller.register
);

router.post('/login', controller.login);

module.exports = router;
