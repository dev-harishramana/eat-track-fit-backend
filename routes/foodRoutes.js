// routes/foodRoutes.js
import express from "express";
import { getGlobalFoods } from "../controllers/globalFoodController.js";

const router = express.Router();

router.get("/global-foods", getGlobalFoods);

export default router;
