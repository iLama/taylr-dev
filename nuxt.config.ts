// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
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
  modules: ['@nuxtjs/eslint-module', '@nuxtjs/html-validator', '@nuxt/fonts'],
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
