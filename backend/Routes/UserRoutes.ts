import express from "express";
import {
  getUserProfile,
  getAllUsers,
  updateUser,
  deleteUser,
  bookedVenue,
  cancelBooking,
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

Router.route("/bookedVenue/bookedCourt").post(bookedVenue);

Router.route("/bid/cancelBooking").post(cancelBooking);

export default Router;
