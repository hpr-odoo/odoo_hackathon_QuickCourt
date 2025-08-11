import { body, param, query, check } from "express-validator";
import { Types } from "mongoose";

// Password strength regex: min 5 - 10 chars, at least one uppercase, one lowercase, one digit, one special char
const passwordPattern =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};:'"\\|,.<>/?]).{8,20}$/;

// Validation & sanitization chains for signup
const signupValidation = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("fullName is required")
    .isLength({ min: 3 })
    .withMessage("fullName must be at least 3 characters")
    .escape(),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .matches(passwordPattern)
    .withMessage(
      "Password must be 8 - 20 chars, include uppercase, lowercase, number, special char"
    ),
  body("role")
    .notEmpty()
    .isIn(["USER", "OWNER"])
    .withMessage("Should either be USER or OWNER"),
  body("otp")
    .notEmpty()
    .withMessage("OTP is required")
    .isNumeric()
    .withMessage("OTP must be numeric")
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be 6 digits"),
];

// Validation & sanitization chains for login
const loginValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required"),
];

const otpValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("fullName is required")
    .isLength({ min: 3 })
    .withMessage("fullName must be at least 3 characters")
    .escape(),
];

// // Validation & sanitization chains
// const createQuestionValidation = [
// 	body("title")
// 		.trim()
// 		.notEmpty()
// 		.withMessage("Title is required")
// 		.isLength({ min: 5 })
// 		.withMessage("Title must be at least 5 characters")
// 		.escape(),
// 	body("description")
// 		.trim()
// 		.notEmpty()
// 		.withMessage("Description is required")
// 		.isLength({ min: 10 })
// 		.withMessage("Description must be at least 10 characters")
// 		.escape(),
// 	body("tags")
// 		.isArray({ min: 1 })
// 		.withMessage("Tags must be a non-empty array")
// 		.custom((tags: any[]) => tags.every((tag) => typeof tag === "string"))
// 		.withMessage("Each tag must be a string")
// 		.bail()
// 		.customSanitizer((tags) => tags.map((tag: any) => tag.trim().toLowerCase())),
// ];

// const updateQuestionValidation = [
// 	param("id")
// 		.custom((id) => Types.ObjectId.isValid(id))
// 		.withMessage("Invalid question ID"),
// 	body("title")
// 		.optional()
// 		.trim()
// 		.isLength({ min: 5 })
// 		.withMessage("Title must be at least 5 characters")
// 		.escape(),
// 	body("description")
// 		.optional()
// 		.trim()
// 		.isLength({ min: 10 })
// 		.withMessage("Description must be at least 10 characters")
// 		.escape(),
// 	body("tags")
// 		.optional()
// 		.isArray()
// 		.withMessage("Tags must be an array")
// 		.custom((tags: any[]) => tags.every((tag) => typeof tag === "string"))
// 		.withMessage("Each tag must be a string")
// 		.bail()
// 		.customSanitizer((tags) => tags.map((tag: any) => tag.trim().toLowerCase())),
// ];

// const getByIdValidation = [
// 	param("id")
// 		.custom((id) => Types.ObjectId.isValid(id))
// 		.withMessage("Invalid question ID"),
// ];

// const getAllValidation = [
// 	query("tags")
// 		.optional()
// 		.custom((value) => typeof value === "string")
// 		.withMessage("tags must be comma-separated string")
// 		.bail()
// 		.customSanitizer((value) =>
// 			value.split(",").map((tag: any) => tag.trim().toLowerCase()),
// 		),
// 	query("user")
// 		.optional()
// 		.custom((id) => Types.ObjectId.isValid(id))
// 		.withMessage("Invalid user ID"),
// 	query("includeDeleted").optional().toBoolean(),
// 	query("includeReported").optional().toBoolean(),
// ];

// // -- Validation & Sanitization --
// const createAnswerValidation = [
// 	body("description")
// 		.trim()
// 		.notEmpty()
// 		.withMessage("Description is required")
// 		.isLength({ min: 5 })
// 		.withMessage("Description must be at least 5 characters")
// 		.escape(),
// 	body("question")
// 		.notEmpty()
// 		.withMessage("Question ID is required")
// 		.custom((id) => Types.ObjectId.isValid(id))
// 		.withMessage("Invalid question ID"),
// ];

// const getByAnswerIdValidation = [
// 	param("id")
// 		.trim()
// 		.notEmpty()
// 		.withMessage("Answer ID is required")
// 		.isMongoId()
// 		.withMessage("Invalid answer ID")
// 		.escape(),
// ];

// const getAllAnswerValidation = [
// 	query("question")
// 		.optional()
// 		.custom((id) => Types.ObjectId.isValid(id))
// 		.withMessage("Invalid question ID"),
// 	query("user")
// 		.optional()
// 		.custom((id) => Types.ObjectId.isValid(id))
// 		.withMessage("Invalid user ID"),
// 	query("includeDeleted").optional().toBoolean(),
// 	query("includeReported").optional().toBoolean(),
// ];

// const updateAnswerValidation = [
// 	param("id")
// 		.trim()
// 		.notEmpty()
// 		.withMessage("Answer ID is required")
// 		.isMongoId()
// 		.withMessage("Invalid answer ID")
// 		.escape(),
// 	body("description")
// 		.optional()
// 		.trim()
// 		.isLength({ min: 5 })
// 		.withMessage("Description must be at least 5 characters")
// 		.escape(),
// 	body("isDeleted")
// 		.optional()
// 		.isBoolean()
// 		.withMessage("isDeleted must be boolean"),
// ];

// // Validation for DELETE /users/:id (soft delete)
// const userDeleteValidation = [
// 	param("id").trim().isMongoId().withMessage("Invalid user ID"),
// ];

// // Validation for UPDATE /users/:id
// const userUpdateValidation = [
// 	param("id").trim().isMongoId().withMessage("Invalid user ID"),

// 	body("updateData")
// 		.exists()
// 		.withMessage("Update data is required")
// 		.isObject()
// 		.withMessage("Update data must be an object"),

// 	body("updateData.username")
// 		.optional()
// 		.trim()
// 		.isLength({ min: 3, max: 30 })
// 		.withMessage("Username must be between 3 and 30 characters")
// 		.escape(),

// 	body("updateData.email")
// 		.optional()
// 		.trim()
// 		.isEmail()
// 		.withMessage("Invalid email address")
// 		.normalizeEmail(),

// 	body("updateData.password")
// 		.optional()
// 		.isLength({ min: 6 })
// 		.withMessage("Password must be at least 6 characters"),

// 	body("updateData.isActive")
// 		.optional()
// 		.isBoolean()
// 		.withMessage("isActive must be a boolean"),

// 	body("updateData.isAdmin")
// 		.optional()
// 		.isBoolean()
// 		.withMessage("isAdmin must be a boolean"),
// ];

// const voteAnswerValidation = [
// 	param("id").isMongoId().withMessage("Invalid answer ID"),
// 	body("vote").isIn(["up", "down"]).withMessage("Vote must be 'up' or 'down'"),
// ];

// const acceptAnswerValidation = [
// 	param("id").isMongoId().withMessage("Invalid answer ID"),
// ];

// const voteQuestionValidation = [
// 	check("vote")
// 		.exists()
// 		.withMessage("Vote is required")
// 		.isIn(["up", "down"])
// 		.withMessage("Vote must be 'up' or 'down'"),
// ];

export {
  signupValidation,
  loginValidation,
  otpValidation,
  // createQuestionValidation,
  // updateQuestionValidation,
  // getAllValidation,
  // getByIdValidation,
  // createAnswerValidation,
  // getByAnswerIdValidation,
  // getAllAnswerValidation,
  // updateAnswerValidation,
  // userDeleteValidation,
  // userUpdateValidation,
  // voteAnswerValidation,
  // acceptAnswerValidation,
  // voteQuestionValidation
};
