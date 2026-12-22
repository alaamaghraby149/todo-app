const todoService = require("../services/todo.service");
const TodoService = require("../services/todo.service");

// List Of Todos
const index = async (req, res, next) => {
  const user = req.user;
  const todos = await TodoService.index(user._id);

  res.render("todos/index", { todos });
};

// Create Page Of Todos
const create = (req, res) => {
  res.render("todos/create");
};

// Show Specific Todo
const show = async (req, res) => {
  const todo = await TodoService.getTodo(req.params.id, req.user._id);
  res.render("todos/show", { todo });
};

// Create todo
const store = async (req, res, next) => {
  const { title, description, dueDate, priority, group } = req.body;

  await TodoService.createTodo(req.user._id, {
    title,
    description,
    dueDate,
    priority,
    group,
  });

  return res.redirect("/todos");
};

// Show Edit Page Of Todo
const edit = async (req, res) => {
  const todo = await TodoService.getTodo(req.params.id, req.user._id);

  res.render("todos/edit", {
    todo,
    old: {
      ...todo.toObject(),
      dueDate: todo.dueDate ? todo.dueDate.toISOString().split("T")[0] : "",
    },
  });
};

// Update todo
const update = async (req, res) => {
  const { title, description, dueDate, priority, group } = req.body;

  await TodoService.updateTodo(req.params.id, req.user._id, {
    title,
    description,
    dueDate,
    priority,
    group,
  });
  return res.redirect("/todos");
};

// Delete Todo
const destroy = async (req, res) => {
  await TodoService.deleteTodo(req.params.id, req.user._id);
  res.redirect("/todos");
};

const updateState = async (req, res) => {
  await TodoService.updateState(req.params.id, req.user._id);
  return res.redirect(`/todos/${req.params.id}`);
};

const addSubtask = async (req, res) => {
  const { title } = req.body;
  const todoId = req.params.id;

  await TodoService.createSubtask(req.user._id, todoId, title);

  return res.redirect(`/todos/${todoId}`);
};

const deleteSubtask = async (req, res) => {
  await TodoService.deleteSubtask(
    req.params.id,
    req.user._id,
    req.params.subtaskId,
  );
  return res.redirect(`/todos/${req.params.id}`);
};

const toggleCheckbox = async (req, res) => {
  const todoId = req.params.id;
  const subTaskId = req.params.subtaskId;
  const userId = req.user._id;

  await TodoService.toggleCheckbox(todoId, userId, subTaskId);
  return res.redirect(`/todos/${todoId}`);
};

module.exports = {
  index,
  create,
  show,
  store,
  edit,
  update,
  destroy,
  addSubtask,
  toggleCheckbox,
  deleteSubtask,
  updateState,
};
