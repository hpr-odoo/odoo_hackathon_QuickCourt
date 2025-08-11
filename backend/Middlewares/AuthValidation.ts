import { body } from "express-validator";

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
  body("avatar")
    .optional({ checkFalsy: true })
    .matches(/^data:image\/(png|jpeg|jpg|gif);base64,[A-Za-z0-9+/]+={0,2}$/)
    .withMessage("Avatar must be a valid Base64-encoded image"),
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

export { signupValidation, loginValidation, otpValidation };
