import Course from "../models/Course.js";

// =====================================
// CREATE COURSE
// =====================================

export const createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      videoLink,
      fees,
      courseImage
    } = req.body;

    if (!title || !description || !videoLink || fees === undefined) {
      return res.status(400).json({
        success: false,
        message: "Title, description, videoLink and fees are required"
      });
    }

    const course = await Course.create({
      title,
      description,
      videoLink,
      fees,
      courseImage: courseImage || "",
      trainerId: req.user.id,
      status: "pending"
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully and is pending approval",
      course
    });
  } catch (error) {
    console.error("Create course error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// =====================================
// GET MY COURSES - TRAINER
// =====================================

export const getMyCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      trainerId: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses
    });
  } catch (error) {
    console.error("Get trainer courses error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// =====================================
// GET APPROVED COURSES - PUBLIC
// =====================================

export const getApprovedCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      status: "approved"
    })
      .populate("trainerId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses
    });
  } catch (error) {
    console.error("Get approved courses error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// =====================================
// GET COURSE BY ID
// =====================================

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findOne({
      _id: req.params.id,
      status: "approved"
    }).populate(
      "trainerId",
      "name email"
    );

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found"
      });
    }

    res.status(200).json({
      success: true,
      course
    });
  } catch (error) {
    console.error("Get course error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// =====================================
// UPDATE COURSE
// =====================================

export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findOne({
      _id: req.params.id,
      trainerId: req.user.id
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found or you are not the owner"
      });
    }

    const {
      title,
      description,
      videoLink,
      fees,
      courseImage
    } = req.body;

    if (title !== undefined) {
      course.title = title;
    }

    if (description !== undefined) {
      course.description = description;
    }

    if (videoLink !== undefined) {
      course.videoLink = videoLink;
    }

    if (fees !== undefined) {
      course.fees = fees;
    }

    if (courseImage !== undefined) {
      course.courseImage = courseImage;
    }

    // Updated course needs approval again
    course.status = "pending";

    await course.save();

    res.status(200).json({
      success: true,
      message: "Course updated and sent for approval again",
      course
    });
  } catch (error) {
    console.error("Update course error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

// =====================================
// DELETE COURSE
// =====================================

export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findOneAndDelete({
      _id: req.params.id,
      trainerId: req.user.id
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found or you are not the owner"
      });
    }

    res.status(200).json({
      success: true,
      message: "Course deleted successfully"
    });
  } catch (error) {
    console.error("Delete course error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};