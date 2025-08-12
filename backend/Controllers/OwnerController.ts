import { bookingModel } from "../Models/Booking";
import mongoose, { Types } from "mongoose";
import { Request, Response } from "express";
import { DataResponse, StandardResponse } from "../Types/GeneralTypes";
import { BOOKING_STATUS, VENUE_STATUS } from "../Types/Enums";
import { ownerModel } from "../Models/Owner";
import { venueModel } from "../Models/Venue";

const getVenueEarnings = async (req: Request, res: Response) => {
  try {
    const { decodedToken, vid } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const owner = await ownerModel
      .findOne({ email: decodedToken.email })
      .lean();

    if (!owner) {
      const response: StandardResponse = {
        message: `Could not find the owner`,
        success: false,
      };
      return res.status(401).json(response);
    }
    if (!owner.myVenues.includes(vid)) {
      const response: StandardResponse = {
        message: `Only the owner of the venue can see its bookings`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const result = await bookingModel.aggregate([
      // Only include confirmed bookings
      { $match: { bookingStatus: BOOKING_STATUS.CONFIRMED } },

      // Explode schedule array
      { $unwind: "$schedule" },
      { $unwind: "$schedule.timing" },
      { $unwind: "$schedule.timing.venue" },

      // Match the given vid
      { $match: { "schedule.timing.venue.vid": vid } },

      // Group by vid and sum price
      {
        $group: {
          _id: "$schedule.timing.venue.vid",
          totalEarnings: { $sum: "$price" },
          bookings: {
            $push: {
              bookingId: "$_id",
              date: "$schedule.date",
              timeslot: "$schedule.timing.timeslot",
              price: "$price",
            },
          },
        },
      },
    ]);

    const response: DataResponse = {
      message: `Earnings calculated successfully`,
      success: true,
      data:
        result.length > 0
          ? {
              totalEarnings: result[0].totalEarnings,
              bookings: result[0].bookings,
            }
          : { totalEarnings: 0, bookings: [] },
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching sports ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const getAllVenuesEarnings = async (req: Request, res: Response) => {
  try {
    const { decodedToken } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const owner = await ownerModel
      .findOne({ email: decodedToken.email })
      .lean();

    if (!owner) {
      const response: StandardResponse = {
        message: `Could not find the owner`,
        success: false,
      };
      return res.status(401).json(response);
    }

    // Aggregate per-venue earnings
    const venueEarnings = await bookingModel.aggregate([
      { $match: { bookingStatus: BOOKING_STATUS.CONFIRMED } },
      { $unwind: "$schedule" },
      { $unwind: "$schedule.timing" },
      { $unwind: "$schedule.timing.venue" },
      { $match: { "schedule.timing.venue.vid": { $in: owner.myVenues } } },
      {
        $group: {
          _id: "$schedule.timing.venue.vid",
          totalEarnings: { $sum: "$price" },
          bookings: {
            $push: {
              bookingId: "$_id",
              date: "$schedule.date",
              timeslot: "$schedule.timing.timeslot",
              price: "$price",
            },
          },
        },
      },
    ]);

    // Calculate total earnings across all venues
    const totalEarningsAllVenues = venueEarnings.reduce(
      (acc, v) => acc + (v.totalEarnings || 0),
      0
    );

    const response: DataResponse = {
      message: `Earnings calculated successfully`,
      success: true,
      data: {
        totalEarningsAllVenues,
        venues: venueEarnings.map((v) => ({
          vid: v._id,
          totalEarnings: v.totalEarnings,
          bookings: v.bookings,
        })),
      },
    };

    return res.status(200).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching venue earnings ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const createVenue = async (req: Request, res: Response) => {
  try {
    const {
      name,
      picture,
      video,
      operatingHours,
      address,
      city,
      amenities,
      about,
      cid,
      sports,
      location,
    } = req.body;

    const { decodedToken } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    // Create venue document
    const newVenue = await venueModel.create({
      name,
      picture,
      video,
      operatingHours,
      address,
      city,
      amenities,
      about,
      cid,
      sports,
      location,
    });

    return res.status(201).json({
      success: true,
      message: "Venue created successfully",
      data: newVenue,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create venue",
    });
  }
};

const allowedFields = [
  "name",
  "picture",
  "video",
  "operatingHours",
  "address",
  "city",
  "amenities",
  "about",
  "cid",
  "sports",
  "location",
  "venueStatus",
  "feedback",
];

const updateVenue = async (req: Request, res: Response) => {
  try {
    const { decodedToken, vid } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    // Pick only allowed fields from req.body
    const updates: any = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const updatedVenue = await venueModel.findByIdAndUpdate(vid, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedVenue) {
      return res.status(404).json({
        success: false,
        message: "Venue not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Venue updated successfully",
      data: updatedVenue,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update venue",
    });
  }
};

const deleteVenue = async (req: Request, res: Response) => {
  try {
    const { decodedToken, vid } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const updated = await venueModel.findByIdAndUpdate(
      vid,
      { venueStatus: VENUE_STATUS.REJECTED },
      { new: true }
    );

    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Venue not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Venue soft deleted successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to soft delete venue",
    });
  }
};

export {
  getVenueEarnings,
  getAllVenuesEarnings,
  createVenue,
  updateVenue,
  deleteVenue,
};
