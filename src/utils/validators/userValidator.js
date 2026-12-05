const { body } = require("express-validator");
const validatorMiddleware = require("../../middlewares/validation.middleware");

exports.postUserData = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("User name is required")
    .isLength({ min: 3 })
    .withMessage("Too short user name")
    .isLength({ max: 15 })
    .withMessage("Too long user name"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("E-mail is required")
    .isEmail()
    .withMessage("Enter valid email")
    .isLength({ max: 254 })
    .withMessage("Too long email"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Too short password"),

  body("confirmPassword")
    .notEmpty()
    .withMessage("Confirm password is required")
    .custom((value, { req }) => {
      if (value === req.body.password) {
        return true;
      } else {
        throw new Error("Passwords do not match");
      }
    }),
  validatorMiddleware,
];
