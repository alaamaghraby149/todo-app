const Todo = require("../models/todo.model");

class TodoService {
  async index(userId){
    const todos = await Todo.find({author: userId})
    return todos
  }

  async createTodo({title, description, dueDate, priority, group, author}){
    await Todo.create({title, description, dueDate, priority, group, author})
  }

  async getTodo(todoId, userId){
  const todo = await Todo.findOne({
    _id: todoId,
    author: userId
  })
  return todo
}

async updateTodo(todoId, userId, {title, description, dueDate, priority, group}){
  const updatedTodo = await Todo.findOneAndUpdate({_id: todoId, author: userId}, {
    $set: {title, description, dueDate, priority, group}
  })
  return updatedTodo
}
}

module.exports = new TodoService();
