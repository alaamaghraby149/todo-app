const { LANGUAGE_COOKIE, DEFAULT_LANGUAGE } = require("../config/language");
const { isSupported } = require("../i18n/index");
const { backPath } = require("../utils/redirect");

const ONE_YEAR = 1000 * 60 * 60 * 24 * 365;

exports.postLanguage = (req, res) => {
  const language = isSupported(req.body.lang) ? req.body.lang : DEFAULT_LANGUAGE;

  res.cookie(LANGUAGE_COOKIE, language, { maxAge: ONE_YEAR, sameSite: "lax" });
  res.redirect(303, backPath(req));
};
