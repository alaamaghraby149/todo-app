const express = require('express')
const authController = require('../controllers/auth.controller')
const userValidator = require('../utils/validators/userValidator')
const router = express.Router()

router.route('/:token')
    .get(authController.showResetPasswordPage)
    .post(userValidator.resetPassword, authController.postResetPassword)

module.exports = router