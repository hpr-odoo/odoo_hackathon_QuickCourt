import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { Types } from "mongoose";
import { DataResponse, StandardResponse } from "../Types/GeneralTypes";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env["JWT_SECRET"]!;

// Signup
const signup = async (req: Request, res: Response) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const response: StandardResponse = {
      message: `${errors.array()}`,
      success: false,
    };

    return res.status(401).json(response);
  }

  const { username, email, password } = req.body;

  try {
    // Check for existing user
    const existing = await userModel.findOne({ email });

    if (existing) {
      const response: StandardResponse = {
        message: "Email already exists",
        success: false,
      };

      return res.status(401).json(response);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    // Create user
    const user = await userModel.create({ username, email, password: hashed });

    // Generate JWT
    const token = jwt.sign(
      {
        userId: (user._id as Types.ObjectId).toString(),
        email: user.email,
      },
      JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    const response: DataResponse = {
      message: `User created successfully`,
      success: true,
      data: token,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Server error`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

// Login
const login = async (req: Request, res: Response) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const response: StandardResponse = {
      message: `${errors.array()}`,
      success: false,
    };

    return res.status(401).json(response);
  }

  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      const response: StandardResponse = {
        message: `Invalid credentails`,
        success: false,
      };

      return res.status(401).json(response);
    }

    // Compare passwords
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      const response: StandardResponse = {
        message: `Invalid credentials`,
        success: false,
      };

      return res.status(401).json(response);
    }

    // Generate JWT
    const token = jwt.sign(
      {
        userId: (user._id as Types.ObjectId).toString(),
        email: user.email,
        isAdmin: user.isAdmin,
        isActive: user.isActive,
      },
      JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );
    const response: DataResponse = {
      message: `Login successfull`,
      success: true,
      data: token,
    };

    return res.status(201).json(response);
  } catch (err) {
    console.error(err);
    const response: StandardResponse = {
      message: `Server error`,
      success: false,
    };

    return res.status(500).json(response);
  }
};

export { signup, login };
