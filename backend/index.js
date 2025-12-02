import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import UserRouter from "./Routes/UsersRoute.js";
import RolesRouter from "./Routes/RolesRoute.js";
import DepartmentRouter from "./Routes/DepartmentRouter.js";
import PermissionRouter from "./Routes/PermissionsRouter.js";
import cookieParser from "cookie-parser";
import ActionRouter from "./Routes/ActionRouter.js";
dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const FRONTEND_URL = process.env.FRONTEND_URL;

const app = express();

app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["POST", "PUT", "DELETE", "GET"],
    credentials: true,
  })
);

app.use(express.json());

app.use("/user", UserRouter);
app.use("/roles", RolesRouter);
app.use("/department", DepartmentRouter);
app.use("/permissions", PermissionRouter);
app.use("/action", ActionRouter);

mongoose.connect(MONGO_URI).then(() => {
  console.log("Connection to db successful.");
  app.listen(PORT, () => {
    console.log("Backend Started on Port ", PORT);
  });
});
