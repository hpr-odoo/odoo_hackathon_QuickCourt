import express from "express";

import { getAllVenues, getCourtById } from "../Controllers/VenueController";
import { getVenueById } from "../Controllers/AdminController";

const Router = express.Router();

Router.route("/getAllVenues").post(getAllVenues);
Router.route("/vid/cid").post(getCourtById);
Router.route("/vid").post(getVenueById);

export default Router;
