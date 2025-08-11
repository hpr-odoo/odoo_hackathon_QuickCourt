import express from "express";
import {
  loginValidation,
  otpValidation,
  signupValidation,
} from "../Middlewares/AuthValidation";

import { login, signup, sendOtp } from "../Controllers/AuthController";
const Router = express.Router();

Router.route("/signup").post(signupValidation, signup);
Router.route("/sendOtp").post(otpValidation, sendOtp);
Router.route("/login").post(loginValidation, login);

export default Router;
