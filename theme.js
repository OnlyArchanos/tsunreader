"use client";

import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const customConfig = defineConfig({
  globalCss: {
    "html, body": {
      bg: "#0a0a0f",
      color: "#e8e6e3",
      fontFamily: "'Inter', sans-serif",
      scrollBehavior: "smooth",
    },
    "::-webkit-scrollbar": {
      width: "6px",
    },
    "::-webkit-scrollbar-track": {
      bg: "#0a0a0f",
    },
    "::-webkit-scrollbar-thumb": {
      bg: "#2a2a3e",
      borderRadius: "3px",
    },
    "::-webkit-scrollbar-thumb:hover": {
      bg: "#e8457e",
    },
    "::selection": {
      bg: "rgba(232, 69, 126, 0.3)",
      color: "#fff",
    },
  },
  theme: {
    tokens: {
      colors: {
        tsun: {
          50: { value: "#ffeef4" },
          100: { value: "#ffd6e4" },
          200: { value: "#ffadc9" },
          300: { value: "#ff7baa" },
          400: { value: "#e8457e" },
          500: { value: "#d63366" },
          600: { value: "#b31d50" },
          700: { value: "#8f1540" },
          800: { value: "#6b0f30" },
          900: { value: "#470a20" },
        },
        dark: {
          50: { value: "#e8e8ef" },
          100: { value: "#c4c4d4" },
          200: { value: "#9d9db8" },
          300: { value: "#7676a0" },
          400: { value: "#4e4e72" },
          500: { value: "#2a2a3e" },
          600: { value: "#1e1e2e" },
          700: { value: "#16162a" },
          800: { value: "#101020" },
          900: { value: "#0a0a0f" },
        },
      },
      fonts: {
        heading: { value: "'Inter', sans-serif" },
        body: { value: "'Inter', sans-serif" },
      },
    },
  },
});

export const system = createSystem(defaultConfig, customConfig);
