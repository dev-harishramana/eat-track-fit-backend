// models/GlobalFood.js
import mongoose from "mongoose";

const globalFoodSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
  fiber: Number,
});

const GlobalFood = mongoose.model("GlobalFood", globalFoodSchema);
export default GlobalFood;
