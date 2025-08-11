import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { userModel } from "../Models/User";
import { StandardResponse } from "../Types/GeneralTypes";
import dotenv from "dotenv";

dotenv.config();
const JWT_SECRET = process.env["JWT_SECRET"]!;

// Middleware to check if user is active
export const checkUserStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<Response | void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      const response: StandardResponse = {
        message: "Access denied. No token provided.",
        success: false,
      };
      return res.status(401).json(response);
    }

    const token = authHeader.substring(7);

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;

      // Check if user still exists and is active
      const user = await userModel.findById(decoded.id);

      if (!user) {
        const response: StandardResponse = {
          message: "User not found",
          success: false,
        };
        return res.status(404).json(response);
      }

      if (user.status !== "ACTIVE") {
        const response: StandardResponse = {
          message: "Account is inactive. Please contact support.",
          success: false,
        };
        return res.status(403).json(response);
      }

      // Add user info to request object
      (req as any).user = {
        id: user._id,
        email: user.email,
        status: user.status,
        fullName: user.fullName,
      };

      next();
    } catch (jwtError) {
      const response: StandardResponse = {
        message: "Invalid token",
        success: false,
      };
      return res.status(401).json(response);
    }
  } catch (error) {
    console.error("Status check middleware error:", error);
    const response: StandardResponse = {
      message: "Server error",
      success: false,
    };
    return res.status(500).json(response);
  }
};
