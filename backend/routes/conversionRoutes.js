import express from "express";
import { getAllConversions, getUserConversions } from "../controllers/conversionController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// User's own conversions
router.get("/my", protect, getUserConversions);

// Admin: all conversions
router.get("/all", protect, authorizeRoles("admin"), getAllConversions);

export default router;
