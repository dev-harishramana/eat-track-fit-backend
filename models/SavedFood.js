import mongoose from "mongoose";

const savedFoodSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: String,
  quantity: Number,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
  fiber: Number,
});

const SavedFood = mongoose.model("SavedFood", savedFoodSchema);
export default SavedFood;


