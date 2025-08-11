import { model, Model, Query, Schema } from "mongoose";
import { IOwnerDocument } from "../Types/ModelTypes";
import { HOOKS, ROLE_STATUS } from "../Types/Enums";
import { validateObjectIds } from "../Utils/Utlis";
import { ownerCheckForIncludes } from "../Utils/Checks";

// TODO: Use inheritance for fullName,email,password,profilePic

const ownerSchema = new Schema<IOwnerDocument>(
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
      type: Buffer,
      required: false,
    },
    status: {
      type: String,
      required: true,
      default: ROLE_STATUS.ACTIVE,
      enum: Object.values(ROLE_STATUS),
    },
    myVenues: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "venueModel",
          required: true,
        },
      ],
    },
    myCourts: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "courtModel",
          required: true,
        },
      ],
    },
  },
  {
    timestamps: true,
  }
);

ownerSchema.pre("validate", function (next) {
  const doc = this;

  if (doc.myVenues && !validateObjectIds(doc.myVenues)) {
    return next(new Error("Invalid ObjectId found in myVenues"));
  }

  if (doc.myCourts && !validateObjectIds(doc.myCourts)) {
    return next(new Error("Invalid ObjectId found in myCourts"));
  }

  if (this.profilePic) {
    const sizeInBytes = this.profilePic.length; // Buffer length in bytes
    const maxSize = 1 * 1024 * 1024; // 1MB in bytes

    if (sizeInBytes > maxSize) {
      return next(new Error("profilePic must be at atmost 1MB in size"));
    }
  }

  next();
});

const updateHooks = /^(update|updateOne|updateMany|findOneAndUpdate)$/;

ownerSchema.pre(updateHooks, function (this: Query<any, any>, next) {
  // `this` is the query object
  const query = this.getQuery();

  if (query && query["myVenues"] && !validateObjectIds(query["myVenues"])) {
    return next(new Error("Invalid ObjectId found in myVenues"));
  }

  if (query && query["myCourts"] && !validateObjectIds(query["myCourts"])) {
    return next(new Error("Invalid ObjectId found in myCourts"));
  }
});

HOOKS.forEach(function (hook) {
  ownerSchema.pre(
    hook,
    { document: false, query: true },
    ownerCheckForIncludes
  );
});

export const ownerModel: Model<IOwnerDocument> = model<IOwnerDocument>(
  "ownerModel",
  ownerSchema
);
