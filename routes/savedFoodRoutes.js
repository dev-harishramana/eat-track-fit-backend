import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import { addSavedFood, getSavedFoods } from "../controllers/savedFoodController.js";


const router = express.Router();

router.post("/add", authMiddleware, addSavedFood);
router.get("/", authMiddleware, getSavedFoods);


export default router;
