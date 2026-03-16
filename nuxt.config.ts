export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },

  app: {
    head: {
      charset: "utf-8",
      viewport:
        "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no",
      title: "AIXL8 | Ai research & development hub and accelerator",

      meta: [
        {
          name: "description",
          content:
            "AiXL8 is a next-generation innovation hub and accelerator built to empower founders, startups, and enterprises in the AI space. We don’t just help launch ventures — we create the conditions for them to thrive on a global scale",
        },
        { name: "msapplication-TileColor", content: "#fff" },
        { name: "theme-color", content: "#131112" },

        {
          property: "og:title",
          content: "AI Research & Development Hub & Accelerator",
        },
        {
          property: "og:description",
          content:
            "AiXL8 is a next-generation innovation hub and accelerator built to empower founders, startups, and enterprises in the AI space. We don’t just help launch ventures — we create the conditions for them to thrive on a global scale",
        },
        { property: "og:image", content: "/og-logo.png" },
        { property: "og:url", content: "https://www.aixl8.com/" },
        { property: "og:type", content: "website" },
      ],

      link: [
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/apple-touch-icon.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/favicon-32x32.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/favicon-16x16.png",
        },
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com" },
      ],

      script: [
        {
          innerHTML: `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
   m[i].l=1*new Date();
   for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
   k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
   (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

   ym(103411280, "init", {
        clickmap:true,
        trackLinks:true,
        accurateTrackBounce:true,
        webvisor:true
   });`,
        },
      ],

      noscript: [
        {
          innerHTML: `
<!-- Yandex.Metrika counter -->
<div><img src="https://mc.yandex.ru/watch/103411280" style="position:absolute; left:-9999px;" alt="" /></div>
<!-- /Yandex.Metrika counter -->
`,
        },
      ],
    },
  },

  css: ["~/assets/css/font.css", "~/assets/css/main.css"],

  modules: [
    "@vueuse/nuxt",
    "@nuxt/content",
    "@nuxtjs/tailwindcss",
    "nuxt-icon",
    "@nuxtjs/i18n",
    "nuxt-swiper",
    "@nuxtjs/google-fonts",
    "shadcn-nuxt",
    "@pinia/nuxt",
    "@vee-validate/nuxt",
    "v-gsap-nuxt",
    "@nuxtjs/i18n",
  ],

  googleFonts: {
    families: {
      Montserrat: { wght: [300, 400, 800] },
    },
  },

  i18n: {
    defaultLocale: "en",
    locales: [
      { code: "en", iso: "en", name: "EN", file: "en.json" },
      // { code: "ru", iso: "ru", name: "RU", file: "ru.json" },
      // { code: "ar", iso: "ar", name: "AR", file: "ar.json" },
    ],

    langDir: "../locales/",
    strategy: "prefix",
  },
});
