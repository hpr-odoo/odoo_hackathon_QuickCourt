import express from "express";

import {
  allOwners,
  allUsers,
  changeStatus,
  allReports,
  getVenueById,
  changeVenueStatus,
} from "../Controllers/AdminController";
import {
  validateEmailAndValue,
  validateValue,
} from "../Middlewares/AdminValidation";
const Router = express.Router();

Router.route("/allUsers").post(allUsers);
Router.route("/allOwners").post(allOwners);
Router.route("/changeStatus").post(validateEmailAndValue, changeStatus);
Router.route("/allReports").post(allReports);
Router.route("/getVenueById").post(getVenueById);
Router.route("/changeVenueStatus").post(validateValue, changeVenueStatus);

export default Router;
