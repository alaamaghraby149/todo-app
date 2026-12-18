const Todo = require("../models/todo.model");
const AppError = require("../utils/app-error");

class TodoService {
  async index(userId) {
    return await Todo.find({ author: userId });
  }

  async createTodo(userId, data) {
    return Todo.create({ ...data, author: userId });
  }

  async getTodo(todoId, userId) {
    const todo = await Todo.findOne({ _id: todoId, author: userId });
    if (!todo) throw AppError.notFound();
    return todo;
  }

  async updateTodo(todoId, userId, data) {
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: todoId, author: userId },
      {
        $set: data,
      },
      { returnDocument: true, runValidators: true },
    );
    if (!updatedTodo) throw AppError.notFound();
    return updatedTodo;
  }

  async deleteTodo(todoId, userId) {
    const { deletedCount } = await Todo.deleteOne({
      _id: todoId,
      author: userId,
    });
    if (deletedCount === 0) throw AppError.notFound();
  }
}

module.exports = new TodoService();
