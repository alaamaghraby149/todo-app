const express = require('express')
const authController = require('../controllers/auth.controller')
const router = express.Router()

router.route('/')
    .get(authController.showCheckEmailPage)


module.exports = router