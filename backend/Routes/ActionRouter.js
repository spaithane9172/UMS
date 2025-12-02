import express from "express";
import { ActionModel } from "../Schemas/ActionSchema.js";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { CheckPermission } from "../middleware/CheckPermission.js";

const ActionRouter = express.Router();

ActionRouter.post(
  "/createAction",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { name, description, value } = request.body;
      if (!name || !description || !value) {
        return response.status(400).json({
          message: "All fields required.",
        });
      }

      const newAction = await ActionModel.create({ name, description, value });

      return response.status(201).json({
        message: "Action created successfully.",
        data: newAction,
      });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error.", error: error });
    }
  }
);

ActionRouter.put(
  "/updateAction",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { id, name, description, value } = request.body;
      if (!id || !name || !description || !value) {
        return response.status(400).json({ message: "All fields required." });
      }

      const ActionData = await ActionModel.findOne({ _id: id });
      if (!ActionData) {
        return response.status(404).json({ message: "Data not found." });
      }

      ActionData.name = name;
      ActionData.description = description;
      ActionData.value = value;
      await ActionData.save();

      return response.status(200).json({
        message: "Action data updated successfully.",
        data: ActionData,
      });
    } catch (error) {
      return response.status(500).json({ message: "Internal Server Error." });
    }
  }
);

ActionRouter.get(
  "/getAllActions",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const ActionData = await ActionModel.find();
      return response
        .status(200)
        .json({ message: "Data fetched successfully.", data: ActionData });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error.", error: error });
    }
  }
);

ActionRouter.delete(
  "/deleteAction/:_id",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { _id } = request.params;
      if (!_id) {
        return response.status(400).json({ message: "Something wrong." });
      }

      const ActionData = await ActionModel.findOne({ _id });

      if (!ActionData) {
        return response.status(404).json({ message: "Data not found." });
      }

      await ActionModel.deleteOne({ _id });
      return response.status(200).json({ message: "data deleted." });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error", error: error });
    }
  }
);

export default ActionRouter;
