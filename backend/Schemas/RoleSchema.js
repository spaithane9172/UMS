import mongoose from "mongoose";

const RoleSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
});

export const RoleModel = mongoose.model("Role", RoleSchema);
