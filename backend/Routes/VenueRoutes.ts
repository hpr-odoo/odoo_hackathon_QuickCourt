import express from "express";

import {
  getAllVenues,
  getCourtById,
  getAllBookedCourts,
  activeCourtTimings,
  createCourt,
  getAllCourts,
  updateCourt,
} from "../Controllers/VenueController";
import { validateCreateCourt } from "../Middlewares/validation";

const Router = express.Router();

Router.route("/getAllVenues").post(getAllVenues);
Router.route("/vid/cid").post(getCourtById);
Router.route("/getAllBookedCourts").post(getAllBookedCourts);
Router.route("/activeCourtTimings").post(activeCourtTimings);
Router.route("/vid/getAllCourts").post(getAllCourts);
Router.route("/vid/cid/createCourt").post(validateCreateCourt, createCourt);
Router.route("/vid/cid/updateCourt").post(updateCourt);
// Router.route("/vid/deleteCourt").post(deleteCourt);

export default Router;
