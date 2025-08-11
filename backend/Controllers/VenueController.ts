import { Request, Response } from "express";
import { DataResponse, StandardResponse } from "../Types/GeneralTypes";
import { venueModel } from "../Models/Venue";
import { courtModel } from "../Models/Court";
import { bookingModel } from "../Models/Booking";
import { Types } from "mongoose";
import { ICourt } from "../Types/ModelTypes";

const getAllVenues = async (req: Request, res: Response) => {
  try {
    const { decodedToken } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const venues = await venueModel.find().lean();

    if (!venues || !Array.isArray(venues) || venues.length === 0) {
      const response: StandardResponse = {
        message: `Venues not found`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const response: DataResponse = {
      message: `Fetched venues successfully`,
      success: true,
      data: venues,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching venues ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const getCourtById = async (req: Request, res: Response) => {
  try {
    const { vid, cid } = req.body;

    const { decodedToken } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const court = await courtModel.findById({ _id: cid, vid }).lean();

    if (!court) {
      const response: StandardResponse = {
        message: `Could not get court`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: DataResponse = {
      message: `Got court successfully`,
      success: true,
      data: court,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching court ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const getAllBookedCourts = async (req: Request, res: Response) => {
  try {
    const { vid } = req.body;

    const { decodedToken } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const allBookedCourtsWithTiming = await bookingModel.aggregate([
      { $unwind: "$schedule" },
      { $unwind: "$schedule.timing" },
      { $unwind: "$schedule.timing.venue" },
      { $match: { "schedule.timing.venue.vid": vid } },
      { $unwind: "$schedule.timing.venue.cid" },
      {
        $project: {
          _id: 0,
          date: "$schedule.date",
          startTiming: "$schedule.timing.timeslot.startTiming",
          endTiming: "$schedule.timing.timeslot.endTiming",
          courtId: "$schedule.timing.venue.cid",
        },
      },
    ]);

    if (
      !allBookedCourtsWithTiming ||
      !Array.isArray(allBookedCourtsWithTiming) ||
      allBookedCourtsWithTiming.length === 0
    ) {
      const response: StandardResponse = {
        message: `Could not get court bookings`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: DataResponse = {
      message: `Got venue court bookings successfully`,
      success: true,
      data: allBookedCourtsWithTiming,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching venue court bookings ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const activeCourtTimings = async (req: Request, res: Response) => {
  try {
    const { vid, decodedToken } = req.body;

    if (!decodedToken) {
      return res.status(401).json({
        message: `User is unauthenticated`,
        success: false,
      });
    }

    // Step 1: Get all booked courts with their date and times
    const bookedSlots = await bookingModel.aggregate([
      { $unwind: "$schedule" },
      { $unwind: "$schedule.timing" },
      { $unwind: "$schedule.timing.venue" },
      {
        $match: {
          "schedule.timing.venue.vid": new Types.ObjectId(vid),
        },
      },
      { $unwind: "$schedule.timing.venue.cid" },
      {
        $project: {
          _id: 0,
          date: "$schedule.date",
          startTiming: "$schedule.timing.timeslot.startTiming",
          endTiming: "$schedule.timing.timeslot.endTiming",
          courtId: "$schedule.timing.venue.cid",
        },
      },
    ]);

    // Step 2: Get all courts in the venue
    const venue = await venueModel
      .findById(vid)
      .populate<{ courts: ICourt[] }>("courts") // assuming 'courts' is array in venue model
      .lean();

    if (!venue || !venue.courts) {
      return res.status(404).json({
        message: `Venue or courts not found`,
        success: false,
      });
    }

    const allCourtIds = venue.courts.map((c: any) => c._id.toString());

    // Step 3: Build a structure of active courts
    const activeSlots: any[] = [];

    // We loop over booked slots to find dates/timings where courts are still free
    bookedSlots.forEach((slot) => {
      const bookedCourtId = slot.courtId.toString();
      const freeCourts = allCourtIds.filter((id) => id !== bookedCourtId);

      freeCourts.forEach((courtId) => {
        activeSlots.push({
          courtId,
          date: slot.date,
          startTiming: slot.startTiming,
          endTiming: slot.endTiming,
        });
      });
    });

    return res.status(200).json({
      message: `Active court slots fetched successfully`,
      success: true,
      data: activeSlots,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: `Error while fetching active courts: ${err}`,
      success: false,
    });
  }
};

export { getAllVenues, getCourtById, getAllBookedCourts, activeCourtTimings };
