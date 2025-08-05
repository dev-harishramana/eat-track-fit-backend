// controllers/globalFoodController.js
import GlobalFood from "../models/GlobalFood.js";

export const getGlobalFoods = async (req, res) => {
  try {
    const foods = await GlobalFood.find(); // fetch all global foods
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch global foods" });
  }
};
