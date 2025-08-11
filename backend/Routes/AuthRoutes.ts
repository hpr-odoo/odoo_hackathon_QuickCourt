import express from "express";
import { loginValidation, signupValidation } from "../Middlewares/validation";

import { login, signup } from "../Controllers/UserController";
const Router = express.Router();

Router.route("/signup").post(signupValidation, signup);
Router.route("/login").post(loginValidation, login);

export default Router;
