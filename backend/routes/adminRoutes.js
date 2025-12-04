import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import {
  getAllUsersForAdmin,
  deleteUser,
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", protect, authorizeRoles("admin"), getAllUsersForAdmin);
router.delete("/user/:id", protect, authorizeRoles("admin"), deleteUser);


export default router;
