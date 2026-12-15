const express = require("express");
const { isAuth } = require("../middlewares/auth.middleware");

const todoController = require("../controllers/todo.controller");
const router = express.Router();

router.route("/todos")
    .get(isAuth, todoController.getTodos)

module.exports = router;