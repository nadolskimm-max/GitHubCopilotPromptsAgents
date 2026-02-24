/* Minimal flat ESLint config derived from the original .eslintrc.json.
   This avoids using `extends` and keeps a small, self-contained rule set.
*/
module.exports = [
  { ignores: ["dist/", "node_modules/", "*.js"] },
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: require("@typescript-eslint/parser"),
      parserOptions: { ecmaVersion: 2022, sourceType: "module" },
    },
    plugins: { "@typescript-eslint": require("@typescript-eslint/eslint-plugin") },
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "no-console": "off",
    },
  },
];
