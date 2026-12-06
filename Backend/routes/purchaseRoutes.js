import express from "express";
import {
  getMyPurchases,
  verifyPurchaseSession,
  checkCourseAccess
} from "../controllers/purchaseController.js";
import { verifyJWT } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/my-courses", verifyJWT, getMyPurchases);
<<<<<<< HEAD
// router.get("/my-courses", protect, getMyPurchases);
=======
>>>>>>> 37de7caa29246a514bf8d7c38df39d9a985cf825
router.get("/verify/:sessionId", verifyJWT, verifyPurchaseSession);
router.get("/access/:courseId", verifyJWT, checkCourseAccess);

export default router;
