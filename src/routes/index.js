const express = require("express");

const authRoutes = require("./auth.routes");
const languageRoutes = require("./language.routes");
const todoRoutes = require("./todo.routes");

const router = express.Router();

router.get("/", (req, res) => res.redirect(req.user ? "/todos" : "/login"));

router.use("/", authRoutes);
router.use("/", languageRoutes);
router.use("/todos", todoRoutes);

module.exports = router;
