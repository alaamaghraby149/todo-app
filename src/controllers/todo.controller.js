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
const show = (req, res) => {
  res.render("todos/show");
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

module.exports = {
  index,
  create,
  show,
  store,
  edit,
  update,
  destroy,
};
