const asyncHandler = require("express-async-handler");
const User = require("../models/user.model");
const { validationResult } = require("express-validator");
const AppError = require("../utils/appError");

exports.showRegisterPage = (req, res) => {
  res.render("auth/register");
};

exports.postRegisterPage = asyncHandler(async (req, res) => {
  const username = req.body.username;
  const email = req.body.email;
  const password = req.body.password;

  await User.create({
    username: username,
    email: email,
    password: password,
  });

  res.redirect('/login')
});
