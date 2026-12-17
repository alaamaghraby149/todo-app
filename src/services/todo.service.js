const Todo = require("../models/todo.model");

class TodoService {
  async index(userId){
    const todos = await Todo.find({author: userId})
    return todos
  }

  async createTodo({title, description, dueDate, priority, group, author}){
    await Todo.create({title, description, dueDate, priority, group, author})
  }
}

module.exports = new TodoService();
