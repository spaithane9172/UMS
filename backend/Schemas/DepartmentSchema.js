import mongoose from "mongoose";

const DepartmentSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
});

export const DepartmentModel = mongoose.model("Department", DepartmentSchema);
