const express = require("express");
const registerRoute = require("./register.route");

const router = express.Router();

router.use("/register", registerRoute);

module.exports = router;
