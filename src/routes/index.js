const express = require("express");
const registerRoute = require("./register.route");
const loginRoute = require("./login.route");
const forgotPasswordRoute = require("./forgotPassword.route");
const resetPasswordRoute = require("./resetPassword.route");
const checkEmailRoute = require("./checkEmail.route");

const router = express.Router();

router.use("/register", registerRoute);

router.use("/login", loginRoute);

router.use("/forgotpassword", forgotPasswordRoute);

router.use("/resetpassword", resetPasswordRoute);

router.use("/checkemail", checkEmailRoute);


module.exports = router;
