import express from "express";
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

// Get user profile by email (POST)
Router.route("/profile").post(checkUserStatus, getUserProfile);

// Update user profile
Router.route("/update").post(checkUserStatus, updateUser);

// Set user status to inactive (delete)
Router.route("/delete").post(checkUserStatus, deleteUser);

export default Router;
