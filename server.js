import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import savedFoodRoutes from "./routes/savedFoodRoutes.js";
import cron from "node-cron";
import User from "./models/User.js";
import foodRoutes from "./routes/foodRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.use("/api", foodRoutes);

app.use("/api/saved-foods", savedFoodRoutes);

// ✅ Updated Mongoose connection (no deprecated options)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`✅ Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Run at midnight (00:00) every day
cron.schedule("0 0 * * *", async () => {
  try {
    await User.updateMany({}, {
      $set: {
        "calories.current": 0,
        "protein.current": 0,
        "carbs.current": 0,
        "fat.current": 0,
        "fiber.current": 0,
      }
    });
    console.log("✅ Daily reset of current nutrition values completed.");
  } catch (err) {
    console.error("❌ Error resetting current values:", err);
  }
});