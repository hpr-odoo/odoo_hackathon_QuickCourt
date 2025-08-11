const { body } = require("express-validator");

const validateEmailAndValue = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),
  body("value")
    .notEmpty()
    .withMessage("Value is required")
    .isIn([0, 1])
    .withMessage("Value must be 0 or 1"),
];

const validateValue = [
  body("value")
    .notEmpty()
    .withMessage("Value is required")
    .isIn([0, 1, 2])
    .withMessage("Value must be 0 or 1 or 2"),
];

export { validateEmailAndValue, validateValue };
