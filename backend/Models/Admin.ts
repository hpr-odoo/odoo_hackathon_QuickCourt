import { model, Model, Schema } from "mongoose";
import { IAdminDocument } from "../Types/ModelTypes";
import { HOOKS, ROLE_STATUS } from "../Types/Enums";
import { adminCheckForIncludes } from "../Utils/Checks";

const adminSchema = new Schema<IAdminDocument>(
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
  adminSchema.pre(
    hook,
    { document: false, query: true },
    adminCheckForIncludes
  );
});

adminSchema.pre("validate", function (next) {
  if (this.profilePic) {
    const sizeInBytes = this.profilePic.length; // Buffer length in bytes
    const maxSize = 1 * 1024 * 1024; // 1MB in bytes

    if (sizeInBytes > maxSize) {
      return next(new Error("profilePic must be at atmost 1MB in size"));
    }
  }

  next();
});

export const adminModel: Model<IAdminDocument> = model<IAdminDocument>(
  "adminModel",
  adminSchema
);
