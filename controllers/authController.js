import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        user = await User.create({ name, email, password: hashedPassword });

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid email or password" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

        res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /auth/update-targets
// POST /auth/update-targets
// POST /auth/update-targets
export const updateTargets = async (req, res) => {
  const id = req.userId; // Corrected this line ✅
  const { calories, protein, carbs, fat, fiber } = req.body;
  const today = new Date().toISOString().split("T")[0]; // e.g. "2025-08-05"

  try {
    const user = await User.findById(id);
    await User.findByIdAndUpdate(
      id,
      {
        "calories.target": calories,
        "protein.target": protein,
        "carbs.target": carbs,
        "fat.target": fat,
        "fiber.target": fiber,
        todaysSummary: {
          date: today,
          calories: { current: user.calories.current, target: calories },
          protein: { current: user.protein.current, target: protein },
          carbs: { current: user.carbs.current, target: carbs },
          fat: { current: user.fat.current, target: fat },
          fiber: { current: user.fiber.current, target: fiber },
        },
      },
      { new: true }
    );

    res.json({ message: "Targets updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const logFood = async (req, res) => {
  const id = req.userId;
  const { name, quantity, calories, protein, carbs, fat, fiber } = req.body;

  try {
    const today = new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"

    const user = await User.findById(id);

    // Check if it's a new day
    if (user.todaysSummary?.date !== today) {
      // If there was a previous summary, archive it
      if (user.todaysSummary?.date) {
        user.summaryHistory.push(user.todaysSummary);
      }

      // Reset today's summary
      user.todaysSummary = {
        date: today,
        calories: { current: 0, target: user.calories.target },
        protein: { current: 0, target: user.protein.target },
        carbs: { current: 0, target: user.carbs.target },
        fat: { current: 0, target: user.fat.target },
        fiber: { current: 0, target: user.fiber.target },
      };

      // Optional: Limit history to last 30 days
      if (user.summaryHistory.length > 30) {
        user.summaryHistory.shift();
      }
    }

    // Update nutrient totals
    user.calories.current += calories;
    user.protein.current += protein;
    user.carbs.current += carbs;
    user.fat.current += fat;
    user.fiber.current += fiber;

    // Update today's summary values
    user.todaysSummary.calories.current += calories;
    user.todaysSummary.protein.current += protein;
    user.todaysSummary.carbs.current += carbs;
    user.todaysSummary.fat.current += fat;
    user.todaysSummary.fiber.current += fiber;

    // Add food log only if quantity > 0
    if (quantity > 0) {
      user.dailyLog.push({
        logId: Date.now().toString(),
        name,
        quantity,
        calories,
        protein,
        carbs,
        fat,
        fiber,
        timestamp: new Date(),
      });
    }

    await user.save();

    res.json({
      message: quantity > 0
        ? "Food logged, values updated, and entry saved."
        : "Values updated.",
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};




export const resetCurrentValues = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.userId, {
      $set: {
        "calories.current": 0,
        "protein.current": 0,
        "carbs.current": 0,
        "fat.current": 0,
        "fiber.current": 0,
      },
    });
    res.json({ message: "Current values reset successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getDailyLog = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("dailyLog");
    res.json(user.dailyLog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const removeFoodLog = async (req, res) => {
  const id = req.userId;
  const { logId } = req.body;

  try {
    await User.findByIdAndUpdate(id, {
      $pull: { dailyLog: { logId } }
    });

    res.json({ message: "Food log removed from dailyLog." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};









