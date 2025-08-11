import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { Types } from "mongoose";
import {
  DataResponse,
  decodedTokenPayload,
  StandardResponse,
} from "../Types/GeneralTypes";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { userModel } from "../Models/User";
import { ownerModel } from "../Models/Owner";
import { adminModel } from "../Models/Admin";
import { ROLE_STATUS, ROLES } from "../Types/Enums";
import { sendEmail } from "../Utils/Utlis";
import { emailOtpModel } from "../Models/emailOtp";
import dotenv from "dotenv";

// Ensure environment variables are loaded before accessing them
dotenv.config();

const JWT_SECRET = process.env["JWT_SECRET"]!;

// Signup
const sendOtp = async (req: Request, res: Response) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const response: StandardResponse = {
      message: `${errors.array()}`,
      success: false,
    };

    return res.status(401).json(response);
  }

  const {
    email,
    fullName,
    decodedToken,
  }: {
    decodedToken: decodedTokenPayload | undefined;
    email: string;
    fullName: string;
  } = req.body;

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

    if (!decodedToken) {
      const response: StandardResponse = {
        message: "User is not authenticated",
        success: false,
      };
      return res.status(401).json(response);
    }

    //Send otp
    await sendEmail(email, fullName);

    const response: StandardResponse = {
      message: `OTP sent successfully`,
      success: true,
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

const signup = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const response: StandardResponse = {
        message: `${errors.array()}`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const {
      fullName,
      email,
      password,
      role,
      avatar,
      otp,
      decodedToken,
    }: {
      decodedToken: decodedTokenPayload | undefined;
      email: string;
      fullName: string;
      password: string;
      role: ROLES;
      avatar: string;
      otp: number;
    } = req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: "User is not authenticated",
        success: false,
      };
      return res.status(401).json(response);
    }

    const existing = await userModel.findOne({ email });

    if (existing) {
      const response: StandardResponse = {
        message: "Email already exists",
        success: false,
      };

      return res.status(401).json(response);
    }

    //Check if otp is correct
    const getOtp = await emailOtpModel
      .findOne({ email })
      .sort({ createdAt: -1 })
      .exec();

    if (!getOtp) {
      const response: StandardResponse = {
        message: "No otp exists for the given email",
        success: false,
      };

      return res.status(401).json(response);
    }
    if (getOtp.otp !== otp) {
      const response: StandardResponse = {
        message: "Wrong otp",
        success: false,
      };

      return res.status(401).json(response);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    let image;
    if (avatar) image = avatar.split(",")[1];

    const model = (role === ROLES.USER ? userModel : ownerModel) as any;

    const user = await model.create({
      fullName,
      email,
      password: hashed,
      profilePic: image || undefined,
      status: ROLE_STATUS.INACTIVE,
    });

    if (!user) {
      const response: StandardResponse = {
        message: "Could not create user",
        success: false,
      };

      return res.status(401).json(response);
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: (user._id as Types.ObjectId).toString(),
        email: user.email,
        fullName: user.fullName,
        role: role,
        status: user.status,
      },
      JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    const response: DataResponse = {
      message: `Signup successfull`,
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

  try {
    const {
      email,
      password,
      decodedToken,
    }: { email: string; password: string; decodedToken: decodedTokenPayload } =
      req.body;

    if (!decodedToken) {
      const response: StandardResponse = {
        message: "User is not authenticated",
        success: false,
      };
      return res.status(401).json(response);
    }

    let people;

    people = await userModel.findOne({ email });

    if (!people) {
      people = await ownerModel.findOne({ email });
    }
    if (!people) {
      people = await adminModel.findOne({ email });
    }

    if (!people) {
      const response: StandardResponse = {
        message: `User not found`,
        success: false,
      };

      return res.status(401).json(response);
    }

    // Compare passwords
    const match = await bcrypt.compare(password, people.password);

    if (!match) {
      const response: StandardResponse = {
        message: `Invalid credentials`,
        success: false,
      };

      return res.status(401).json(response);
    }

    const modelname = (people.constructor as any).modelName;

    let role;

    if (modelname == "userModel") {
      role = ROLES.USER;
    } else if (modelname == "adminModel") {
      role = ROLES.ADMIN;
    } else {
      role = ROLES.OWNER;
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: (people._id as Types.ObjectId).toString(),
        email: people.email,
        fullName: people.fullName,
        role: role,
        status: people.status,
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

export { signup, login, sendOtp };
