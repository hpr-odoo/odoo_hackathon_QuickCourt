import { body } from "express-validator";
import { Types } from "mongoose";
import { SPORTS, VENUE_STATUS } from "../Types/Enums";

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

const validateCreateVenue = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isString()
    .withMessage("Name must be a string"),

  body("picture")
    .isArray({ min: 1 })
    .withMessage("Picture must be a non-empty array"),
  body("picture.*")
    .isString()
    .withMessage("Each picture must be a base64 string"),
  body("video")
    .optional()
    .isString()
    .withMessage("Video must be a url string")
    .custom((val) => {
      // Validate base64 size limit (15MB)
      const padding = val.endsWith("==") ? 2 : val.endsWith("=") ? 1 : 0;
      const sizeInBytes = (val.length * 3) / 4 - padding;
      return sizeInBytes <= 15 * 1024 * 1024;
    })
    .withMessage("Video size must be less than 15MB"),

  body("operatingHours")
    .notEmpty()
    .withMessage("Operating hours are required")
    .isString()
    .withMessage("Operating hours must be a string"),

  body("address")
    .notEmpty()
    .withMessage("Address is required")
    .isString()
    .withMessage("Address must be a string"),

  body("city")
    .notEmpty()
    .withMessage("City is required")
    .isString()
    .withMessage("City must be a string"),

  body("amenities")
    .optional()
    .isString()
    .withMessage("Amenities must be a string"),

  body("about").optional().isString().withMessage("About must be a string"),

  body("cid").isArray({ min: 1 }).withMessage("cid must be a non-empty array"),
  body("cid.*")
    .custom((val) => Types.ObjectId.isValid(val))
    .withMessage("Each cid must be a valid ObjectId"),

  body("sports")
    .isArray({ min: 1 })
    .withMessage("Sports must be a non-empty array"),
  body("sports.*")
    .isString()
    .isIn(Object.values(SPORTS))
    .withMessage("Each sport must be one of the allowed values"),

  body("location")
    .isArray({ min: 1 })
    .withMessage("Location must be a non-empty array"),
  body("location.*")
    .isNumeric()
    .withMessage("Each location element must be a valid number"),

  body("venueStatus")
    .optional()
    .isString()
    .isIn(Object.values(VENUE_STATUS))
    .withMessage("VenueStatus must be a valid status"),

  body("feedback").optional().isArray(),
  body("feedback.*")
    .custom((val) => Types.ObjectId.isValid(val))
    .withMessage("Each feedback must be a valid ObjectId"),
];

const timingArrays = ["monFri", "satSun", "holiday"];
const validateCreateCourt = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isString()
    .withMessage("Name must be a string"),

  body("vid")
    .notEmpty()
    .withMessage("Venue ID (vid) is required")
    .custom((val) => Types.ObjectId.isValid(val))
    .withMessage("vid must be a valid ObjectId"),

  body("sport")
    .notEmpty()
    .withMessage("Sport is required")
    .isString()
    .withMessage("Sport must be a string")
    .isIn(Object.values(SPORTS))
    .withMessage("Sport must be one of allowed values"),

  body("courtStatus")
    .optional()
    .isArray()
    .withMessage("courtStatus must be an array"),
  body("courtStatus.*.date")
    .optional()
    .isISO8601()
    .toDate()
    .withMessage("Each courtStatus.date must be a valid date"),
  body("courtStatus.*.timing")
    .optional()
    .isArray({ min: 1 })
    .withMessage("courtStatus.timing must be a non-empty array"),
  body("courtStatus.*.timing.*.startTiming")
    .optional()
    .isString()
    .withMessage("courtStatus.timing.startTiming must be a string"),
  body("courtStatus.*.timing.*.endTiming")
    .optional()
    .isString()
    .withMessage("courtStatus.timing.endTiming must be a string"),

  ...timingArrays.flatMap((day) => [
    body(day)
      .isArray({ min: 1 })
      .withMessage(`${day} must be a non-empty array`),

    body(`${day}.*.startTiming`)
      .isString()
      .withMessage(`${day} startTiming must be a string`),

    body(`${day}.*.endTiming`)
      .isString()
      .withMessage(`${day} endTiming must be a string`),

    body(`${day}.*.price`)
      .optional()
      .isNumeric()
      .withMessage(`${day} price must be numeric if provided`),
  ]),
];

export { bookVenueAndCourtValidator, validateCreateVenue, validateCreateCourt };
