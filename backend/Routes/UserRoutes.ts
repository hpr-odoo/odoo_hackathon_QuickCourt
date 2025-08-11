import express from "express";
import {
  loginValidation,
  signupValidation,
} from "../Middlewares/AuthValidation";

import { login, signup } from "../Controllers/AuthController";
const Router = express.Router();

Router.route("/signup").post(signupValidation, signup);
Router.route("/login").post(loginValidation, login);

Router.route("/").get(getAllUsers);
Router.route("/:id/delete").post(userDeleteValidation, deleteUser);
Router.route("/:id/update").post(userUpdateValidation, updateUser);

export default Router;
