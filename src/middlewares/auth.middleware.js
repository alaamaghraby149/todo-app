const User = require('../models/user.model')
const asyncHandler = require('express-async-handler')

const isAuth = asyncHandler(async(req, res, next) => {
    if (!req.session.userId) return res.redirect('/login')
    const user = await User.findById(req.session.userId)
    if(!user){
        return req.session.destroy(() => res.redirect('/login'))
    }
    req.user = user
    res.locals.currentUser = user
    return next()
})

const isGuest = (req, res, next) => {
    if(req.session.userId) return res.redirect('/')
    next()
}

module.exports = { isAuth, isGuest }