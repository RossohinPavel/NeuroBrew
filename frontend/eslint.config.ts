import stylistic from "@stylistic/eslint-plugin";
import { globalIgnores } from "eslint/config";
import withNuxt from "./.nuxt/eslint.config.mjs";


export default withNuxt(
  globalIgnores(["shared/api/endpoints/", "shared/api/models/", "app/components/shadcn/"]),
  {
    plugins: {
      "@stylistic": stylistic,
    },
    rules: {
      "@stylistic/comma-dangle": ["error", "always-multiline"],
      "@stylistic/indent": ["error", 2],
      "@stylistic/keyword-spacing": ["error", { before: true, after: true }],
      "@stylistic/max-len": ["error", { code: 100 }],
      "@stylistic/object-curly-spacing": ["error", "always"],
      "@stylistic/quotes": ["error", "double"],
      "@stylistic/semi": ["error", "always"],
      "@stylistic/space-before-blocks": ["error", "always"],
      "@stylistic/space-in-parens": ["error", "never"],
      curly: ["error", "multi-line"],
      "import/newline-after-import": [
        "error",
        { count: 2, exactCount: true, considerComments: true },
      ],
      "import/order": ["error", { alphabetize: { order: "asc" } }],
      "no-console": "error",
    },
  },
  {
    files: ["**/*.{ts,tsx,mts,cts,vue}"],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "after-used",
          argsIgnorePattern: "^_",
          enableAutofixRemoval: { imports: true },
          ignoreRestSiblings: true,
          vars: "all",
          varsIgnorePattern: "^_",
        },
      ],
    },
  },
);
