import express from "express";

import {
  getAllVenues,
  getCourtById,
  getAllBookedCourts,
} from "../Controllers/VenueController";
import { getVenueById } from "../Controllers/AdminController";

const Router = express.Router();

Router.route("/getAllVenues").post(getAllVenues);
Router.route("/vid/cid").post(getCourtById);
Router.route("/vid").post(getVenueById);
Router.route("/getAllBookedCourts").post(getAllBookedCourts);

export default Router;
