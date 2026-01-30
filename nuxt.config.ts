// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-01-27',
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Taylor Simpson', // Fallback title
      link: [{ rel: 'icon', href: '/assets/images/favicon.svg' }],
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover',
        },
        { name: 'theme-color', content: '#222a37' },
        {
          name: 'apple-mobile-web-app-status-bar-style',
          content: 'black-translucent',
        },
      ],
    },
  },
  css: ['@/assets/scss/main.scss'],
  devtools: {
    enabled: true,

    timeline: {
      enabled: true,
    },
  },
  site: {
    url: 'https://taylr.dev',
    name: 'Taylor Simpson',
  },
  sitemap: {
    urls: ['/'],
  },
  modules: [
    '@nuxt/eslint',
    '@nuxtjs/html-validator',
    '@nuxt/fonts',
    '@nuxt/content',
    '@nuxt/image',
    '@nuxtjs/sitemap',
  ],
  htmlValidator: {
    options: {
      extends: [
        'html-validate:document',
        'html-validate:recommended',
        'html-validate:standard',
      ],
      rules: {
        'void-style': 'off',
        'no-trailing-whitespace': 'off',
      },
    },
  },
  fonts: {
    families: [
      { name: 'Bungee Shade', provider: 'google' },
      { name: 'Cairo', provider: 'google' },
      { name: 'IBM Plex Mono', provider: 'google', weights: ['400', '700'] },
    ],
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
