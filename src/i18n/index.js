"use strict";

const fs = require("fs");
const path = require("path");
const {
  LOCALES_DIR,
  SUPPORTED_LANGUAGES,
  DEFAULT_LANGUAGE,
  RTL_LANGUAGES
} = require("../config/language");
const { escapeHtml } = require("../utils/escapeHtml");

const translations = {};
//{ lang: content of en.json file after parsing it as an object }

// en
for (const lang of SUPPORTED_LANGUAGES) {
  const filePath = path.join(LOCALES_DIR, `${lang}.json`); // ../locals/en.json
  translations[lang] = JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function getByPath(obj, key) {
  let result = obj;
  // result = { nav: { home: 'الرئيسية' } }
  for (const part of key.split(".")) {
    if (
      result === null ||
      typeof result !== "object" ||
      !Object.hasOwn(result, part)
    ) {
      return undefined;
    }
    result = result[part];
  }
  return result;
}

function isSupported(lang) {
  return SUPPORTED_LANGUAGES.includes(lang);
}

function getDirection(lang){
  if (RTL_LANGUAGES.includes(lang)) return 'rtl'
  return 'ltr'
}

function interpolate(text, params) {
  const result = text.replace(/\{(\w+)\}/g, (match, placeholder) => {
    if (Object.hasOwn(params, placeholder)) {
      return escapeHtml(params[placeholder]);
    }
    return "";
  });
  return result;
}
function translate(lang, key, params = {}) {
  if (typeof key !== "string") {
    throw new TypeError("Translation key must be a string");
  }

  const language = isSupported(lang) ? lang : DEFAULT_LANGUAGE;
  const text =
    getByPath(translations[language], key) ??
    getByPath(translations[DEFAULT_LANGUAGE], key);

  if (typeof text !== "string") return key;
  return interpolate(text, params);
}

module.exports = {
  translate,
  isSupported,
  getDirection
};
