// ─────────────────────────────────────────────────────────────────────────────
// ESLint flat config — Next.js 16 / React 19 / TypeScript
//
// Layering (order matters — later configs win):
//   1. eslint-config-next/core-web-vitals  → Next, React, React Hooks, jsx-a11y,
//      and import rules, with Core Web Vitals checks promoted to errors.
//   2. eslint-config-next/typescript       → typescript-eslint recommended rules.
//   3. Type-aware layer                    → high-signal rules that require type
//      information (promise handling, unused code, consistent type imports).
//   4. Import organization                 → deterministic import/export sorting.
//   5. eslint-config-prettier/flat         → MUST be last; disables every stylistic
//      rule that would fight Prettier.
//
// `next lint` was removed in Next.js 16; this config is consumed by the ESLint CLI.
// ─────────────────────────────────────────────────────────────────────────────

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import simpleImportSort from "eslint-plugin-simple-import-sort";

const eslintConfig = defineConfig([
  // Ignore build output and generated files everywhere.
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "next-env.d.mts",
    "node_modules/**",
  ]),

  // Next.js + React + a11y + import (Core Web Vitals as errors).
  ...nextVitals,

  // typescript-eslint recommended rules.
  ...nextTs,

  // ── Type-aware layer ───────────────────────────────────────────────────────
  // Scoped to application source so type information is only required where a
  // tsconfig actually applies. `projectService` auto-discovers the nearest
  // tsconfig and keeps lint-staged fast on single files.
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Promise handling — the whole point of pulling in type information.
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],
      "@typescript-eslint/await-thenable": "error",
      "@typescript-eslint/require-await": "error",

      // Type safety — keep `any` out, prefer precise types.
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unnecessary-type-assertion": "error",
      "@typescript-eslint/no-unnecessary-condition": "off", // too noisy with strict null checks

      // Dead / unused code — error, with an explicit underscore escape hatch.
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrors: "all",
          caughtErrorsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],

      // Consistent, tree-shakeable type-only imports.
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
      "@typescript-eslint/no-import-type-side-effects": "error",
    },
  },

  // ── Import organization ──────────────────────────────────────────────────
  // One strategy, fully auto-fixable. simple-import-sort owns ordering;
  // eslint-plugin-import (already provided by eslint-config-next) owns hygiene.
  {
    plugins: { "simple-import-sort": simpleImportSort },
    rules: {
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
      "import/first": "error",
      "import/newline-after-import": "error",
      "import/no-duplicates": ["error", { "prefer-inline": true }],
      // Defer ordering entirely to simple-import-sort to avoid conflicts.
      "import/order": "off",
    },
  },

  // Disable formatting-related rules that would conflict with Prettier. Last.
  prettier,
]);

export default eslintConfig;
