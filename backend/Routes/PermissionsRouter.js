import express from "express";
import { PermissionsModel } from "../Schemas/PermissionsSchema.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { CheckPermission } from "../middleware/CheckPermission.js";

const PermissionRouter = express.Router();

PermissionRouter.post(
  "/createPermission",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { name, description, role, department, actions } = request.body;
      if (!name || !description || !role || !department) {
        return response.status(400).json({
          message: "All fields required.",
        });
      }

      const newPermission = await PermissionsModel.create({
        name,
        description,
        role,
        department,
        actions,
      });

      return response.status(201).json({
        message: "Permission created successfully.",
        data: newPermission,
      });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error.", error: error });
    }
  }
);

PermissionRouter.put(
  "/updatePermission",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { id, name, description, role, department, actions } = request.body;
      if (!id || !name || !description || !role || !department) {
        return response.status(400).json({ message: "All fields required." });
      }

      const PermissionData = await PermissionsModel.findOne({ _id: id });

      if (!PermissionData) {
        return response.status(404).json({ message: "Data not found." });
      }

      PermissionData.name = name;
      PermissionData.description = description;
      PermissionData.role = role;
      PermissionData.department = department;
      PermissionData.actions = actions;

      await PermissionData.save();

      return response.status(200).json({
        message: "Permission data updated successfully.",
        data: PermissionData,
      });
    } catch (error) {
      return response.status(500).json({ message: "Internal Server Error." });
    }
  }
);

PermissionRouter.get(
  "/getAllPermissions",
  AuthMiddleware,
  async (request, response) => {
    try {
      const PermissionData = await PermissionsModel.find();
      return response
        .status(200)
        .json({ message: "Data fetched successfully.", data: PermissionData });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error.", error: error });
    }
  }
);

PermissionRouter.delete(
  "/deletePermission/:_id",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { _id } = request.params;
      if (!_id) {
        return response.status(400).json({ message: "Something wrong." });
      }

      const PermissionData = await PermissionsModel.findOne({ _id });

      if (!PermissionData) {
        return response.status(404).json({ message: "Data not found." });
      }

      await PermissionsModel.deleteOne({ _id });
      return response.status(200).json({ message: "data deleted." });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error", error: error });
    }
  }
);

PermissionRouter.get(
  "/getUserPermissions",
  AuthMiddleware,
  async (request, response) => {
    try {
      const { user } = request;
      if (!user) {
        return response.status(404).json({ message: "User not found." });
      }

      const pairs = user.position.map((pos) => ({
        role: pos.role._id,
        department: pos.department._id,
      }));

      const permissions = await PermissionsModel.find({
        $or: pairs,
      });
      return response.status(200).json({ data: permissions });
    } catch (error) {
      return response.status(500).json({ message: "Internal Server Error." });
    }
  }
);

export default PermissionRouter;
