// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  ignores: [
    '**/node_modules/**',
    '**/dist/**',
    '**/.nuxt/**',
    '**/.output/**',
    '**/coverage/**',
    '**/release/**',
    '**/electron/**',
    '**/dist-electron/**',
    '**/*.d.ts',
  ],

  rules: {
    // Vue specific
    'vue/html-self-closing': 'off',
    'vue/multi-word-component-names': 'off',
    'vue/no-multiple-template-root': 'off',

    // TypeScript
    '@typescript-eslint/no-unused-vars': 'off',
  },
})
