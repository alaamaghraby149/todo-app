const asyncHandler = require("express-async-handler");
const Todo = require('../models/todo.model')

exports.getTodos = asyncHandler(async(req, res, next)=>{
    const user = req.user

    const todos = await Todo.find({author: user._id})

    res.render('todos/index', { todos })
})

exports.getNewTodo = (req, res)=>{
    
    res.render('todos/new')
}

exports.postNewTodo = asyncHandler(async(req, res, next)=> {
    try{
        const {title, description, dueDate, priority, group} = req.body
    
        await Todo.create({title, description, dueDate, priority, group, author: req.user._id})
    
        return res.redirect("/todos")
    }catch(err){
        
    }
})