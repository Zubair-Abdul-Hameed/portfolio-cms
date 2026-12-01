// portfolio-cms\backend\server.js

require("dotenv").config();

const express = require("express");
const cors = require("cors"); //Adds a header to the response that tell the browser which origin's js can read it
const connectDB = require("./config/db.js");
const errorMiddleware = require("./middleware/errorMiddleware.js");
// const AppError = require("./utils/AppError.js")
const authRouter = require("./routes/authRoutes.js");
const aboutRouter = require("./routes/aboutRoutes.js");

const app = express();

process.on("unhandledRejection", (err) => {
  console.log("Unhandled Rejection:", err);
});
// Does this work? Find out, also find out why we doing this?
// process.on("unhandledRejection", (err) => {
//   throw new AppError(err.message, 500)
// });` "me from the future, no it doesn't, Because the error is being thrown outside the normal Express request-handling flow."
process.on("uncaughtException", (err) => {
  console.log("Uncaught Exception:", err);
  process.exit(1);
});
app.use(express.json());
app.use(cors());

app.use("/api/auth", authRouter);
app.use("/api/about", aboutRouter);
app.get("/", (req, res) => {
  res.send("CONNECTED!!");
});

// A not found route
app.use((req, res, next) => {
  res.status(404).json({ message: `Cannot ${req.method} ${req.originalUrl}` });
});

app.use(errorMiddleware);

const startServer = async () => {
  await connectDB();
  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`connected to http://localhost:${port}/`);
  });
};

startServer();
