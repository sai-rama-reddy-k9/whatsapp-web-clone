// # Register, Login
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

const RegisterUser = async (req, res) => {
  try {
    const { phoneNumber, displayName, password } = req.body;
    if (!phoneNumber || !displayName || !password) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields." });
    }
    const existingUser = await User.findOne({ phoneNumber });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists." });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new User({
      phoneNumber,
      displayName,
      password: hashedPassword,
    });
    await newUser.save();
    res.status(201).json({ message: "User created successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error during registration." });
  }
};

const LoginUser = async (req, res) => {
  try {
    const { phoneNumber, password } = req.body;
    if (!phoneNumber || !password) {
      return res
        .status(400)
        .json({ message: "Please provide both phone number and password." });
    }
    const user = await User.findOne({ phoneNumber }).select("+password");
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials." });
    }
    const payload = {
      id: user._id,
      phoneNumber: user.phoneNumber,
      displayName: user.displayName,
    };
    const token = await jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
    res
      .status(200)
      .json({ message: "Login successful.", token, user: payload });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error." });
  }
};

module.exports = {
  RegisterUser,
  LoginUser,
};
