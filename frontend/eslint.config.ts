import eslint from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { importX } from "eslint-plugin-import-x";
import tseslint from "typescript-eslint";


const eslintConfig = defineConfig([
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "src/shared/shadcn/**",
    "src/shared/api/**",
  ]),
  eslint.configs.recommended,
  ...nextVitals,
  ...nextTs,
  {
    name: "neurobrew/frontend",
    files: ["**/*.{ts,tsx}"],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      "@stylistic": stylistic,
      "import-x": importX,
    },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "after-used",
          argsIgnorePattern: "^_",
          enableAutofixRemoval: { imports: true },
          vars: "all",
          varsIgnorePattern: "^_",
        },
      ],

      "import-x/export": "error",
      "import-x/newline-after-import": [
        "error",
        {
          considerComments: true,
          count: 2,
          exactCount: true,
        },
      ],
      "import-x/order": [
        "error",
        {
          alphabetize: {
            caseInsensitive: true,
            order: "asc",
          },
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
            "object",
            "type",
          ],
          "newlines-between": "never",
          pathGroups: [
            {
              group: "internal",
              pattern: "@/**",
              position: "before",
            },
          ],
          pathGroupsExcludedImportTypes: ["builtin"],
        },
      ],

      "@stylistic/comma-dangle": ["error", "always-multiline"],
      "@stylistic/indent": ["error", 2],
      "@stylistic/keyword-spacing": [
        "error",
        {
          after: true,
          before: true,
        },
      ],
      "@stylistic/list-style": [
        "error",
        {
          overrides: {
            "{}": { singleLine: { spacing: "always" } },
            "[]": "off",
            "()": "off",
            "<>": "off",
          },
        },
      ],
      "@stylistic/max-len": ["error", { code: 100 }],
      "@stylistic/quotes": ["error", "double"],
      "@stylistic/semi": ["error", "always"],
      "@stylistic/space-before-blocks": ["error", "always"],
      "@stylistic/space-in-parens": ["error", "never"],

      curly: ["error", "multi-line"],
      "no-console": "error",
      "no-irregular-whitespace": [
        "error",
        {
          skipStrings: false,
          skipTemplates: false,
        },
      ],
    },
  },
]);

export default eslintConfig;
