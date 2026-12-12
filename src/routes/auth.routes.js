const express = require("express");

const authController = require("../controllers/auth.controller");
const { isGuest, isAuth } = require("../middlewares/auth.middleware");
const userValidator = require("../utils/validators/userValidator");
const router = express.Router();

router
  .route("/register")
  .get(isGuest, authController.showRegisterPage)
  .post(
    isGuest,
    userValidator.postRegisterData,
    authController.postRegisterPage,
  );

router
  .route("/login")
  .get(isGuest, authController.showLoginPage)
  .post(isGuest, userValidator.postLoginData, authController.postLoginPage);

router
  .route("/forgotpassword")
  .get(isGuest, authController.showForgotPasswordPage)
  .post(
    isGuest,
    userValidator.passwordReset,
    authController.postRequestPasswordReset,
  );

router.route("/checkemail").get(isGuest, authController.showCheckEmailPage);

router
  .route("/resetpassword/:token")
  .get(authController.showResetPasswordPage)
  .post(userValidator.resetPassword, authController.postResetPassword);

router.post("/logout", authController.logout);

module.exports = router;
