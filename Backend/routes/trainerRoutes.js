import express from "express";

import {
  createConnectAccount,
  getAccountStatus
} from "../controllers/trainerController.js";

import { verifyJWT } from "../middleware/authMiddleware.js";

import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();


// ==============================
// CONNECT STRIPE ACCOUNT
// ==============================

router.post(
  "/connect-account",
  verifyJWT,
  authorizeRoles("trainer"),
  createConnectAccount
);


// ==============================
// STRIPE ACCOUNT STATUS
// ==============================

router.get(
  "/account-status",
  verifyJWT,
  authorizeRoles("trainer"),
  getAccountStatus
);


export default router;