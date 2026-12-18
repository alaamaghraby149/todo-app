const express = require("express");

const authRoutes = require("./auth.routes");
const languageRoutes = require("./language.routes");

const router = express.Router();

router.get("/", (req, res) => res.redirect(req.user ? "/todos" : "/login"));

router.use("/", authRoutes);
router.use("/", languageRoutes);

module.exports = router;
