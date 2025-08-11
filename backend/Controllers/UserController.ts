import { Request, Response } from "express";
import { validationResult } from "express-validator";
import bcrypt from "bcrypt";
import { userModel } from "../Models/User";
import { DataResponse, StandardResponse } from "../Types/GeneralTypes";
import dotenv from "dotenv";
import { ROLE_STATUS } from "../Types/Enums";

dotenv.config();

// Get user profile
const getUserProfile = async (req: Request, res: Response) => {
  try {
    const email = req.body.email;

    if (!email) {
      const response: StandardResponse = {
        message: "Email is required",
        success: false,
      };
      return res.status(400).json(response);
    }

    const user = await userModel.findOne({ email }).select("-password");

    if (!user) {
      const response: StandardResponse = {
        message: "User not found",
        success: false,
      };
      return res.status(404).json(response);
    }

    const response: DataResponse = {
      message: "User profile retrieved successfully",
      success: true,
      data: user,
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("Get user profile error:", error);
    const response: StandardResponse = {
      message: "Server error",
      success: false,
    };
    return res.status(500).json(response);
  }
};

// Get all users
const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const users = await userModel
      .find({ status: ROLE_STATUS.ACTIVE })
      .select("-password")
      .lean();

    const response: DataResponse = {
      message: "Users retrieved successfully",
      success: true,
      data: users,
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("Get all users error:", error);
    const response: StandardResponse = {
      message: "Server error",
      success: false,
    };
    return res.status(500).json(response);
  }
};

// Update user profile
const updateUser = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const response: StandardResponse = {
        message: `Validation failed: ${errors
          .array()
          .map((err) => err.msg)
          .join(", ")}`,
        success: false,
      };
      return res.status(400).json(response);
    }

    const email = req.body.email;
    const { fullName, oldPassword, newPassword, profilePic } = req.body;

    if (!email) {
      const response: StandardResponse = {
        message: "Email is required",
        success: false,
      };
      return res.status(400).json(response);
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      const response: StandardResponse = {
        message: "User not found",
        success: false,
      };
      return res.status(404).json(response);
    }

    // Handle password update
    let hashedPassword;
    if (newPassword) {
      if (!oldPassword) {
        const response: StandardResponse = {
          message: "Old password is required to set new password",
          success: false,
        };
        return res.status(400).json(response);
      }

      const isOldPasswordValid = await bcrypt.compare(
        oldPassword,
        user.password
      );
      if (!isOldPasswordValid) {
        const response: StandardResponse = {
          message: "Invalid old password",
          success: false,
        };
        return res.status(400).json(response);
      }

      const salt = await bcrypt.genSalt(10);
      hashedPassword = await bcrypt.hash(newPassword, salt);
    }

    // Handle profile picture
    let processedProfilePic;
    if (profilePic) {
      // If it's a base64 data URL, extract just the base64 part
      if (profilePic.startsWith("data:image/")) {
        processedProfilePic = profilePic.split(",")[1];
      } else {
        processedProfilePic = profilePic;
      }
    }

    // Update user
    const updateData: any = {};
    if (fullName) updateData.fullName = fullName;
    if (hashedPassword) updateData.password = hashedPassword;
    if (processedProfilePic !== undefined)
      updateData.profilePic = processedProfilePic;

    const updatedUser = await userModel
      .findOneAndUpdate({ email }, updateData, {
        new: true,
        runValidators: true,
      })
      .select("-password");

    if (!updatedUser) {
      const response: StandardResponse = {
        message: "Failed to update user",
        success: false,
      };
      return res.status(500).json(response);
    }

    const response: DataResponse = {
      message: "User updated successfully",
      success: true,
      data: {
        user: updatedUser,
      },
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("Update user error:", error);
    const response: StandardResponse = {
      message: "Server error",
      success: false,
    };
    return res.status(500).json(response);
  }
};

// Set user status to inactive (instead of soft delete)
const deleteUser = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const response: StandardResponse = {
        message: `Validation failed: ${errors
          .array()
          .map((err) => err.msg)
          .join(", ")}`,
        success: false,
      };
      return res.status(400).json(response);
    }

    const email = req.body.email;

    if (!email) {
      const response: StandardResponse = {
        message: "Email is required",
        success: false,
      };
      return res.status(400).json(response);
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      const response: StandardResponse = {
        message: "User not found",
        success: false,
      };
      return res.status(400).json(response);
    }

    // Set status to inactive instead of soft delete
    await userModel.findOneAndUpdate(
      { email },
      {
        status: "INACTIVE",
      }
    );

    const response: StandardResponse = {
      message: "User account deactivated successfully",
      success: true,
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("Delete user error:", error);
    const response: StandardResponse = {
      message: "Server error",
      success: false,
    };
    return res.status(500).json(response);
  }
};

export { getUserProfile, getAllUsers, updateUser, deleteUser };
