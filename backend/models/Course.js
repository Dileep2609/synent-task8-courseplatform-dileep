const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      default: "Programming",
    },

    instructor: {
      type: String,
      default: "CourseHub Instructor",
    },

    duration: {
      type: String,
      default: "8 Weeks",
    },

    rating: {
      type: Number,
      default: 4.8,
    },

    students: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Course", courseSchema);
