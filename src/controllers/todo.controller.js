const asyncHandler = require("express-async-handler");
const Todo = require('../models/todo.model')

exports.getTodos = asyncHandler(async(req, res, next)=>{
    const user = req.user

    const todos = await Todo.find({author: user._id})

    res.render('todos/index', { todos })
})