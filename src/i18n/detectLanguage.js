'use strict'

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

// function getLanguageFromHeader(req) {
//   let acceptedLanguage = req.headers["accept-language"] || "";
//   if (acceptedLanguage.length !== 0) {
//     let languages = acceptedLanguage.split(",");
//     let result = languages.map((lang) => {
//       let obj = {};
//       if (lang.length === 1) {
//         obj = {
//           language: lang[0],
//           q: 1,
//         };
//       } else if (lang.length > 1) {
//         // ['en', 'q=0.9']
//         obj = {
//           language: lang[0],
//           q: Number(lang[1].split("=")[1]),
//         };
//       }
//       return obj;
//     });
//     result = result.sort((a, b) => {
//       return b.q - a.q;
//     });
//     result = result.filter((lang) => lang.q !== 0);
//     return result[0].language;
//     // let result = languages.map((lang)=>{
//     //     lang = lang[0]+lang[1]
//     //     return lang
//     // })
//   }
// }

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
    const parts = lang.split(';')

    // ['ar']
    const language = parts[0].split('-')[0].toLowerCase()

    // ['ar;q=0.9']
    // ['ar', 'q=0.9']
    // ['q=0.9']
    // ['q' , '0.9']
    // ['0.9']
    const q = parts.length > 1
        ? Number(parts[1].trim().split('=')[1])
        : 1

    return {
      language,
      q: Number.isFinite(q) && q >= 0 && q <= 1 ? q : 0,
    };
  });

  result = result.sort((a, b) => b.q - a.q);

  result = result.filter(
  (lang) => lang.q > 0 && isSupported(lang.language)
);


  return result.length > 0 ? result[0].language : null;
}

function getLanguage(req){
    return(
        getLanguageFromCookie(req) ||
        getLanguageFromHeader(req)|| 
        DEFAULT_LANGUAGE
    )
}

console.log(getLanguageFromHeader({ headers: { 'accept-language': 'ar' } }))                       // ؟
console.log(getLanguageFromHeader({ headers: { 'accept-language': 'ar-EG;q=0.9' } }))              // ؟
console.log(getLanguageFromHeader({ headers: { 'accept-language': 'AR' } }))                       // ؟
console.log(getLanguageFromHeader({ headers: { 'accept-language': 'fr-FR,ar;q=0.9,en;q=0.8' } })) // ؟
console.log(getLanguageFromHeader({ headers: {} }))                                                // ؟

module.exports = {
    getLanguage
}