// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  tailwindcss: {
    cssPath: '~/assets/css/main.css'
  },
  css: [
    '@fontsource/archivo/600.css',
    '@fontsource/archivo/700.css',
    '@fontsource/archivo/800.css',
    '@fontsource/archivo/900.css',
    '@fontsource/barlow/400.css',
    '@fontsource/barlow/500.css',
    '@fontsource/barlow/600.css',
    '@fontsource/barlow/700.css',
    '@fortawesome/fontawesome-free/css/all.min.css'
  ],
  app: {
    head: {
      htmlAttrs: {
        lang: 'fr',
        class: 'scroll-smooth'
      },
      title: 'LES LIENS SOUDÉS — Import-Export, Véhicules, Transport, Construction & Logistique | Abidjan',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0, viewport-fit=cover' },
        {
          name: 'description',
          content: "Les Liens Soudés : Groupe multisectoriel d'excellence en Côte d'Ivoire. Import-Export & Fret, Vente et Location de Véhicules, Mobilité Urbaine (VTC) & Interurbaine, Construction BTP, Matériaux, Carreaux & Sanitaires."
        },
        { name: 'theme-color', content: '#070B16' }
      ]
    }
  }
})
