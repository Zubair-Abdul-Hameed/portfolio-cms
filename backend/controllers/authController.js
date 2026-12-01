// portfolio-cms\backend\controllers\authController.js

const User = require("../models/User.js");
const jwt = require("jsonwebtoken");
const validator = require("validator");
const AppError = require("../utils/AppError.js");

// Create the Token
const login = async (req, res) => {
  const { email, password } = req.body ?? {};
  //checks if email is a string and is not empty
  if (typeof email !== "string" || email.trim() === "") {
    throw new AppError("Email is required", 400);
  }
  //check if the email format is correct
  if (!validator.isEmail(email)) {
    throw new AppError("Invalid email format", 400);
  }
  if (typeof password !== "string" || password.length === 0) {
    throw new AppError("Password is required", 400);
  }
  const admin = await User.findOne({ email: email.trim() });
  // Use this when the code grows, cos when the code grows and nesting becomes deep,
  // successful routes becomes harder to see at first glance,
  // this style/pattern of writing code is called "early-return-style guard checks."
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
