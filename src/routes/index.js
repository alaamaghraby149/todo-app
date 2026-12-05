const express = require("express");
const registerRoute = require("./auth.route");

const router = express.Router();

router.use("/register", registerRoute);

module.exports = router;
