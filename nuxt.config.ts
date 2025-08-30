import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  // 或你需要的日期
  compatibilityDate: "2025-07-15",

  vite: {
    plugins: [tailwindcss()],
  },

  devtools: { enabled: true },
  modules: ["arco-design-nuxt-module"],
});