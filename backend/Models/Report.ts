import { model, Model, Schema } from "mongoose";
import { IReportDocument } from "../Types/ModelTypes";

const reportSchema = new Schema<IReportDocument>(
  {
    email: {
      type: String,
      required: true,
    },
    reportedBy: {
      type: [
        {
          email: {
            type: String,
            required: true,
          },
          comment: {
            type: String,
            required: true,
          },
        },
      ],
    },
  },
  {
    timestamps: true,
  }
);

reportSchema.pre("validate", function (next) {
  if (
    !this.reportedBy ||
    !Array.isArray(this.reportedBy) ||
    this.reportedBy.length === 0
  ) {
    return next(new Error("Reportedby should be an array"));
  }

  for (const report of this.reportedBy) {
    if (
      !report.comment ||
      typeof report.comment !== "string" ||
      report.comment.trim() === ""
    ) {
      return next(
        new Error("Comment is required and cannot be empty in reportedBy")
      );
    }
  }
  next();
});

export const reportModel: Model<IReportDocument> = model<IReportDocument>(
  "reportModel",
  reportSchema
);
