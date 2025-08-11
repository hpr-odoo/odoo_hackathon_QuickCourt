import { StandardResponse } from "../Types/GeneralTypes";
import { Request, Response } from "express";

const allUsers = async (req: Request, res: Response) => {
  try {
    
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching all users ${err}`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

export { allUsers };
