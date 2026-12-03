// portfolio-cms\backend\controllers\aboutController.js

const About = require("../models/About.js");

const getAbout = async (req, res) => {
  const about = await About.findOne();
  res.status(200).json({ about });
};

const updateAbout = async (req, res) => {
  const body = req.body ?? {};
  const allowed = [
    "fullName",
    "title",
    "oneLiner",
    "bioHeading",
    "bio",
    "hobbies",
    "cvUrl",
    "resumeUrl",
    "email",
    "githubUrl",
    "linkedinUrl",
    "xUrl",
  ];
  const update = {};
  for (const key of allowed) {
    if (body[key] !== undefined) {
      update[key] = body[key];
    }
  }

  const about = await About.findOneAndUpdate({}, update, {
    upsert: true,
    returnDocument: "after",
    runValidators: true,
  });

  res.status(200).json({ about });
};

const updateAboutPhoto = async (req, res) => {};

module.exports = { getAbout, updateAbout, updateAboutPhoto };
