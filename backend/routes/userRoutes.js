import express from "express";
import {
  createAllUsers,
  loginUser,
  verifyEmail,
  resendVerificationLink
} from "../controllers/userController.js";

const router = express.Router();

router.post("/signup", createAllUsers);
router.post("/login", loginUser);
router.get("/verify/:token", verifyEmail);
router.post("/resend-verification", resendVerificationLink);

export default router;
