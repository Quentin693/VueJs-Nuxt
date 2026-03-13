export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
  ],
  googleFonts: {
    families: {
      'Playfair Display': [300, 400, 500, 600, 700],
      'Cormorant Garamond': [300, 400, 500, 600, 700],
    },
    display: 'swap',
  },
  app: {
    head: {
      title: 'Grand Emily Hotel',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Grand Emily Hotel - Luxury Resort Experience' },
      ],
    },
  },
})
