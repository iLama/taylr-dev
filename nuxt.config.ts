// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // ==========================================
  // Core, Tooling & Quality
  // ==========================================
  compatibilityDate: '2026-01-27',

  devtools: {
    enabled: true,
    timeline: { enabled: true },
  },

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

  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/image',
    'nuxt-security',
    '@nuxtjs/html-validator',
    '@nuxtjs/sitemap',
  ],

  // ==========================================
  // App Metadata
  // ==========================================
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Taylor Simpson',
      link: [{ rel: 'icon', href: '/assets/images/favicon.svg' }],
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover',
        },
        {
          name: 'description',
          content:
            'Personal portfolio and developer showcase for Taylor Simpson.',
        },
        { name: 'theme-color', content: '#222a37' },
        {
          name: 'apple-mobile-web-app-status-bar-style',
          content: 'black-translucent',
        },
      ],
    },
  },

  // ==========================================
  // UI & Build
  // ==========================================
  css: ['@/assets/scss/main.scss'],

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
          // Fix: Pre-load sass-math to prevent deprecation warnings
          additionalData: `@use "sass:math";`,
        },
      },
    },
  },

  // ==========================================
  // SEO & Routing
  // ==========================================
  site: {
    url: 'https://taylr.dev',
    name: 'Taylor Simpson',
  },

  sitemap: {
    urls: ['/'],
  },

  // ==========================================
  // Security
  // ==========================================
  security: {
    headers: {
      contentSecurityPolicy: {
        // Exception: Allow Nuxt Image inline error handler
        'script-src-attr': [
          "'unsafe-hashes'",
          "'sha256-bwK6T5wZVTANitXbrTsel7kl/PyCjCd/Dq5Qoz3imjM='",
        ],
      },
    },
  },
})
