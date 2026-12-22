const { body } = require("express-validator");
const validateRequest = require("../../middlewares/validate.middleware");

exports.postTodoData = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("todos.errors.titleRequired")
    .isLength({ min: 3 })
    .withMessage("todos.errors.titleShort")
    .isLength({ max: 300 })
    .withMessage("todos.errors.titleLong"),

    body("description")
    .trim()
    .optional({ values: 'falsy' }),

  body("dueDate")
    .notEmpty()
    .withMessage("todos.errors.dueDateRequired")
    .bail()
    .isISO8601()
    .custom(value => {
      const date = new Date(value)
      const currentDate = new Date().setHours(0,0,0)
      if(date< currentDate){
        throw new Error("todos.errors.dueDateInvalid")
      }
      return true
    })
    .withMessage("todos.errors.dueDateInvalid"),

  body("priority")
    .notEmpty()
    .withMessage("todos.errors.priorityRequired")
    .bail()
    .isIn(["high", "medium", "low"])
    .withMessage("todos.errors.priorityInvalid"),

  body("group")
    .notEmpty()
    .withMessage("todos.errors.groupRequired"),

  validateRequest,
];

exports.postSubtasksData= [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("todos.errors.titleRequired")
    .isLength({ min: 3 })
    .withMessage("todos.errors.titleShort")
    .isLength({ max: 300 })
    .withMessage("todos.errors.titleLong"),

  validateRequest,
];

