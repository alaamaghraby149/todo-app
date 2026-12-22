const Todo = require("../models/todo.model");
const AppError = require("../utils/app-error");

class TodoService {
  async index(userId) {
    return await Todo.find({ author: userId });
  }

  async createTodo(userId, data) {
    return Todo.create({ ...data, author: userId });
  }

  async createSubtask(userId, todoId, title) {
    const todo = await Todo.updateOne(
      { author: userId, _id: todoId },
      { $push: { subtasks: { title } } },
    );
    if (!todo.matchedCount) throw AppError.notFound();
    return todo;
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

  async updateState(todoId, userId) {
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: todoId, author: userId },
      {
        $set: { status: "Finished" },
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

  async toggleCheckbox(todoId, userId, subtaskId) {
    const todo = await Todo.findOne({
      _id: todoId,
      author: userId,
      "subtasks._id": subtaskId,
    });
    if (!todo) throw AppError.notFound();
    const subtask = todo.subtasks.id(subtaskId);
    subtask.finished = !subtask.finished;
    await todo.save();
    return todo;
  }

  async deleteSubtask(todoId, userId, subtaskId) {
    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: todoId, author: userId },
      { $pull: { subtasks: { _id: subtaskId } } },
      { new: true },
    );

    if (!updatedTodo) throw AppError.notFound();
    return updatedTodo;
  }
}

module.exports = new TodoService();
