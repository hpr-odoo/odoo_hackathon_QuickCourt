import { model, Model, Query, Schema } from "mongoose";
import { IUserDocument } from "../Types/ModelTypes";

const userSchema = new Schema<IUserDocument>(
	{
		username: {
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
		isAdmin: {
			type: Boolean,
			default: false,
		},
		isActive: {
			type: Boolean,
			default: true,
		},
		questionsAsked: {
			type: [
				{
					type: Schema.Types.ObjectId,
					ref: "questionModel",
					required: true,
				},
			],
			default: [],
		},
		answersGiven: {
			type: [
				{
					type: Schema.Types.ObjectId,
					ref: "answerModel",
					required: true,
				},
			],
			default: [],
		},
		commentsGiven: {
			type: [
				{
					type: Schema.Types.ObjectId,
					ref: "commentModel",
					required: true,
				},
			],
			default: [],
		},
		notificationList: {
			type: [
				{
					text: { type: String, required: true },
					read: { type: Boolean, default: false },
				},
			],
		},
		isReported: {
			type: Boolean,
			default: false,
		},
	},
	{
		timestamps: true,
	},
);

userSchema.pre(/^find/, function (this: Query<any, any>, next) {
	const query = this.getQuery();

	const includeDeleted = query["includeDeleted"] === true;

	if (!includeDeleted) {
		this.where({ isDeleted: false });
	}

	delete query["includeDeleted"];
	this.setQuery(query);

	next();
});

export const userModel: Model<IUserDocument> = model<IUserDocument>(
	"userModel",
	userSchema,
);
