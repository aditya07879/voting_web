const express = require('express');
const router = express.Router();
const User = require('../models/user');
const { jwtAuthMiddleware, generateToken } = require('../jwt');


router.get('/signup', (req, res) => {
  res.render('signup');
});


router.get('/login', (req, res) => {
  res.render('login');
});


router.post('/signup', async (req, res) => {
  try {
    const data = req.body;

   
    const adminUser = await User.findOne({ role: 'admin' });
    if (data.role === 'admin' && adminUser) {
      return res.render('error', { message: 'Admin user already exists' });
    }

   
    if (!/^\d{12}$/.test(data.aadharCardNumber)) {
      return res.render('error', { message: 'Aadhar Card Number must be 12 digits' });
    }

 
    const existingUser = await User.findOne({ aadharCardNumber: data.aadharCardNumber });
    if (existingUser) {
      return res.render('error', { message: 'User with this Aadhar already exists' });
    }

 
    const newUser = new User(data);
    const response = await newUser.save();
    console.log(' User registered:', response.name);

    
    res.redirect('/user/login');
  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Internal Server Error' });
  }
});


router.post('/login', async (req, res) => {
  try {
    const { aadharCardNumber, password } = req.body;

    if (!aadharCardNumber || !password) {
      return res.render('error', { message: 'Aadhar and password required' });
    }

    const user = await User.findOne({ aadharCardNumber });
    if (!user || !(await user.comparePassword(password))) {
      return res.render('error', { message: 'Invalid Aadhar or Password' });
    }

    
    const payload = { id: user.id };
    const token = generateToken(payload);

   
    res.cookie('token', token, { httpOnly: true });
    console.log('✅ Logged in:', user.name);


    res.redirect('/candidate');
  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Internal Server Error' });
  }
});


router.get('/profile', jwtAuthMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.render('profile', { user });
  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Error loading profile' });
  }
});


router.post('/profile/password', jwtAuthMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);

    if (!user || !(await user.comparePassword(currentPassword))) {
      return res.render('error', { message: 'Invalid current password' });
    }

    user.password = newPassword;
    await user.save();

    console.log(' Password updated for:', user.name);
    res.redirect('/user/profile');
  } catch (err) {
    console.error(err);
    res.render('error', { message: 'Internal Server Error' });
  }
});

module.exports = router;
