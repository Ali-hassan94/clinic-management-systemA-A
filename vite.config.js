import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react({
      jsxRuntime: "automatic", // 👈 this enables auto-import React
    }),
    tailwindcss(),             // 👈 Tailwind V4 plugin
  ],
});
