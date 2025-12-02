import jwt from "jsonwebtoken";
import { UserModel } from "../Schemas/UserSchema.js";

export const AuthMiddleware = async (request, response, next) => {
  try {
    const token = request.cookies?.authToken;
    console.log(token);
    if (!token) {
      return response.status(401).json({ message: "Unauthorized user." });
    }
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return response
        .status(401)
        .json({ message: "Invalid or expired token." });
    }
    const user = await UserModel.findById({ _id: decoded.id })
      .populate("position.role")
      .populate("position.department")
      .select("-password");
    if (!user) {
      return response.status(400).json({ message: "User not found." });
    }
    request.user = user;
    next();
  } catch (error) {
    return response.status(500).json({ message: "Server error.", error });
  }
};
