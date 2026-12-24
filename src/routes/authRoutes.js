const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const { loginLimiter, registerLimiter } = require('../middlewares/rateLimitMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');


router.post('/register',registerLimiter,authController.register);
router.post('/login',loginLimiter,authController.login);
router.get('/me',authMiddleware.authenticateToken,authController.getMe);

module.exports = router;