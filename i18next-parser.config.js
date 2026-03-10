export default {
  locales: ["en", "ru", "uz"],
  output: "src/locales/$LOCALE/translation.json",

  createOldCatalogs: false,
  keepRemoved: false,
  sort: true,

  // MUHIM: Bu yerda keySeparator nuqta bo'lishi kerak,
  // chunki JSON faylingizda ierarxiya (nested) bor
  keySeparator: false,
  namespaceSeparator: false,
  defaultNamespace: "translation",

  defaultValue: (locale, namespace, key, value) => {
    if (locale === "uz") {
      // Agar kalit nuqtali bo'lsa (masalan, "auth.login"),
      // faqat oxirgi qismini ("login") olishni xohlasangiz:
      // return key.split('.').pop();

      // Agar to'liq kalitning o'zi kerak bo'lsa:
      return key;
    }
    // Boshqa tillar uchun bo'sh qoldiramiz
    return "";
  },

  lexers: {
    jsx: ["JsxLexer"],
    js: ["JavascriptLexer"],
    ts: ["TypescriptLexer"], // TS fayllar uchun ham qo'shib qo'ying
    tsx: ["JsxLexer"], // TSX uchun ham
  },
};
