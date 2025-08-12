import { bookingModel } from "../Models/Booking";
import { Request, Response } from "express";
import { DataResponse, StandardResponse } from "../Types/GeneralTypes";
import { userModel } from "../Models/User";
import { ROLES } from "../Types/Enums";
import { ownerModel } from "../Models/Owner";

const bookVenueAndCourt = async (req: Request, res: Response) => {
  try {
    const { email, decodedToken, schedule } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    if (decodedToken.role !== ROLES.USER) {
      const response: StandardResponse = {
        message: `Only user can book a venue`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const user = await userModel.findOne({ email }).lean();

    if (!user) {
      const response: StandardResponse = {
        message: `Could not find the user`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const isBooked = await bookingModel.create({ user: user._id, schedule });

    if (!isBooked) {
      const response: StandardResponse = {
        message: `Could not book the venue`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const updatedUser = await userModel.updateOne(
      { _id: user._id },
      { $push: { bookingHistory: isBooked._id, activeBookings: isBooked._id } }
    );

    if (!updatedUser) {
      const response: StandardResponse = {
        message: `Could not update the user`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: DataResponse = {
      message: `Booked venue successfully`,
      success: true,
      data: isBooked,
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

const venueAllBookings = async (req: Request, res: Response) => {
  try {
    const { vid, decodedToken } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    if (decodedToken.role === ROLES.USER) {
      const response: StandardResponse = {
        message: `Only admin and owner can see bookings of the venue`,
        success: false,
      };
      return res.status(401).json(response);
    }
    if (decodedToken.role === ROLES.OWNER) {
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
    }
    const allBookings = await bookingModel
      .find({
        "schedule.timing.venue.vid": vid,
      })
      .lean();

    if (!allBookings) {
      const response: StandardResponse = {
        message: `Could not find all bookings`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: DataResponse = {
      message: `Fetched all bookings successfully`,
      success: true,
      data: allBookings,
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

export { bookVenueAndCourt, venueAllBookings };
