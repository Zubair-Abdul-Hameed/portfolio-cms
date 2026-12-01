// portfolio-cms\backend\models\About.js

const mongoose = require("mongoose");

// Defaults ensure optional fields are included in the API response,
// allowing the frontend to access them even when no value is provided.
const aboutSchema = new mongoose.Schema(
  {
    photo: {
      url: {
        type: String,
        trim: true,
        default: "",
      },
      publicId: {
        type: String,
        trim: true,
        default: "",
      },
    },
    fullName: {
      type: String,
      trim: true,
      maxlength: [60, "Full name is too long"],
      default: "",
    },
    title: {
      type: String,
      trim: true,
      maxlength: [60, "Title is too long"],
      default: "",
    },
    oneLiner: {
      type: String,
      trim: true,
      maxlength: [160, "One-liner is too long"],
      default: "",
    },
    bioHeading: {
      type: String,
      trim: true,
      maxlength: [100, "Bio Heading is too long"],
      default: "",
    },
    bio: {
      type: String,
      trim: true,
      maxlength: [1500, "Bio is too long"],
      default: "",
    },
    // Mongoose implicitly defaults arrays to [], so no explicit default is needed.
    hobbies: [
      {
        type: String,
        trim: true,
      },
    ],
    cvUrl: {
      type: String,
      trim: true,
      default: "",
    },
    resumeUrl: {
      type: String,
      trim: true,
      default: "",
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },
    githubUrl: {
      type: String,
      trim: true,
      default: "",
    },
    linkedinUrl: {
      type: String,
      trim: true,
      default: "",
    },
    xUrl: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("About", aboutSchema);
