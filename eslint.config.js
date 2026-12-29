import eslintConfigPrettier from "eslint-config-prettier";
import eslintPluginPrettier from "eslint-plugin-prettier/recommended";
import globals from "globals";

export default [
  // Ignore patterns (replaces ignorePatterns + eslintIgnore in old config)
  {
    ignores: [
      "node_modules/",
      "dist/",
      "worker/",
      "pkg/",
      "test/data/cache/",
      "src/core/cfg.js",
      // Ignore all non-JS files
      "**/*.ts",
      "**/*.json",
      "**/*.md",
      "**/*.txt",
      "**/*.yml",
      "**/*.yaml",
      "**/*.toml",
      "**/*.html",
      "**/*.css",
      "**/*.sh",
    ],
  },

  // Prettier integration
  eslintConfigPrettier,
  eslintPluginPrettier,

  // Project config
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.es2021,
        ...globals.node,
        ...globals.worker,
        // Project globals set on globalThis at runtime
        envManager: "readonly",
        // Runtime-specific globals
        Bun: "readonly",
        Deno: "readonly",
        Dictionary: "readonly",
        fastlyEnv: "readonly",
        fetchFile: "readonly",
        fileFetch: "readonly",
      },
    },
    rules: {
      // Rules of eslint-config-google that were in effect here
      "eqeqeq": ["error", "smart"],
      "guard-for-in": "error",
      "no-caller": "error",
      "no-extend-native": "error",
      "no-extra-bind": "error",
      "no-invalid-this": "error",
      "no-multi-spaces": "error",
      "no-multi-str": "error",
      "no-new-wrappers": "error",
      "no-throw-literal": "error",
      "no-with": "error",
      "prefer-promise-reject-errors": "error",
      "no-var": "error",
      "prefer-const": ["error", { destructuring: "all" }],
      "prefer-rest-params": "error",
      "prefer-spread": "error",
      "one-var": ["error", { var: "never", let: "never", const: "never" }],
      "curly": ["error", "multi-line"],
      "camelcase": ["error", { properties: "never" }],
      "spaced-comment": ["error", "always"],
      "constructor-super": "error",
      "no-this-before-super": "error",
      "no-irregular-whitespace": "error",
      "no-unexpected-multiline": "error",
      "no-const-assign": "error",

      // Rules disabled to avoid conflicts with prettier
      "indent": 0,
      "object-curly-spacing": 0,
      "operator-linebreak": 0,
      "space-before-function-paren": 0,

      // Project overrides
      "comma-dangle": 0,
      "require-jsdoc": 0,
      "valid-jsdoc": 0,
      "quotes": ["error", "double", { allowTemplateLiterals: true }],
      "no-unused-vars": ["warn", { caughtErrors: "none" }],
      "new-cap": ["error", { properties: false }],
      "max-len": [
        "error",
        {
          code: 120,
          ignoreComments: true,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
        },
      ],
      "generator-star-spacing": [
        "error",
        {
          before: false,
          after: true,
          anonymous: "neither",
          method: { before: false, after: false },
        },
      ],

      // Prettier enforcement
      "prettier/prettier": "error",
    },
  },
];
