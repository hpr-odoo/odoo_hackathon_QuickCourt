import { body, param } from "express-validator";

// Password strength regex: min 8 - 20 chars, at least one uppercase, one lowercase, one digit, one special char
const passwordPattern =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};:'"\\|,.<>/?]).{8,20}$/;

// Validation for user update
const userUpdateValidation = [
  param("id").isMongoId().withMessage("Invalid user ID format"),
  body("fullName")
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage("Full name must be at least 3 characters")
    .escape(),
  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),
  body("oldPassword")
    .optional()
    .isString()
    .withMessage("Old password must be a string"),
  body("newPassword")
    .optional()
    .matches(passwordPattern)
    .withMessage(
      "New password must be 8-20 chars, include uppercase, lowercase, number, and special character"
    ),
  body("profilePic")
    .optional()
    .isString()
    .isLength({ max: 2000000 }) // Max 2MB base64 string
    .withMessage("Profile picture must be a valid string and under 2MB"),
];

// Validation for user deletion
const userDeleteValidation = [
  param("id").isMongoId().withMessage("Invalid user ID format"),
];

// Validation for getting user profile
const userProfileValidation = [
  param("id").isMongoId().withMessage("Invalid user ID format"),
];

export { userUpdateValidation, userDeleteValidation, userProfileValidation };
