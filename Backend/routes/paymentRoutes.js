import express from "express";

import {
  createCheckoutSession
} from "../controllers/paymentController.js";

import { verifyJWT } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/create-checkout-session",
  verifyJWT,
  createCheckoutSession
);

export default router;