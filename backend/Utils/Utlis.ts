import { Types } from "mongoose";
import nodemailer from "nodemailer";
import { emailOtpModel } from "../Models/emailOtp";

export function validateObjectIds(arr: any[]) {
  if (!Array.isArray(arr)) return false;
  return arr.every((item) => Types.ObjectId.isValid(item));
}

export async function sendEmail(to: string,fullName:string) {
  // 1. Create transporter using Gmail SMTP
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "amaan.shaikh.dev@gmail.com", // your Gmail address
      pass: "", // your Gmail app password or OAuth2 token
    },
  });
  const num = Math.floor(Math.random() * 100000);
  // 2. Email options
  let mailOptions = {
    from: "Get your otp",
    to: to,
    subject: "OTP for signup",
    text: `<!doctype html>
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
      <img src="https://drive.google.com/file/d/18XBf-V-KUx-B9jk0we5wMlHAH5bPskCb/preview" alt="Quick Court Logo">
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
      © {{CURRENT_YEAR}} Quick Court. All rights reserved.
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
