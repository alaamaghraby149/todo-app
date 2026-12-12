const express = require("express");

const languageController = require("../controllers/language.controller");
const router = express.Router();

router.route("/language")
    .post(languageController.postLanguage)

module.exports = router;