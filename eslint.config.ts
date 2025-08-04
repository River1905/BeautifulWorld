import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "@typescript-eslint/eslint-plugin";
import pluginVue from "eslint-plugin-vue";
import prettier from "eslint-plugin-prettier";
import tsParser from "@typescript-eslint/parser";
import vueParser from "vue-eslint-parser";

export default [
  {
    files: ["**/*.{js,mjs,cjs,ts,vue,jsx,tsx}"],
    // 此处配置忽略文件
    ignores: ["node_modules/**", "dist/**"], // 忽略根目录下的 node_modules 和 dist 目录
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        jest: "readonly", // 将 jest 配置为只读
      },
      ecmaVersion: "latest", // 使用最新的 ECMAScript 版本
      sourceType: "module", // 模块化
      parser: vueParser, // 使用 Vue 解析器
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        parser: tsParser, // TypeScript 解析器
        jsxPragma: "React",
        ecmaFeatures: {
          jsx: true, // 支持 JSX
        },
      },
    },
    plugins: {
      vue: pluginVue,
      "@typescript-eslint": tseslint,
      prettier: prettier,
    },
    rules: {
      ...pluginJs.configs.recommended.rules, // 启用 ESLint 推荐规则
      ...tseslint.configs.recommended.rules, // 启用 TypeScript 推荐规则
      // ...pluginVue.configs["vue2-essential"].rules, // 启用 Vue3 基本规则
      "prettier/prettier": "error", // 启用 Prettier 规则
      "no-var": "error", // 要求使用 let 或 const 而不是 var
      "no-multiple-empty-lines": ["warn", { max: 1 }], // 不允许多个空行
      "no-console": process.env.NODE_ENV === "production" ? "error" : "off",
      "no-debugger": process.env.NODE_ENV === "production" ? "error" : "off",
      "no-unexpected-multiline": "error", // 禁止空余的多行
      "no-useless-escape": "off", // 禁止不必要的转义字符

      "@typescript-eslint/no-unused-vars": "error", // 禁止定义未使用的变量
      "@typescript-eslint/prefer-ts-expect-error": "error", // 禁止使用 @ts-ignore
      // "@typescript-eslint/no-explicit-any": "off", // 禁止使用 any 类型
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/no-namespace": "off", // 禁止使用自定义 TypeScript 模块和命名空间。
      "@typescript-eslint/semi": "off",

      "vue/multi-word-component-names": "off", // 关闭多词组件名称规则
      // "vue/script-setup-uses-vars": "error", // 防止<script setup>使用的变量<template>被标记为未使用
      "vue/no-mutating-props": "off", // 允许变异 props
      "vue/attribute-hyphenation": "off", // 关闭属性连字符化命名规则
    },
  },
];
