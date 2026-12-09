const express = require("express");
const registerRoute = require("./register.route");
const loginRoute = require("./login.route");

const router = express.Router();

router.use("/register", registerRoute);

router.use("/login", loginRoute);

module.exports = router;
