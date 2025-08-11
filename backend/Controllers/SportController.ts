import { Request, Response } from "express";
import { DataResponse, StandardResponse } from "../Types/GeneralTypes";
import { SPORTS } from "../Types/Enums";

const getAllSports = async (req: Request, res: Response) => {
  try {
    const { decodedToken } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: `User is unauthenticated`,
        success: false,
      };
      return res.status(401).json(response);
    }

    const sports = Object.values(SPORTS);

    const response: DataResponse = {
      message: `Fetched sports successfully`,
      success: true,
      data: sports,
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

export { getAllSports };
