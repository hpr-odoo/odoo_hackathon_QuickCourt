import { BOOKING_STATUS } from "../Types/Enums";
import { IBookingDocument } from "../Types/ModelTypes";
import { model, Model, Schema } from "mongoose";

const bookingSchema = new Schema<IBookingDocument>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "userModel",
      required: true,
    },
    schedule: {
      type: [
        {
          date: { type: Date, required: true },
          timing: {
            type: [
              {
                timeslot: {
                  type: {
                    startTiming: { type: String, required: true },
                    endTiming: { type: String, required: true },
                  },
                  required: true,
                },
                venue: {
                  type: [
                    {
                      vid: {
                        type: Schema.Types.ObjectId,
                        ref: "venueModel",
                        required: true,
                      },
                      cid: [
                        {
                          type: Schema.Types.ObjectId,
                          ref: "courtModel",
                          required: true,
                        },
                      ],
                    },
                  ],
                  required: true,
                },
              },
            ],
            required: true,
          },
        },
      ],
      required: true,
    },
    bookingStatus: {
      type: String,
      enum: Object.values(BOOKING_STATUS),
      default: BOOKING_STATUS.CONFIRMED,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

bookingSchema.pre("validate", function (next) {
  // 1️⃣ Check schedule array
  if (!this.schedule || this.schedule.length === 0) {
    return next(new Error("Schedule must have at least one entry."));
  }

  for (const sched of this.schedule) {
    // 2️⃣ Check timing array
    if (!sched.timing || sched.timing.length === 0) {
      return next(
        new Error("Each schedule entry must have at least one timing.")
      );
    }

    for (const time of sched.timing) {
      // 3️⃣ Check timeslot
      if (
        !time.timeslot ||
        !time.timeslot.startTiming ||
        !time.timeslot.endTiming
      ) {
        return next(
          new Error(
            "Each timing must have a timeslot with both startTiming and endTiming."
          )
        );
      }

      // 4️⃣ Check venue array
      if (!time.venue || time.venue.length === 0) {
        return next(new Error("Each timing must have at least one venue."));
      }

      for (const venue of time.venue) {
        // 5️⃣ vid required
        if (!venue.vid) {
          return next(new Error("Each venue must have a vid."));
        }

        // 6️⃣ cid required and non-empty
        if (!venue.cid || venue.cid.length === 0) {
          return next(new Error("Each venue must have at least one cid."));
        }
      }
    }
  }

  next();
});

export const bookingModel: Model<IBookingDocument> = model<IBookingDocument>(
  "bookingtModel",
  bookingSchema
);
