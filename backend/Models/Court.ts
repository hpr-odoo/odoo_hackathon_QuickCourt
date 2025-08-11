import { model, Model, Query, Schema, Types } from "mongoose";
import { ICourtDocument } from "../Types/ModelTypes";
import { HOOKS, SPORTS } from "../Types/Enums";
import { courtCheck } from "../Utils/Checks";

const courtSchema = new Schema<ICourtDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    vid: {
      type: Schema.Types.ObjectId,
      ref: "courtModel",
      required: true,
    },
    sport: {
      type: String,
      required: true,
      enum: Object.values(SPORTS),
    },
    courtStatus: {
      type: [
        {
          date: { type: Date, required: true },
          timing: {
            type: [
              {
                startTiming: { type: String, required: true },
                endTiming: { type: String, required: true },
              },
            ],
            required: true,
          },
        },
      ],
    },
    monFri: {
      type: [
        {
          startTiming: { type: String, required: true },
          endTiming: { type: String, required: true },
          price: Number,
        },
      ],
    },
    satSun: {
      type: [
        {
          startTiming: { type: String, required: true },
          endTiming: { type: String, required: true },
          price: Number,
        },
      ],
    },
    holiday: {
      type: [
        {
          startTiming: { type: String, required: true },
          endTiming: { type: String, required: true },
          price: Number,
        },
      ],
    },
  },
  {
    timestamps: true,
  }
);

HOOKS.forEach(function (hook) {
  courtSchema.pre(hook, { document: false, query: true }, courtCheck);
});

courtSchema.pre("validate", function (next) {
  const arrs = ["monFri", "satSun", "holiday"];

  const doc = this as any;

  for (const field of arrs) {
    const val = doc[field];
    if (!Array.isArray(val) || val.length === 0) {
      return next(new Error(`${field} must be a non-empty array`));
    }
  }
  next();
});

export const courtModel: Model<ICourtDocument> = model<ICourtDocument>(
  "courtModel",
  courtSchema
);
