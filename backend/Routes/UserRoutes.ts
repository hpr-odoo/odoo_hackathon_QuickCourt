import express from "express";
import {
  userUpdateValidation,
  userDeleteValidation,
  userProfileValidation,
} from "../Middlewares/UserValidation";
import {
  getUserProfile,
  getAllUsers,
  updateUser,
  deleteUser,
} from "../Controllers/UserController";
import { checkUserStatus } from "../Middlewares/StatusCheck";

const Router = express.Router();

// Get all users (admin only)
Router.route("/").get(checkUserStatus, getAllUsers);

// Get user profile by ID
Router.route("/:id").get(
  userProfileValidation,
  checkUserStatus,
  getUserProfile
);

// Update user profile
Router.route("/:id/update").post(
  userUpdateValidation,
  checkUserStatus,
  updateUser
);

// Set user status to inactive (delete)
Router.route("/:id/delete").post(
  userDeleteValidation,
  checkUserStatus,
  deleteUser
);

export default Router;
