const express = require("express");
const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* Enroll Course */

router.post("/", auth, async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "Course ID is required",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const existingEnrollment = await Enrollment.findOne({
      userId: req.user.id,
      courseId,
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: "Already enrolled in this course",
      });
    }

    const enrollment = await Enrollment.create({
      userId: req.user.id,
      courseId,
      paymentStatus: "Paid",
    });

    await Course.findByIdAndUpdate(courseId, {
      $inc: {
        students: 1,
      },
    });

    res.status(201).json({
      success: true,
      message: "Enrollment Successful",
      enrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/* My Courses */

router.get("/my-courses", auth, async (req, res) => {
  try {
    const courses = await Enrollment.find({
      userId: req.user.id,
    })
      .populate("courseId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/* Dashboard Stats */

router.get("/stats", auth, async (req, res) => {
  try {
    const totalEnrollments = await Enrollment.countDocuments({
      userId: req.user.id,
    });

    const myCourses = await Enrollment.find({
      userId: req.user.id,
    }).populate("courseId");

    const totalSpent = myCourses.reduce(
      (sum, item) => sum + item.courseId.price,
      0
    );

    res.status(200).json({
      success: true,
      totalEnrollments,
      totalSpent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/* Remove Enrollment */

router.delete("/:id", auth, async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }

    if (enrollment.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    await Course.findByIdAndUpdate(enrollment.courseId, {
      $inc: {
        students: -1,
      },
    });

    await Enrollment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Enrollment removed successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
