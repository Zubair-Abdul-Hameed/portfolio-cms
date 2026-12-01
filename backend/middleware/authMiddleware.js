// portfolio-cms\backend\middleware\authMiddleware.js

//Main job: check the JWT_token.

const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError.js");

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new AppError("Unauthorized", 401);
  }

  const elementCount = authHeader.split(" ").length;
  if (!(elementCount === 2)) {
    throw new AppError("Unauthorized", 401);
  }

  const scheme = authHeader.split(" ")[0];
  const token = authHeader.split(" ")[1];
  if (!(scheme === "Bearer")) {
    throw new AppError("Unauthorized", 401);
  }

  try {
    const decodedPayload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedPayload;
    next();
  } catch (err) {
    next(new AppError(err.message, 401));
  }
};

module.exports = authenticate;
