// portfolio-cms\backend\routes\authRoutes.js

const express = require("express");
const { login } = require("../controllers/authController.js");
const authRouter = express.Router();

// api/auth/login/
authRouter.post("/login", login);

module.exports = authRouter;
