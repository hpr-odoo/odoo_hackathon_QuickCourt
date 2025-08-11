import express from "express";

import {
  allOwners,
  allUsers,
  changeStatus,
} from "../Controllers/AdminController";
const Router = express.Router();

Router.route("/allUsers").post(allUsers);
Router.route("/allOwners").post(allOwners);
Router.route("/ban").post(changeStatus);

export default Router;
