const express = require("express");
const { isAuth } = require("../middlewares/auth.middleware");
const { postTodoData } = require("../utils/validators/todoValidator");
const todoController = require("../controllers/todo.controller");
const router = express.Router();

router.route("/todos")
    .get(isAuth, todoController.getTodos)

router.route("/todos/new")
    .get(isAuth, todoController.getNewTodo)
    .post(isAuth, postTodoData, todoController.postNewTodo);

module.exports = router;

