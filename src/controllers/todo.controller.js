const asyncHandler = require("express-async-handler");
const TodoService = require("../services/todo.service");

// List Of Todos
const index = asyncHandler(async (req, res, next) => {
  const user = req.user;
  const todos = await TodoService.index(user._id);

  res.render("todos/index", { todos });
});

// Create Page Of Todos
const create = (req, res) => {
  res.render("todos/create");
};

// Show Specific Todo
const show = (req, res) => {
  res.render("todos/show");
};

// Create todo
const store = asyncHandler(async (req, res, next) => {
  const { title, description, dueDate, priority, group } = req.body;

  await TodoService.createTodo({
    title,
    description,
    dueDate,
    priority,
    group,
    author: req.user._id,
  });

  return res.redirect("/todos");
});

// Show Edit Page Of Todo
const edit = asyncHandler(async (req, res) => {
  const todoId = req.params.id;
  const userId = req.user._id
  const todo = await TodoService.getTodo(todoId, userId);
  if(!todo){
    return false
  }
  res.render("todos/edit", { todo, old: {
      ...todo.toObject(),
      dueDate: todo.dueDate ? todo.dueDate.toISOString().split('T')[0] : ''
    }, });
});

// Update todo
const update = asyncHandler(async(req, res) => {
  const todoId = req.params.id
  const userId = req.user._id
  const { title, description, dueDate, priority, group} = req.body;

  await TodoService.updateTodo(todoId, userId, { title, description, dueDate, priority, group })
  return res.redirect("/todos");
});

// Delete Todo
const destroy = (req, res) => {};

module.exports = {
  index,
  create,
  show,
  store,
  edit,
  update,
  destroy,
};
