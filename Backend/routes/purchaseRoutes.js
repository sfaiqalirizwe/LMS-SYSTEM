import express from "express";
import {
  getMyPurchases,
  verifyPurchaseSession,
  checkCourseAccess
} from "../controllers/purchaseController.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/my-courses", verifyJWT, getMyPurchases);
// router.get("/my-courses", protect, getMyPurchases);
router.get("/verify/:sessionId", verifyJWT, verifyPurchaseSession);
router.get("/access/:courseId", verifyJWT, checkCourseAccess);

export default router;
