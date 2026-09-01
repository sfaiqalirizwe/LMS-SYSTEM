import express from "express";

import {
  getAllCourses,
  approveCourse,
  rejectCourse
} from "../controllers/adminController.js";

import { verifyJWT } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// =====================================
// GET ALL COURSES
// =====================================

router.get(
  "/courses",
  verifyJWT,
  authorizeRoles("admin"),
  getAllCourses
);

// =====================================
// APPROVE COURSE
// =====================================

router.put(
  "/courses/:id/approve",
  verifyJWT,
  authorizeRoles("admin"),
  approveCourse
);

// =====================================
// REJECT COURSE
// =====================================

router.put(
  "/courses/:id/reject",
  verifyJWT,
  authorizeRoles("admin"),
  rejectCourse
);

export default router;