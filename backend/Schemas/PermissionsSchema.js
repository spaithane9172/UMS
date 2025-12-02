import mongoose from "mongoose";

const PermissionsSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  actions: [String],
  role: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Roles",
    required: true,
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
    required: true,
  },
});

export const PermissionsModel = mongoose.model(
  "Permissions",
  PermissionsSchema
);
