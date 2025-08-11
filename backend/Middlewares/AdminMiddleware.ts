import { NextFunction, Request, Response } from "express";
import { decodedTokenPayload, StandardResponse } from "../Types/GeneralTypes";
import { ROLES } from "../Types/Enums";

const isAccountAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { decodedToken }: { decodedToken: decodedTokenPayload } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: "User is not authenticated",
        success: false,
      };
      return res.status(401).json(response);
    }

    if (decodedToken.role !== ROLES.ADMIN) {
      const response: StandardResponse = {
        message: "Only admin can use this",
        success: false,
      };
      return res.status(401).json(response);
    }

    next();
  } catch (e) {
    console.log((e as Error).message);
    const response: StandardResponse = {
      message:
        "There was some error while checking account activity status" +
        (e as Error).message,
      success: false,
    };

    return res.status(401).json(response);
  }
};

export { isAccountAdmin };
