const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

/* Get All Courses */
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* Get Single Course */
router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* Search Courses */
router.get("/search/:keyword", async (req, res) => {
  try {
    const courses = await Course.find({
      title: {
        $regex: req.params.keyword,
        $options: "i",
      },
    });

    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* Add Course */
router.post("/add", async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      image,
      category,
      instructor,
      duration,
      rating,
      students,
    } = req.body;

    const course = await Course.create({
      title,
      description,
      price,
      image,
      category,
      instructor,
      duration,
      rating,
      students,
    });

    res.status(201).json({
      message: "Course Added Successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* Delete Course */
router.delete("/:id", async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    res.status(200).json({
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
