const {getLanguage} = require('../i18n/detectLanguage')

module.exports = (req, res, next) => {
    // detect language of req
    const languageOfRequest = getLanguage(req)
    req.lang = languageOfRequest
    res.locals.lang = req.lang
    next()
}