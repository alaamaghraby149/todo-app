"use strict";

const { isSupported } = require("../i18n/index");
const { parseCookies } = require("../utils/cookies");
const { DEFAULT_LANGUAGE, LANGUAGE_COOKIE } = require("../config/language");

function getLanguageFromCookie(req) {
  let cookie = parseCookies(req.headers.cookie);
  let hasSupportedLang =
    Object.hasOwn(cookie, LANGUAGE_COOKIE) &&
    isSupported(cookie[LANGUAGE_COOKIE]);
  if (!hasSupportedLang) {
    return undefined;
  }
  return cookie[LANGUAGE_COOKIE];
}

function getLanguageFromHeader(req) {
  // 'fr-FR,ar;q=0.9'
  const acceptedLanguage = req.headers["accept-language"] || "";

  if (!acceptedLanguage.trim()) {
    return null;
  }

  // ['fr', 'ar;q=0.9']
  let languages = acceptedLanguage.split(",");

  let result = languages.map((lang) => {
    // ['ar', 'q=0.9']
    const parts = lang.split(";");

    // ['ar']
    const language = parts[0].split("-")[0].toLowerCase();

    // ['ar;q=0.9']
    // ['ar', 'q=0.9']
    // ['q=0.9']
    // ['q' , '0.9']
    // ['0.9']
    const q = parts.length > 1 ? Number(parts[1].trim().split("=")[1]) : 1;

    return {
      language,
      q: Number.isFinite(q) && q >= 0 && q <= 1 ? q : 0,
    };
  });

  result = result.sort((a, b) => b.q - a.q);

  result = result.filter((lang) => lang.q > 0 && isSupported(lang.language));

  return result.length > 0 ? result[0].language : null;
}

function getLanguage(req) {
  return (
    getLanguageFromCookie(req) || getLanguageFromHeader(req) || DEFAULT_LANGUAGE
  );
}

module.exports = {
  getLanguage,
};
