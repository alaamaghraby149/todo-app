const express = require("express");
const { isAuth } = require("../middlewares/auth.middleware");
const { postTodoData } = require("../utils/validators/todoValidator");
const todoController = require("../controllers/todo.controller");
const router = express.Router();

router.use(isAuth);

router
  .route("/")
  .get(todoController.index)
  .post(postTodoData, todoController.store);

router.route("/create").get(todoController.create);

router
  .route("/:id")
  .get(todoController.show)
  .put(todoController.update)
  .delete(todoController.destroy);

router.route("/:id/edit").get(todoController.edit);

module.exports = router;
