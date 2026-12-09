const express = require('express')
const authController = require('../controllers/auth.controller')
const userValidator = require('../utils/validators/userValidator')
const router = express.Router()

router.route('/')
    .get(authController.showForgotPasswordPage)
    .post(userValidator.passwordReset, authController.postRequestPasswordReset)

module.exports = router