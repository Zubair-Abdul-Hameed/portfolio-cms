const User = require("../models/User.js");
const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError.js");

// Create the Token
const login = async (req, res) => {
  const { email, password } = req.body;
  const admin = await User.findOne({ email: email });
  // Use this when the code grows, cos when the code grows and nesting becomes deep,
  // successful routes becomes harder to see at first
  // glance, this style/pattern of writing code is called "early-return-style guard checks."
  if (!admin) {
    throw new AppError("Invalid Credentials", 401);
  }

  const isMatched = await admin.matchPassword(password);

  if (!isMatched) {
    throw new AppError("Invalid Credentials", 401);
  }

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });

  res.status(200).json({ token });
};


module.exports = { login };
