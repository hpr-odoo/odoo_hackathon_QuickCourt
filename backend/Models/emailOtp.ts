import { model, Schema } from "mongoose";

const emailOtpSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
    },
    otp: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const emailOtpModel = model("emailOtpModel", emailOtpSchema);
