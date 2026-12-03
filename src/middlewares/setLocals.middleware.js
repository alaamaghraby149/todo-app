module.exports = (req, res, next) => {
    res.locals.currentUser = req.session.user || null
    res.locals.success = req.flash('success')
    res.locals.error = req.flash('error')
    next()
}