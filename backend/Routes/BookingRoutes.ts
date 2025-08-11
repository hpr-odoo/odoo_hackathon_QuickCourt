import express from "express";
import {
  bookVenueAndCourt,
  venueAllBookings,
} from "../Controllers/BookingController";
import { bookVenueAndCourtValidator } from "../Middlewares/validation";

const Router = express.Router();

Router.route("/user/vid/cid").post(
  bookVenueAndCourtValidator,
  bookVenueAndCourt
);

Router.route("/vid/allBookings").post(venueAllBookings);

export default Router;
