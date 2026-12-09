const express = require('express')
const registerController = require('../controllers/auth.controller')
const userValidator = require('../utils/validators/userValidator')
const router = express.Router()

router.route('/')
    .get(registerController.showRegisterPage)
    .post(userValidator.postRegisterData, registerController.postRegisterPage)

module.exports = router