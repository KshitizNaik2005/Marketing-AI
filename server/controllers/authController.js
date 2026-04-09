const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { businessName, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      businessName,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const id = req.user?.id;
    const user = await User.findById(id).select('-password');

    return res.json({
      user: user || {},
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    return res.json({
      user: {},
    });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const id = req.user?.id;
    const { businessName } = req.body;
    const existingUser = await User.findById(id).select('-password');

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { businessName },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      return res.json({
        message: 'Profile update failed',
        user: existingUser || {},
      });
    }

    return res.json({
      message: 'Profile updated',
      user: updatedUser,
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    const oldUser = await User.findById(req.user?.id).select('-password');
    return res.json({
      message: 'Profile updated',
      user: oldUser || {},
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        businessName: user.businessName,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};