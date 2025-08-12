import { NextFunction, Request, Response } from "express";
import { StandardResponse } from "../Types/GeneralTypes";
import { userModel } from "../Models/User";
import { cookieCheckerFunction } from "./cookieChecker";
import { ROLE_STATUS } from "../Types/Enums";
import { ownerModel } from "../Models/Owner";
import { adminModel } from "../Models/Admin";
// Public routes that shouldn't require auth/token
const isAccountActiveMiddlewarePathsToSkip = [
  /^\/signup$/,
  // /^\/login$/,
  /^\/sendOtp$/,
];

export const isAccountActive = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (
      isAccountActiveMiddlewarePathsToSkip.some((regex) => regex.test(req.path))
    ) {
      return next();
    }

    let userAccountStatus;

    if (req.path === "/login") {
      userAccountStatus = await userModel
        .findOne({
          email: req.body.email,
        })
        .lean();
      if (!userAccountStatus) {
        userAccountStatus = await ownerModel
          .findOne({
            email: req.body.email,
          })
          .lean();
      }
      if (!userAccountStatus) {
        userAccountStatus = await adminModel
          .findOne({
            email: req.body.email,
          })
          .lean();
      }
    } else {
      const response = cookieCheckerFunction(req);

      if (!response.success || !("decodedToken" in response)) {
        return res.status(401).json(response);
      }

      const userDecodedToken = response.decodedToken;

      // Even though if decodedToken with email is sent in the request it will get overrided, but i am keeping this here for extra safety
      if (req.body.decodedToken) {
        delete req.body.decodedToken;
      }

      (req as any).body.decodedToken = userDecodedToken;

      userAccountStatus = await userModel
        .findOne({
          email: userDecodedToken.email,
        })
        .lean();
      if (!userAccountStatus) {
        userAccountStatus = await ownerModel
          .findOne({
            email: userDecodedToken.email,
          })
          .lean();
      }
      if (!userAccountStatus) {
        userAccountStatus = await adminModel
          .findOne({
            email: userDecodedToken.email,
          })
          .lean();
      }
    }

    if (!userAccountStatus) {
      const response: StandardResponse = {
        message: "Could not find user in db",
        success: false,
      };

      return res.status(401).json(response);
    }

    if (userAccountStatus.status !== ROLE_STATUS.ACTIVE) {
      const response: StandardResponse = {
        message: "Your account is not active",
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
