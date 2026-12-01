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

  res.status(statusCode).json({ message: message });
};

module.exports = errorMiddleware;
