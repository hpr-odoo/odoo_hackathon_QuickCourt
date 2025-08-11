import { Types } from "mongoose";
import nodemailer from "nodemailer";
import { emailOtpModel } from "../Models/emailOtp";
import { venueModel } from "../Models/Venue";
import {
  DataResponse,
  decodedTokenPayload,
  StandardResponse,
} from "../Types/GeneralTypes";
import { COMMON_ENUM, ROLES } from "../Types/Enums";

export function validateObjectIds(arr: any[]) {
  if (!Array.isArray(arr)) return false;
  return arr.every((item) => Types.ObjectId.isValid(item));
}

export async function sendEmail(to: string, fullName: string) {
  // 1. Create transporter using Gmail SMTP
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env["MAIL_USER"],
      pass: process.env["MAIL_PASS"],
    },
  });
  const num = Math.floor(100000 + Math.random() * 900000);
  // 2. Email options
  let mailOptions = {
    from: "Get your otp",
    to: to,
    subject: "OTP for signup",
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Quick Court — Email Verification OTP</title>
  <style>
    body {
      margin: 0; padding: 0;
      background: #f9fafb;
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
      color: #111827;
    }
    .wrapper {
      max-width: 500px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 14px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.06);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #06b6d4, #0ea5a4);
      padding: 24px;
      text-align: center;
      color: #fff;
    }
    .header img {
      width: 52px;
      height: 52px;
      border-radius: 8px;
      margin-bottom: 10px;
    }
    .header h1 {
      font-size: 22px;
      margin: 0;
      font-weight: 600;
    }
    .content {
      padding: 28px 24px;
      text-align: center;
    }
    .content p {
      font-size: 15px;
      line-height: 1.6;
      color: #374151;
      margin: 0 0 22px;
    }
    .otp {
      display: inline-block;
      font-size: 30px;
      letter-spacing: 10px;
      font-weight: bold;
      background: #f3f4f6;
      padding: 16px 24px;
      border-radius: 10px;
      border: 1px solid #e5e7eb;
      color: #111827;
    }
    .footer {
      font-size: 13px;
      color: #6b7280;
      text-align: center;
      padding: 18px;
      background: #f9fafb;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <img src="https://res.cloudinary.com/dfqbrvssx/image/upload/v1754932350/QUICK_COURT_svfhgd.png" alt="Quick Court Logo">
      <h1>Quick Court</h1>
    </div>
    <div class="content">
      <p>Hello ${fullName} - ${to},<br>
      Here’s your OTP to verify your email for <strong>Quick Court</strong>:</p>
      
      <div class="otp">${num}</div>

      <p style="margin-top: 20px; font-size: 13px; color: #6b7280;">
        If you didn’t request this, please ignore this email.
      </p>
    </div>
    <div class="footer">
      © ${new Date().getFullYear()} Quick Court. All rights reserved.
    </div>
  </div>
</body>
</html>`,
  };

  const createOtpInDb = await emailOtpModel.create({ email: to, otp: num });

  if (!createOtpInDb) {
    throw new Error("Could not create otp");
  }

  // 3. Send email
  let info = await transporter.sendMail(mailOptions);
}

const getVenueByIdUtil = async (vid: string, decodedToken: decodedTokenPayload) => {
  try {
    let venue;

    if (decodedToken.role === ROLES.ADMIN) {
      venue = await venueModel
        .findById({ _id: vid }, undefined, {
          [COMMON_ENUM.INCLUDE_PENDING]: true,
          [COMMON_ENUM.INCLUDE_REJECTED]: true,
        })
        .lean();
    } else {
      venue = await venueModel.findById({ _id: vid }).lean();
    }

    if (!venue) {
      const response: StandardResponse = {
        message: `Could not get venue`,
        success: false,
      };

      return response;
    }

    const response: DataResponse = {
      message: `Got venue successfully`,
      success: true,
      data: venue,
    };

    return response;
  } catch (err) {
    console.error(err);

    const response: StandardResponse = {
      message: `Error while fetching venue ${err}`,
      success: false,
    };

    return response;
  }
};

export { getVenueByIdUtil };
