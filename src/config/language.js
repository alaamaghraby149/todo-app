"use strict";

const fs = require("fs");
const path = require("path");

const LOCALES_DIR = path.join(__dirname, "..", "locales");

const DEFAULT_LANGUAGE = 'en'
const LANGUAGE_COOKIE  = 'lang'
const RTL_LANGUAGES = ['ar']
// ['ar.json', 'en.json'] → ['ar', 'en']
const SUPPORTED_LANGUAGES = fs
  .readdirSync(LOCALES_DIR)
  .filter((file) => file.endsWith(".json"))
  .map((file) => path.basename(file, ".json"));

module.exports = {
  LOCALES_DIR,
  SUPPORTED_LANGUAGES,
  DEFAULT_LANGUAGE,
  LANGUAGE_COOKIE,
  RTL_LANGUAGES
};
