import express from "express";
import { UserModel } from "../Schemas/UserSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AuthMiddleware } from "../middleware/AuthMiddleware.js";
import { CheckPermission } from "../middleware/CheckPermission.js";

const UserRouter = express.Router();

UserRouter.post("/login", async (request, response) => {
  try {
    const { email, password } = request.body;
    console.log(email, password);
    if (!email || !password) {
      return response
        .status(400)
        .json({ message: "Email And Password Required." });
    }
    const user = await UserModel.findOne({ email })
      .populate("position.role")
      .populate("position.department");

    if (!user) {
      return response.status(400).json({ message: "Invalid Credentials." });
    }

    const passwordWithPaper = password + process.env.PAPER;
    const isMatch = await bcrypt.compare(passwordWithPaper, user.password);

    if (!isMatch) {
      return response
        .status(400)
        .json({ message: "Invalid Password Credentials." });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    response.cookie("authToken", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    const userObj = user.toObject();
    delete userObj.password;

    return response
      .status(200)
      .json({ message: "User login successful.", data: userObj });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error.", error: error });
  }
});

UserRouter.post("/register", async (request, response) => {
  try {
    const { firstName, lastName, email, password, position } = request.body;

    if (!firstName || !lastName || !email || !password) {
      return response.status(400).json({ message: "data is data" });
    }

    const existingOne = await UserModel.findOne({ email });
    if (existingOne) {
      return response.status(400).json({ message: "User Already Exists." });
    }

    const passwordWithPaper = password + process.env.PAPER;
    const passwordHash = await bcrypt.hash(passwordWithPaper, 10);

    const newUser = await UserModel.create({
      firstName,
      lastName,
      email,
      position,
      password: passwordHash,
    });

    return response.status(201).json({
      message: "Permission created successfully.",
      data: newUser,
    });
  } catch (error) {
    return response
      .status(500)
      .json({ message: "Internal Server Error", error: error });
  }
});

UserRouter.get(
  "/getAllUsers",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const usersData = await UserModel.find()
        .select("-password")
        .populate("position.role")
        .populate("position.department");
      return response
        .status(200)
        .json({ message: "All user data.", data: usersData });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error.", error: error });
    }
  }
);

UserRouter.put(
  "/updateUser",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { id, firstName, lastName, position } = request.body;
      if (!id || !firstName || !lastName) {
        return response.status(400).json({ message: "All fields required." });
      }
      const userData = await UserModel.findOne({ _id: id }).select("-password");
      if (!userData) {
        return response.status(400).json({ message: "User not found." });
      }

      userData.firstName = firstName;
      userData.lastName = lastName;
      userData.position = position;

      await userData.save();

      const updatedUser = await UserModel.findById(id)
        .select("-password")
        .populate([{ path: "position.role" }, { path: "position.department" }]);

      return response
        .status(200)
        .json({ message: "user updated.", data: updatedUser });
    } catch (error) {
      return response.status(500).json({ message: "Internal Server Error." });
    }
  }
);

UserRouter.delete(
  "/deleteUser/:_id",
  AuthMiddleware,
  CheckPermission,
  async (request, response) => {
    try {
      const { _id } = request.params;
      if (!_id) {
        return response.status(400).json({ message: "Something wrong." });
      }

      const userData = await UserModel.findOne({ _id });

      if (!userData) {
        return response.status(404).json({ message: "Data not found." });
      }

      await UserModel.deleteOne({ _id });

      return response.status(200).json({ message: "user data deleted." });
    } catch (error) {
      return response
        .status(500)
        .json({ message: "Internal Server Error", error: error });
    }
  }
);
UserRouter.get("/me", AuthMiddleware, (req, res) => {
  res.status(200).json({
    user: req.user,
  });
});

UserRouter.get("/logout", (req, res) => {
  res.clearCookie("authToken", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
  });

  return res.status(200).json({ message: "User logged out successfully." });
});

export default UserRouter;
