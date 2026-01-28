// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-01-27',
  app: {
    head: {
      title: 'Taylor Simpson',
      htmlAttrs: {
        lang: 'en',
      },
      link: [{ rel: 'icon', href: '/assets/images/favicon.svg' }],
      script: [],
    },
  },
  css: ['@/assets/scss/main.scss'],
  devtools: {
    enabled: true,

    timeline: {
      enabled: true,
    },
  },
  modules: ['@nuxt/eslint', '@nuxtjs/html-validator', '@nuxt/fonts', '@nuxt/content', '@nuxt/image'],
  fonts: {
    families: [
      { name: 'Bungee Shade', provider: 'google' },
      { name: 'Cairo', provider: 'google' },
    ],
    experimental: {
      addPreloadLinks: true,
    },
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "sass:math";`,
        },
      },
    },
  },
})