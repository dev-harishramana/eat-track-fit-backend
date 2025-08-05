import SavedFood from "../models/SavedFood.js";

export const addSavedFood = async (req, res) => {
  const userId = req.userId; // Comes from authMiddleware

  const { name, quantity, calories, protein, carbs, fat, fiber } = req.body;

  try {
    const newFood = new SavedFood({
      userId,
      name,
      quantity,
      calories,
      protein,
      carbs,
      fat,
      fiber,
    });

    await newFood.save();
    res.status(201).json({ message: "Food saved successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSavedFoods = async (req, res) => {
  try {
    const foods = await SavedFood.find({ userId: req.userId });
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch saved foods" });
  }
};

