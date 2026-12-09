// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  devtools: { enabled: false },

  // Bootstrap Icons ships a plain CSS file with its font; the design layer is
  // compiled from SCSS so it can configure Bootstrap 5.
  css: ['bootstrap-icons/font/bootstrap-icons.css', '~/assets/scss/main.scss'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Hossam Hassan — Full Stack Developer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Hossam Hassan (devhus) is a full stack developer in Cairo building web platforms, desktop apps and games end to end.'
        },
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
  // deploys to Netlify, Vercel or any static host.
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/about', '/skills', '/projects', '/resume', '/contact']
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
