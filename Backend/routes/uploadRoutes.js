import express from "express";

import upload from "../middleware/uploadMiddleware.js";
import { verifyJWT } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

import {
  uploadCourseImage
} from "../controllers/uploadController.js";

const router = express.Router();

router.post(
  "/",
  verifyJWT,
  authorizeRoles("trainer"),
  upload.single("courseImage"),
  uploadCourseImage
);

export default router;