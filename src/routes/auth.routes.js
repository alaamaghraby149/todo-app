const express = require("express");

const authController = require("../controllers/auth.controller");
const guestOnly = require("../middlewares/guest-only.middleware");
const userValidator = require("../utils/validators/userValidator");
const router = express.Router();

router
  .route("/register")
  .get(guestOnly, authController.showRegisterPage)
  .post(guestOnly, userValidator.postRegisterData, authController.postRegisterPage);

router
  .route("/login")
  .get(guestOnly, authController.showLoginPage)
  .post(guestOnly, userValidator.postLoginData, authController.postLoginPage);

router
  .route("/forgotpassword")
  .get(guestOnly, authController.showForgotPasswordPage)
  .post(guestOnly, userValidator.passwordReset, authController.postRequestPasswordReset);

router.get("/checkemail", guestOnly, authController.showCheckEmailPage);

router
  .route("/resetpassword/:token")
  .get(authController.showResetPasswordPage)
  .post(userValidator.resetPassword, authController.postResetPassword);

router.post("/logout", authController.logout);

module.exports = router;
