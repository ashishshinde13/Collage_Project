const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

exports.register = async (req, res) => {
  try {
    // Helpful debug while developing (remove or reduce in production)
    console.log('Auth register request body:', req.body);

    const { name, email, password, phone } = req.body || {};

    // Basic validation with clear messages
    const errors = {};
    if (!name || !name.toString().trim()) errors.name = 'Name is required.';
    if (!email || !email.toString().trim()) errors.email = 'Email is required.';
    if (!password || password.toString().length < 6) errors.password = 'Password must be at least 6 characters.';
    if (Object.keys(errors).length) return res.status(400).json({ errors });

    const normalizedEmail = email.toString().trim().toLowerCase();

    // check existing user
    let user = await User.findOne({ email: normalizedEmail });
    if (user) return res.status(400).json({ msg: 'User already exists with this email' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    user = new User({
      name: name.toString().trim(),
      email: normalizedEmail,
      password: hashed,
      phone: phone ? phone.toString().trim() : undefined,
    });

    await user.save();

    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    // Return created user id (non-sensitive) and token
    return res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    console.error('Register error:', err);

    // Duplicate key error handling (email unique)
    if (err.code === 11000) {
      return res.status(400).json({ msg: 'Email already registered' });
    }

    // Mongoose validation error — return readable messages
    if (err.name === 'ValidationError') {
      const errors = {};
      for (const key in err.errors) errors[key] = err.errors[key].message;
      return res.status(400).json({ errors });
    }

    return res.status(500).json({ msg: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password || '');
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// OTP: request and verify (email placeholder)
exports.requestOtp = async (req, res) => {
  try {
    const { email } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ email, name: email.split('@')[0] });
      await user.save();
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    // store hashed otp in user temporarily (for demo only)
    user.otp = crypto.createHash('sha256').update(otp).digest('hex');
    user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 minutes
    await user.save();

    // send email via nodemailer placeholder
    // real transport should be configured via env
    try {
      const transport = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      });
      await transport.sendMail({ from: process.env.EMAIL_USER, to: email, subject: 'Your OTP', text: `Your OTP is ${otp}` });
    } catch (e) {
      console.warn('Email send failed (placeholder)', e.message);
    }

    res.json({ msg: 'OTP sent' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user || !user.otp) return res.status(400).json({ msg: 'Invalid or expired OTP' });
    const hashed = crypto.createHash('sha256').update(otp).digest('hex');
    if (hashed !== user.otp || Date.now() > user.otpExpires) return res.status(400).json({ msg: 'Invalid or expired OTP' });

    user.otp = undefined; user.otpExpires = undefined; await user.save();

    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// GET current user (protected)
exports.getCurrentUser = async (req, res) => {
  try {
    // req.user is set by auth middleware (contains { id })
    if (!req.user || !req.user.id) return res.status(401).json({ msg: 'Unauthorized' });

    const user = await User.findById(req.user.id).select('-password -otp -otpExpires -__v');
    if (!user) return res.status(404).json({ msg: 'User not found' });

    res.json({ user });
  } catch (err) {
    console.error('getCurrentUser error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};
