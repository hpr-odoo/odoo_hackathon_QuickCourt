import { model, Model, Schema } from "mongoose";
import { IFeedbackDocument } from "../Types/ModelTypes";

const feedbackSchema = new Schema<IFeedbackDocument>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "userModel",
      required: true,
    },
    vid: {
      type: Schema.Types.ObjectId,
      ref: "venueModel",
      required: true,
    },
    review: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const feedbackModel: Model<IFeedbackDocument> = model<IFeedbackDocument>(
  "feedbackModel",
  feedbackSchema
);