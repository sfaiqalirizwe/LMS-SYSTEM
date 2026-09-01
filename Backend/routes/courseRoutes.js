import express from "express";

import {
  createCourse,
  getMyCourses,
  getApprovedCourses,
  getCourseById,
  updateCourse,
  deleteCourse
} from "../controllers/courseController.js";

import { verifyJWT } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();


// =====================================
// PUBLIC ROUTES
// =====================================

// All approved courses
router.get("/", getApprovedCourses);


// =====================================
// TRAINER ROUTES
// =====================================

// Trainer's own courses
// IMPORTANT: This must come BEFORE /:id
router.get(
  "/my-courses",
  verifyJWT,
  authorizeRoles("trainer"),
  getMyCourses
);


// Create course
router.post(
  "/",
  verifyJWT,
  authorizeRoles("trainer"),
  createCourse
);


// Update own course
router.put(
  "/:id",
  verifyJWT,
  authorizeRoles("trainer"),
  updateCourse
);


// Delete own course
router.delete(
  "/:id",
  verifyJWT,
  authorizeRoles("trainer"),
  deleteCourse
);


// =====================================
// PUBLIC SINGLE COURSE
// =====================================

router.get(
  "/:id",
  getCourseById
);


export default router;