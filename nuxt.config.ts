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
        // Defaults for every page. Each page then sets its own absolute values
        // through usePageSeo, which replaces these.
        {
          name: 'robots',
          content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Hossam Hassan' },
        { property: 'og:image', content: 'https://devhus.github.io/assets/img/og/default.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Hossam Hassan, full stack developer' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://devhus.github.io/assets/img/og/default.jpg' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/assets/img/favicon.svg' }
      ]
    }
  },

  // Internal links carry the trailing slash the site is served from, so a
  // crawler never spends a hop on GitHub Pages' /about -> /about/ redirect.
  experimental: {
    defaults: {
      nuxtLink: { trailingSlash: 'append' }
    }
  },

  // Every page is static, so the whole site is prerendered: the same build
  // deploys to Netlify, Vercel or any static host. Both languages are listed
  // so the English and Arabic trees are always generated.
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/sitemap.xml',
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
      // '/sitemap.xml' above is a server route (server/routes/sitemap.xml.ts);
      // listing it here writes it out as a static file.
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
