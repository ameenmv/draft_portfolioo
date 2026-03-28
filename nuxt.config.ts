// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',

  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    '@tresjs/nuxt',
  ],

  // Ensure Three.js and related packages are transpiled correctly
  build: {
    transpile: ['three'],
  },

  // TresJS module configuration
  tres: {
    devtools: true,
  },

  // Tailwind CSS configuration
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
  },

  // ── Full SEO & Meta ──
  app: {
    head: {
      title: 'Ameen Mohamed — Creative Front-End Developer',
      titleTemplate: '%s | Ameen Mohamed',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Cinematic 3D developer portfolio of Ameen Mohamed. Front-End Developer specializing in Vue.js, Nuxt, TresJS, and GSAP scroll-driven experiences.',
        },
        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Ameen Mohamed — Creative Front-End Developer' },
        { property: 'og:description', content: 'Cinematic 3D developer portfolio built with Nuxt 4, TresJS, and GSAP.' },
        { property: 'og:image', content: '/og-image.png' },
        { property: 'og:site_name', content: 'Ameen Mohamed Portfolio' },
        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Ameen Mohamed — Creative Front-End Developer' },
        { name: 'twitter:description', content: 'Cinematic 3D developer portfolio built with Nuxt 4, TresJS, and GSAP.' },
        { name: 'twitter:image', content: '/og-image.png' },
        // Theme
        { name: 'theme-color', content: '#000000' },
        { name: 'color-scheme', content: 'dark' },
        { name: 'author', content: 'Ameen Mohamed' },
      ],
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap',
        },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },

  // ── Nitro (Server) Config ──
  nitro: {
    compressPublicAssets: true,
  },

  // SSR is fine for initial load, but skip prerender
  // (3D app requires JS — prerendering causes devalue serialization issues with Sets)
  routeRules: {
    '/': { ssr: true },
  },
})
