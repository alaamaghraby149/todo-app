const { body } = require("express-validator");
const validateRequest = require("../../middlewares/validate.middleware");

exports.postRegisterData = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("auth.errors.usernameRequired")
    .isLength({ min: 3 })
    .withMessage("auth.errors.usernameShort")
    .isLength({ max: 15 })
    .withMessage("auth.errors.usernameLong"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("auth.errors.emailRequired")
    .isEmail()
    .withMessage("auth.errors.emailInvalid")
    .isLength({ max: 254 })
    .withMessage("auth.errors.emailLong"),

  body("password")
    .notEmpty()
    .withMessage("auth.errors.passwordRequired")
    .isLength({ min: 8 })
    .withMessage("auth.errors.passwordShort"),

  body("confirmPassword")
    .notEmpty()
    .withMessage("auth.errors.confirmRequired")
    .custom((value, { req }) => {
      if (value === req.body.password) {
        return true;
      } else {
        throw new Error("auth.errors.passwordMismatch");
      }
    }),
  validateRequest,
];

exports.postLoginData = [

  body("email")
    .trim()
    .notEmpty()
    .withMessage("auth.errors.emailRequired")
    .isEmail()
    .withMessage("auth.errors.emailInvalid"),

  body("password")
    .notEmpty()
    .withMessage("auth.errors.passwordRequired"),

  validateRequest,
];

exports.passwordReset = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("auth.errors.emailRequired")
    .isEmail()
    .withMessage("auth.errors.emailInvalid"),

    validateRequest,
]

exports.resetPassword = [
  body("password")
    .notEmpty()
    .withMessage("auth.errors.passwordRequired")
    .isLength({ min: 8 })
    .withMessage("auth.errors.passwordShort"),

  body("confirmPassword")
    .notEmpty()
    .withMessage("auth.errors.confirmRequired")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("auth.errors.passwordMismatch");
      }
      return true;
    }),

  validateRequest,
];
