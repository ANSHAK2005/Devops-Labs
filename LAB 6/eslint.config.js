
const js = require("@eslint/js");

module.exports = [
  js.configs.recommended,
  {
    languageOptions: {
      globals: {
        module: "readonly",
        require: "readonly"
      }
    }
  }
];
