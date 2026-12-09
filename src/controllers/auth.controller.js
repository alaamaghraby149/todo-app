const asyncHandler = require("express-async-handler");
const AuthService = require('../services/auth.service')

exports.showRegisterPage = (req, res) => {
  res.render("auth/register");
};

exports.postRegisterPage = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  try {
    await AuthService.registerUser(email, password, name)
    return res.redirect('/login')
  } catch (error) {
    if (error.code === 'EMAIL_EXISTS') {
      req.flash('errors', {
        email: { msg: req.t('auth.errors.emailExists') },
      })
      req.flash('old', { name, email })
      return res.redirect('/register')
    }
    throw error
  }
})

