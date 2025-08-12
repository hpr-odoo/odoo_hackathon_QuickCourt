import { Document, Types } from "mongoose";
import { BOOKING_STATUS, ROLE_STATUS, SPORTS, VENUE_STATUS } from "./Enums";

// interface IVotes {
// 	upVoters: Types.ObjectId[];
// 	downVoters: Types.ObjectId[];
// }

// interface IQuestion {
// 	title: string;
// 	description: string;
// 	tags: string[];
// 	answerList: Types.ObjectId[];
// 	acceptedAnswer: Types.ObjectId | null;
// 	votes: IVotes;
// 	user: Types.ObjectId;
// 	isDeleted: boolean;
// 	isReported: boolean;
// }

// export interface IQuestionDocument extends IQuestion, Document {
// 	createdAt: Date;
// 	updatedAt: Date;
// }

// interface IAnswer {
// 	description: string;
// 	commentList: Types.ObjectId[];
// 	votes: IVotes;
// 	user: Types.ObjectId;
// 	isDeleted: boolean;
// 	question: Types.ObjectId;
// 	isReported: boolean;
// }

// export interface IAnswerDocument extends IAnswer, Document {
// 	createdAt: Date;
// 	updatedAt: Date;
// }

// interface IComment {
// 	comment: string;
// 	user: Types.ObjectId;
// 	isDeleted: boolean;
// 	commentedOn: Types.ObjectId;
// 	isReported: boolean;
// }

// export interface ICommentDocument extends IComment, Document {
// 	createdAt: Date;
// 	updatedAt: Date;
// }

// interface ITag {
// 	name: string;
// }

// export interface ITagDocument extends ITag, Document {
// 	createdAt: Date;
// 	updatedAt: Date;
// }

// interface IUser {
// 	username: string;
// 	email: string;
// 	password: string;
// 	isAdmin: boolean;
// 	isActive: boolean;
// 	questionsAsked: Types.ObjectId[];
// 	answersGiven: Types.ObjectId[];
// 	commentsGiven: Types.ObjectId[];
// 	notificationList: {
// 		text: string;
// 		read: boolean;
// 	}[];
// 	isReported: boolean;
// }

// export interface IUserDocument extends IUser, Document {
// 	createdAt: Date;
// 	updatedAt: Date;
// }

export interface IAdmin {
  fullName: string;
  email: string;
  password: string;
  profilePic: Buffer | undefined;
  status: ROLE_STATUS;
}

export interface IAdminDocument extends IAdmin, Document {
  createdAt: Date;
  updatedAt: Date;
}

export interface IUser {
  fullName: string;
  email: string;
  password: string;
  profilePic: Buffer | undefined;
  status: ROLE_STATUS;
  bookingHistory: IBooking[];
  activeBookings: IBooking[];
}

export interface IUserDocument extends IUser, Document {
  createdAt: Date;
  updatedAt: Date;
}

export interface IOwner {
  fullName: string;
  email: string;
  password: string;
  profilePic: Buffer | undefined;
  status: ROLE_STATUS;
  myVenues: Types.ObjectId[];
  myCourts: Types.ObjectId[];
}

export interface IOwnerDocument extends IOwner, Document {
  createdAt: Date;
  updatedAt: Date;
}

export interface IVenue {
  name: string;
  picture: String[];
  video: string | undefined;
  operatingHours: string;
  address: string;
  city: string;
  amenities: string[];
  about: string;
  cid: Types.ObjectId[];
  sports: SPORTS[];
  location: number[];
  venueStatus: VENUE_STATUS;
  feedback: Types.ObjectId[];
}

export interface IVenueDocument extends IVenue, Document {
  createdAt: Date;
  updatedAt: Date;
}

export interface ICourt {
  name: string;
  vid: Types.ObjectId;
  sport: SPORTS;
  courtStatus: CourtStatus[];
  monFri: {
    timing: TimeSlot;
    price: number;
  }[];
  satSun: {
    timing: TimeSlot;
    price: number;
  }[];
  holiday: {
    timing: TimeSlot;
    price: number;
  }[];
}

export interface ICourtDocument extends ICourt, Document {
  createdAt: Date;
  updatedAt: Date;
}

export interface TimeSlot {
  startTiming: string;
  endTiming: string;
}

export interface CourtStatus {
  date: Date;
  timing: TimeSlot[];
}

export interface IBooking {
  user: Types.ObjectId;
  schedule: {
    date: Date;
    timing: {
      timeslot: TimeSlot;
      venue: {
        vid: Types.ObjectId;
        cid: Types.ObjectId[];
      }[];
    }[];
  }[];
  bookingStatus: BOOKING_STATUS;
  price: number;
}

export interface IBookingDocument extends IBooking, Document {
  createdAt: Date;
  updatedAt: Date;
}

export interface IFeedback {
  user: Types.ObjectId;
  vid: Types.ObjectId;
  rating: number;
  review: string;
}

export interface IFeedbackDocument extends IFeedback, Document {
  createdAt: Date;
  updatedAt: Date;
}

export interface IReport {
  email: string;
  reportedBy: { email: string; comment: string }[];
}

export interface IReportDocument extends IReport, Document {
  createdAt: Date;
  updatedAt: Date;
}
