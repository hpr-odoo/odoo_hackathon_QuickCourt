import { model, Model, Schema } from "mongoose";
import { IUserDocument } from "../Types/ModelTypes";
import { HOOKS, ROLE_STATUS } from "../Types/Enums";
import { userCheckForIncludes } from "../Utils/Checks";

const userSchema = new Schema<IUserDocument>(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    profilePic: {
      type: String,
      required: false,
    },
    bookingHistory: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "bookingModel",
          required: true,
        },
      ],
      default: [],
    },
    activeBookings: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "bookingModel",
          required: true,
        },
      ],
      default: [],
    },
    status: {
      type: String,
      required: true,
      default: ROLE_STATUS.ACTIVE,
      enum: Object.values(ROLE_STATUS),
    },
  },
  {
    timestamps: true,
  }
);

HOOKS.forEach(function (hook) {
  userSchema.pre(hook, { document: false, query: true }, userCheckForIncludes);
});

userSchema.pre("validate", function (next) {
  if (this.profilePic) {
    const sizeInBytes = this.profilePic.length; // Buffer length in bytes
    const maxSize = 1 * 1024 * 1024; // 1MB in bytes

    if (sizeInBytes > maxSize) {
      return next(new Error("profilePic must be at atmost 1MB in size"));
    }
  }

  next();
});

export const userModel: Model<IUserDocument> = model<IUserDocument>(
  "userModel",
  userSchema
);
