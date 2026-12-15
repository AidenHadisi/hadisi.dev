import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import ts from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/**", ".astro/**"]),
  js.configs.recommended,
  ts.configs.recommended,
  astro.configs.recommended,
);
