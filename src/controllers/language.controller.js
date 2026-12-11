const { LANGUAGE_COOKIE, DEFAULT_LANGUAGE } = require('../config/language') 
const { isSupported } = require("../i18n/index");

exports.postLanguage = (req, res, next) => {
    console.log('clicked')
    let language = req.body.lang
    if(!isSupported(language)){
        language = DEFAULT_LANGUAGE
    }
    res.cookie(LANGUAGE_COOKIE, language)
    res.writeHead(303, { Location : req.headers.referer });
    res.end();
}