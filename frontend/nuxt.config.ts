import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/eslint", "shadcn-nuxt"],
  app: {
    head: {
      title: "NeuroBrew",
      htmlAttrs: { lang: "ru" },
    },
  },
  runtimeConfig: {
    apiBaseInternal: "",
    public: {
      apiBase: "",
    },
  },
  components: [
    { path: "~/components/islands", island: true },
    { path: "~/components/global", global: true },
    { path: "~/components", ignore: ["shadcn/**"] },
  ],
  shadcn: {
    prefix: "Ui",
    componentDir: "@/components/shadcn/ui",
  },
  css: ["~/assets/css/tailwind.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  eslint: {
    config: {
      typescript: {
        tsconfigPath: "./tsconfig.json",
      },
    },
  },
});
