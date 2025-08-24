// eslint.config.js
import { defineConfig } from "eslint/config";
import globals from "globals";
import js from "@eslint/js";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs}"],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
            sourceType: "module",
        },
        plugins: {
            js,
        },
        rules: {
            // здесь можно добавить свои правила
        },
        extends: [js.configs.recommended],
    },
]);
