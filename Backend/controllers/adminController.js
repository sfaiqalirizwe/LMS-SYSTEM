import Course from "../models/Course.js";

// =====================================
// GET ALL COURSES
// =====================================

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("trainerId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses
    });
  } catch (error) {
    console.error("Get all courses error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// =====================================
// APPROVE COURSE
// =====================================

export const approveCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found"
      });
    }

    course.status = "approved";

    await course.save();

    res.status(200).json({
      success: true,
      message: "Course approved successfully",
      course
    });
  } catch (error) {
    console.error("Approve course error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// =====================================
// REJECT COURSE
// =====================================

export const rejectCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found"
      });
    }

    course.status = "rejected";

    await course.save();

    res.status(200).json({
      success: true,
      message: "Course rejected successfully",
      course
    });
  } catch (error) {
    console.error("Reject course error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};