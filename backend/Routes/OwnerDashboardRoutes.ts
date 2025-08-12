import express from "express";
import {
  getOwnerDashboard,
  getVenueAnalytics,
} from "../Controllers/OwnerDashboardController";

const router = express.Router();

// Get owner dashboard analytics
router.post("/dashboard", getOwnerDashboard);

// Get venue-specific analytics
router.post("/venue-analytics", getVenueAnalytics);

export default router;
