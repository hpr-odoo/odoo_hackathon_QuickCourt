import { validationResult } from "express-validator";
import {
  DataResponse,
  decodedTokenPayload,
  StandardResponse,
} from "../Types/GeneralTypes";
import { Request, Response } from "express";
import { COMMON_ENUM, ROLE_STATUS, ROLES, VENUE_STATUS } from "../Types/Enums";
import { userModel } from "../Models/User";
import { ownerModel } from "../Models/Owner";
import { feedbackModel } from "../Models/Feedback";
import { reportModel } from "../Models/Report";
import { venueModel } from "../Models/Venue";

const allUsers = async (req: Request, res: Response) => {
  try {
    const allUsers = await userModel
      .find(
        {},
        { password: 0 },
        {
          [COMMON_ENUM.INCLUDE_INACTIVE]: true,
        }
      )
      .lean();

    if (!allUsers) {
      const response: StandardResponse = {
        message: `Could not find users`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: DataResponse = {
      message: `All users found successfull`,
      success: true,
      data: allUsers,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching all users ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const allOwners = async (req: Request, res: Response) => {
  try {
    const allOwners = await ownerModel
      .find(
        {},
        { password: 0 },
        {
          [COMMON_ENUM.INCLUDE_INACTIVE]: true,
        }
      )
      .lean();

    if (!allOwners) {
      const response: StandardResponse = {
        message: `Could not find owners`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: DataResponse = {
      message: `All users found successfull`,
      success: true,
      data: allOwners,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching all owners ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const changeStatus = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const response: StandardResponse = {
        message: `${errors.array()}`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const { email, value } = req.body;

    const status = value == 1 ? ROLE_STATUS.ACTIVE : ROLE_STATUS.INACTIVE;

    const user = await userModel.findOneAndUpdate(
      { email },
      { status: status }
    );

    let owner;

    if (!user) {
      owner = await ownerModel.findOneAndUpdate({ email }, { status: status });
    }

    if (!owner && !user) {
      const response: StandardResponse = {
        message: `Could not find the person`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: StandardResponse = {
      message: `Changed account status successfully`,
      success: true,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while changing status ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const allReports = async (req: Request, res: Response) => {
  try {
    const allReports = await reportModel.find().lean();

    if (!allReports) {
      const response: StandardResponse = {
        message: `Could not get all reports`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: DataResponse = {
      message: `Got all reports successfully`,
      success: true,
      data: allReports,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching reports ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const getVenueById = async (req: Request, res: Response) => {
  try {
    const { vid } = req.body;

    const venue = await venueModel
      .findById({ _id: vid }, undefined, {
        [COMMON_ENUM.INCLUDE_PENDING]: true,
        [COMMON_ENUM.INCLUDE_REJECTED]: true,
      })
      .lean();

    if (!venue) {
      const response: StandardResponse = {
        message: `Could not get venue`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: DataResponse = {
      message: `Got venue successfully`,
      success: true,
      data: venue,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching venue ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

const changeVenueStatus = async (req: Request, res: Response) => {
  try {
    const { vid, value } = req.body;

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const response: StandardResponse = {
        message: `${errors.array()}`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const status =
      value == 0
        ? VENUE_STATUS.REJECTED
        : value == 1
        ? VENUE_STATUS.ACCEPTED
        : VENUE_STATUS.PENDING;

    const venue = await venueModel
      .findByIdAndUpdate(
        { _id: vid },
        { venueStatus: status },
        {
          [COMMON_ENUM.INCLUDE_PENDING]: true,
          [COMMON_ENUM.INCLUDE_REJECTED]: true,
        }
      )
      .lean();

    if (!venue) {
      const response: StandardResponse = {
        message: `Could not change status of venue`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const response: StandardResponse = {
      message: `Changed venue status successfully`,
      success: true,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while changing venue status ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

export {
  allUsers,
  allOwners,
  changeStatus,
  allReports,
  getVenueById,
  changeVenueStatus,
};
