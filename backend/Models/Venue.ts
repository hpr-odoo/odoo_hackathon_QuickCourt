import { model, Model, Query, Schema, Types } from "mongoose";
import { IVenueDocument } from "../Types/ModelTypes";
import { HOOKS, SPORTS, VENUE_STATUS } from "../Types/Enums";
import { validateObjectIds } from "../Utils/Utlis";
import { venueCheckForIncludes } from "../Utils/Checks";

const venueSchema = new Schema<IVenueDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    picture: {
      type: [
        {
          type: String,
          required: true,
        },
      ],
    },
    video: {
      type: String,
      required: false,
    },
    operatingHours: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    amenities: {
      type: String,
      required: false,
    },
    about: {
      type: String,
      required: false,
    },
    cid: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "courtModel",
          required: true,
        },
      ],
    },
    sports: {
      type: [
        {
          type: String,
          required: true,
          enum: Object.values(SPORTS),
        },
      ],
    },
    location: {
      type: [
        {
          type: Number,
          required: true,
        },
      ],
    },
    venueStatus: {
      type: String,
      required: true,
      default: VENUE_STATUS.PENDING,
      enum: Object.values(VENUE_STATUS),
    },
    feedback: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "feedbackModel",
          required: true,
        },
      ],
    },
  },
  {
    timestamps: true,
  }
);

HOOKS.forEach(function (hook) {
  venueSchema.pre(
    hook,
    { document: false, query: true },
    venueCheckForIncludes
  );
});

venueSchema.pre("validate", function (next) {
  const pics = this.picture;

  if (!Array.isArray(pics) || pics.length === 0) {
    return next(new Error("picture array is required and cannot be empty"));
  }

  const maxSize = 1 * 1024 * 1024; // 1MB in bytes
  for (const pic of pics) {
    if (!Buffer.isBuffer(pic)) {
      return next(new Error("Each picture must be a Buffer"));
    }
    if (pic.length >= maxSize) {
      return next(new Error("Each picture must be less than 1MB"));
    }
  }

  if (this.video) {
    // Base64 string size calculation:
    // size_in_bytes = (base64_length * 3) / 4 - padding
    const base64String = this.video;
    const padding = base64String.endsWith("==")
      ? 2
      : base64String.endsWith("=")
      ? 1
      : 0;
    const sizeInBytes = (base64String.length * 3) / 4 - padding;

    const maxSize = 15 * 1024 * 1024; // 15MB

    if (sizeInBytes > maxSize) {
      return next(new Error("Video size must be less than 15MB"));
    }
  }

  const loc = this.location;

  if (!Array.isArray(loc) || loc.length === 0) {
    return next(new Error("location must be a non-empty array"));
  }

  for (const num of loc) {
    if (typeof num !== "number" || Number.isNaN(num)) {
      return next(new Error("location array must contain only valid numbers"));
    }
  }
  const cid = this.cid;

  if (!Array.isArray(cid) || cid.length === 0) {
    return next(new Error("cid must be a non-empty array"));
  }

  for (const id of cid) {
    if (!Types.ObjectId.isValid(id)) {
      return next(new Error(`Invalid ObjectId found in cid: ${id}`));
    }
  }

  if (this.cid && !validateObjectIds(this.cid)) {
    return next(new Error("Invalid ObjectId found in cid"));
  }

  next();
});

const updateHooks = /^(update|updateOne|updateMany|findOneAndUpdate)$/;

venueSchema.pre(updateHooks, function (this: Query<any, any>, next) {
  // `this` is the query object
  const query = this.getQuery();

  if (query && query["cid"] && !validateObjectIds(query["cid"])) {
    return next(new Error("Invalid ObjectId found in myVenues"));
  }

  const loc = query["location"];

  if (!Array.isArray(loc) || loc.length === 0) {
    return next(new Error("location must be a non-empty array"));
  }

  for (const num of loc) {
    if (typeof num !== "number" || Number.isNaN(num)) {
      return next(new Error("location array must contain only valid numbers"));
    }
  }
});

export const venueModel: Model<IVenueDocument> = model<IVenueDocument>(
  "venueModel",
  venueSchema
);
