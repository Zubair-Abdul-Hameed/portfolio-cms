// portfolio-cms\backend\middleware\errorMiddleware.js

const errorMiddleware = (err, req, res, next) => {
  console.error(err.stack);
  let statusCode = 500;
  let message = "Something went wrong on the server";
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = err.message;
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = err.message;
  //handles errors I throw myself
  } else if (err.statusCode) {
    statusCode = err.statusCode;
    message = err.message;
  }
  //I believe I am not catching this errors once the below are commented,
  //your else if (err.statusCode) prolly doesn't catch it because this is error caused by jwt not one you throw,
  //so it has no err.statusCode.
  // else if(err.name === "TokenExpiredError" || err.name === "JsonWebTokenError" || err.name === "NotBeforeError") {
  //   message = err.message
  //   statusCode = 401
  // }
  res.status(statusCode).json({ message: message });
};

module.exports = errorMiddleware;
