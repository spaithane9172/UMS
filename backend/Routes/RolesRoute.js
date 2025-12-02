import express from "express";
import { RoleModel } from "../Schemas/RoleSchema.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { CheckPermission } from "../middleware/CheckPermission.js";

const RolesRouter = express.Router();

RolesRouter.post(
  "/createRole",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { name, description } = request.body;
      if (!name || !description) {
        return response.status(400).json({
          message: "All fields required.",
        });
      }

      const newRole = await RoleModel.create({ name, description });

      return response.status(201).json({
        message: "Role created successfully.",
        data: newRole,
      });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error.", error: error });
    }
  }
);

RolesRouter.put(
  "/updateRole",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { id, name, description } = request.body;
      if (!id || !name || !description) {
        return response.status(400).json({ message: "All fields required." });
      }

      const roleData = await RoleModel.findOne({ _id: id });
      if (!roleData) {
        return response.status(404).json({ message: "Data not found." });
      }

      roleData.name = name;
      roleData.description = description;
      await roleData.save();

      return response
        .status(200)
        .json({ message: "Role data updated successfully.", data: roleData });
    } catch (error) {
      return response.status(500).json({ message: "Internal Server Error." });
    }
  }
);

RolesRouter.get(
  "/getAllRoles",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const roleData = await RoleModel.find();
      return response
        .status(200)
        .json({ message: "Data fetched successfully.", data: roleData });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error.", error: error });
    }
  }
);

RolesRouter.delete(
  "/deleteRole/:_id",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { _id } = request.params;
      if (!_id) {
        return response.status(400).json({ message: "Something wrong." });
      }

      const roleData = await RoleModel.findOne({ _id });

      if (!roleData) {
        return response.status(404).json({ message: "Data not found." });
      }

      await RoleModel.deleteOne({ _id });
      return response.status(200).json({ message: "data deleted." });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error", error: error });
    }
  }
);

export default RolesRouter;
