// portfolio-cms\backend\routes\aboutRoutes.js

const express = require("express");
const authenticate = require("../middleware/authMiddleware.js");
const {
  getAbout,
  updateAbout,
  updateAboutPhoto,
} = require("../controllers/aboutController.js");

const aboutRouter = express.Router();

// GET api/about/
aboutRouter.get("/", getAbout);

// PATCH api/about/
aboutRouter.patch("/", authenticate, updateAbout);

// PATCH api/about/photo
// aboutRouter.patch("/photo", authenticate, updateAboutPhoto)

module.exports = aboutRouter;
