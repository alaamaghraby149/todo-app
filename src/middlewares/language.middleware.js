const { getLanguage } = require("../i18n/detectLanguage");
const { translate, getDirection } = require("../i18n/index");

module.exports = (req, res, next) => {
  // detect language of req
  const languageOfRequest = getLanguage(req);
  req.lang = languageOfRequest;
  res.locals.lang = languageOfRequest;
  res.locals.dir = getDirection(languageOfRequest);
  req.t = (key, params) => translate(languageOfRequest, key, params);
  res.locals.t = req.t;
  next();
};
