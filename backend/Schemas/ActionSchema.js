import mongoose from "mongoose";

const ActionSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  value: { type: String, required: true },
});

export const ActionModel = mongoose.model("Action", ActionSchema);
