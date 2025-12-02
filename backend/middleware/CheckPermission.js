import { PermissionsModel } from "../Schemas/PermissionsSchema.js";

export const CheckPermission = async (request, response, next) => {
  try {
    const action = request.path.slice(1, request.path.length).split("/")[0];
    const pairs = request.user.position.map((pos) => ({
      role: pos.role._id,
      department: pos.department._id,
    }));

    const permissions = await PermissionsModel.find({
      $or: pairs,
    });

    const isAllowed = permissions.some((perm) => perm.actions.includes(action));

    if (!isAllowed) {
      return response.status(404).json({ message: "Unauthorized access." });
    }

    next();
  } catch (error) {
    return response.status(500).json({ message: "Server error.", error });
  }
};
