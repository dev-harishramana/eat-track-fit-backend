import mongoose from "mongoose";

// Define nutrient schema
const nutrientSchema = {
  current: { type: Number, default: 0 },
  target: { type: Number, default: 0 },
};

// Define daily log schema
const foodLogSchema = new mongoose.Schema({
  logId: { type: String, required: true }, // ✅ Add this line
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  calories: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fat: { type: Number, required: true },
  fiber: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now },
});

const nutrientSnapshotSchema = new mongoose.Schema({
  current: { type: Number, default: 0 },
  target: { type: Number, default: 0 },
}, { _id: false }); // Prevents auto-generating _id for nested objects

const todaysSummarySchema = new mongoose.Schema({
  date: { type: String }, // Format: "YYYY-MM-DD"
  calories: { type: nutrientSnapshotSchema, default: () => ({}) },
  protein: { type: nutrientSnapshotSchema, default: () => ({}) },
  carbs: { type: nutrientSnapshotSchema, default: () => ({}) },
  fat: { type: nutrientSnapshotSchema, default: () => ({}) },
  fiber: { type: nutrientSnapshotSchema, default: () => ({}) },
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  calories: { type: nutrientSchema, default: () => ({}) },
  protein: { type: nutrientSchema, default: () => ({}) },
  carbs: { type: nutrientSchema, default: () => ({}) },
  fat: { type: nutrientSchema, default: () => ({}) },
  fiber: { type: nutrientSchema, default: () => ({}) },

  todaysSummary: { type: todaysSummarySchema, default: () => ({}) },
  summaryHistory: { type: [todaysSummarySchema], default: [] }, // ✅ ADD THIS

  dailyLog: [foodLogSchema], // ✅ Added this
}, { timestamps: true });

export default mongoose.model("User", userSchema);
