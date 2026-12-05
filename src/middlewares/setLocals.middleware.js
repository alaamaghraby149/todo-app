module.exports = (req, res, next) => {
    res.locals.currentUser = req.session.user || null
    res.locals.success = req.flash('success')
    res.locals.errors = req.flash('errors')
    next()
}