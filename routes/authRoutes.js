import express from "express";
import {
  updateTargets,
  registerUser,
  resetCurrentValues,
  loginUser,
  getUser,
  logFood,
  getDailyLog,
  removeFoodLog,
} from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/user", authMiddleware, getUser);
router.post("/update-targets", authMiddleware, updateTargets);
router.post("/log-food", authMiddleware, logFood);
router.post("/reset-current", authMiddleware, resetCurrentValues);
router.get("/daily-log", authMiddleware, getDailyLog);
router.post("/remove-food-log", authMiddleware, removeFoodLog); // ✅ fixed

export default router;
