const express = require("express");
const requireAuth = require("../middlewares/require-auth.middleware");
const {
  postTodoData,
  postSubtasksData,
} = require("../utils/validators/todoValidator");
const todoController = require("../controllers/todo.controller");
const router = express.Router();

router.use(requireAuth);

router
  .route("/")
  .get(todoController.index)
  .post(postTodoData, todoController.store);

router.route("/create").get(todoController.create);

router
  .route("/:id")
  .get(todoController.show)
  .put(postTodoData, todoController.update)
  .delete(todoController.destroy);

router
  .route("/:id/subtasks")
  .post(postSubtasksData, todoController.addSubtask)
  .put(todoController.updateState);

router
  .route("/:id/subtasks/:subtaskId/")
  .put(todoController.toggleCheckbox)
  .delete(todoController.deleteSubtask);

router.route("/:id/edit").get(todoController.edit);

module.exports = router;
