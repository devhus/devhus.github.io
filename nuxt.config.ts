// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  devtools: { enabled: false },

  modules: ['@nuxtjs/i18n'],

  // Bootstrap Icons ships a plain CSS file with its font; the design layer is
  // compiled from SCSS so it can configure Bootstrap 5.
  css: ['bootstrap-icons/font/bootstrap-icons.css', '~/assets/scss/main.scss'],

  // English is the default and lives at the site root; Arabic lives under /ar.
  i18n: {
    baseUrl: 'https://devhus.github.io',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    restructureDir: 'i18n',
    langDir: 'locales',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', dir: 'ltr', file: 'en.json' },
      { code: 'ar', language: 'ar-EG', name: 'العربية', dir: 'rtl', file: 'ar.json' }
    ],
    // English is the base for everyone: no browser-language sniffing and no
    // automatic redirect. The switcher in the sidebar (and the mobile bar) is
    // the only way the language changes.
    detectBrowserLanguage: false
  },

  app: {
    head: {
      title: 'Hossam Hassan — Full Stack Developer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'author', content: 'Hossam Hassan' },
        { name: 'theme-color', content: '#07040f' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Hossam Hassan' },
        { property: 'og:image', content: '/assets/img/art-hero-samurai.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/assets/img/favicon.svg' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/assets/fonts/poppins-400.woff2', crossorigin: '' }
      ]
    }
  },

  // Every page is static, so the whole site is prerendered: the same build
  // deploys to Netlify, Vercel or any static host. Both languages are listed
  // so the English and Arabic trees are always generated.
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/about',
        '/skills',
        '/projects',
        '/resume',
        '/contact',
        '/ar',
        '/ar/about',
        '/ar/skills',
        '/ar/projects',
        '/ar/resume',
        '/ar/contact'
      ]
    }
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 5.3 still uses @import internally; keep its warnings out
          // of our build output without silencing our own code.
          quietDeps: true
        }
      }
    }
  }
})
