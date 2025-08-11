import { body } from "express-validator";

const bookVenueAndCourtValidator = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),
  body("schedule")
    .isArray({ min: 1 })
    .withMessage("Schedule must be a non-empty array"),

  // date field
  body("schedule.*.date")
    .notEmpty()
    .withMessage("Date is required")
    .custom((value) => {
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        throw new Error(
          "Date must be a valid JavaScript Date string or timestamp"
        );
      }
      return true;
    }),

  // timing must be a non-empty array
  body("schedule.*.timing")
    .isArray({ min: 1 })
    .withMessage("Timing must be a non-empty array"),

  // timeslot.startTiming
  body("schedule.*.timing.*.timeslot.startTiming")
    .notEmpty()
    .withMessage("Start timing is required")
    .isString()
    .withMessage("Start timing must be a string"),

  // timeslot.endTiming
  body("schedule.*.timing.*.timeslot.endTiming")
    .notEmpty()
    .withMessage("End timing is required")
    .isString()
    .withMessage("End timing must be a string"),

  // venue must be a non-empty array
  body("schedule.*.timing.*.venue")
    .isArray({ min: 1 })
    .withMessage("Venue must be a non-empty array"),

  // venue[].vid
  body("schedule.*.timing.*.venue.*.vid")
    .notEmpty()
    .withMessage("Venue ID is required")
    .isMongoId()
    .withMessage("Venue ID must be a valid Mongo ObjectId"),

  // venue[].cid must be a non-empty array
  body("schedule.*.timing.*.venue.*.cid")
    .isArray({ min: 1 })
    .withMessage("Court IDs must be a non-empty array"),

  // venue[].cid[*]
  body("schedule.*.timing.*.venue.*.cid.*")
    .notEmpty()
    .withMessage("Court ID is required")
    .isMongoId()
    .withMessage("Court ID must be a valid Mongo ObjectId"),
];

export { bookVenueAndCourtValidator };
