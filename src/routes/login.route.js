const express = require('express')
const loginController = require('../controllers/auth.controller')
const userValidator = require('../utils/validators/userValidator')
const router = express.Router()

router.route('/')
    .get(loginController.showLoginPage)
    .post(userValidator.postLoginData, loginController.postLoginPage)

module.exports = router