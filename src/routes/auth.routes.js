const express = require("express");

const authController = require("../controllers/auth.controller");

const userValidator = require("../utils/validators/userValidator");

const router = express.Router();

router
  .route("/register")
  .get(authController.showRegisterPage)
  .post(userValidator.postRegisterData, authController.postRegisterPage);

router
  .route("/login")
  .get(authController.showLoginPage)
  .post(userValidator.postLoginData, authController.postLoginPage);

router
  .route("/forgotpassword")
  .get(authController.showForgotPasswordPage)
  .post(userValidator.passwordReset, authController.postRequestPasswordReset);

router.route("/checkemail").get(authController.showCheckEmailPage);

router
  .route("/resetpassword/:token")
  .get(authController.showResetPasswordPage)
  .post(userValidator.resetPassword, authController.postResetPassword);

module.exports = router;
