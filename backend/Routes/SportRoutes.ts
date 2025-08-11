import express from "express";
import { getAllSports } from "../Controllers/SportController";

const Router = express.Router();

Router.route("/getAllSports").post(getAllSports);

export default Router;
