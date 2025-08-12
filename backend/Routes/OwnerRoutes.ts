import express from "express";
import {
  getVenueEarnings,
  getAllVenuesEarnings,
  createVenue,
  updateVenue,
  deleteVenue,
} from "../Controllers/OwnerController";

const Router = express.Router();

Router.route("/getVenueEarnings").post(getVenueEarnings);
Router.route("/getAllVenuesEarnings").post(getAllVenuesEarnings);
Router.route("/vid/createVenue").post(createVenue);
Router.route("/vid/updateVenue").post(updateVenue);
Router.route("/vid/deleteVenue").post(deleteVenue);

export default Router;
