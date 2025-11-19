const express = require('express');
const { register, verifyOTP, login, forgotPassword, resetPassword, logout } = require('../controllers/authController');
const { otpRateLimiter } = require('../middleware/rateLimit');
const { validateRegistration, validateLogin } = require('../middleware/validation');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', validateRegistration, register);
router.post('/verify-otp', verifyOTP);
router.post('/login', validateLogin, login);
router.post('/forgot-password', otpRateLimiter, forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/logout', protect, logout);

module.exports = router;