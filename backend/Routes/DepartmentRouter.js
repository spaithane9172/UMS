import express from "express";
import { DepartmentModel } from "../Schemas/DepartmentSchema.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { CheckPermission } from "../middleware/CheckPermission.js";

const DepartmentRouter = express.Router();

DepartmentRouter.post(
  "/createDepartment",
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

      const newDepartment = await DepartmentModel.create({ name, description });

      return response.status(201).json({
        message: "Department created successfully.",
        data: newDepartment,
      });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error.", error: error });
    }
  }
);

DepartmentRouter.put(
  "/updateDepartment",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { id, name, description } = request.body;
      if (!id || !name || !description) {
        return response.status(400).json({ message: "All fields required." });
      }

      const DepartmentData = await DepartmentModel.findOne({ _id: id });
      if (!DepartmentData) {
        return response.status(404).json({ message: "Data not found." });
      }

      DepartmentData.name = name;
      DepartmentData.description = description;
      await DepartmentData.save();

      return response.status(200).json({
        message: "Department data updated successfully.",
        data: DepartmentData,
      });
    } catch (error) {
      return response.status(500).json({ message: "Internal Server Error." });
    }
  }
);

DepartmentRouter.get(
  "/getAllDepartments",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const DepartmentData = await DepartmentModel.find();
      return response
        .status(200)
        .json({ message: "Data fetched successfully.", data: DepartmentData });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error.", error: error });
    }
  }
);

DepartmentRouter.delete(
  "/deleteDepartment/:_id",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { _id } = request.params;
      if (!_id) {
        return response.status(400).json({ message: "Something wrong." });
      }

      const DepartmentData = await DepartmentModel.findOne({ _id });

      if (!DepartmentData) {
        return response.status(404).json({ message: "Data not found." });
      }

      await DepartmentModel.deleteOne({ _id });
      return response.status(200).json({ message: "data deleted." });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error", error: error });
    }
  }
);

export default DepartmentRouter;
