const express = require('express');
const router = express.Router();
const { register, login, requestOtp, verifyOtp, getCurrentUser } = require('../controllers/authController');
const auth = require('../middlewares/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/otp/request', requestOtp);
router.post('/otp/verify', verifyOtp);

// Protected: get current user
router.get('/me', auth, getCurrentUser);

module.exports = router;
