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
    baseUrl: 'https://devhus.me',
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    restructureDir: 'i18n',
    langDir: 'locales',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', dir: 'ltr', file: 'en.json' },
      { code: 'ar', language: 'ar', name: 'العربية', dir: 'rtl', file: 'ar.json' }
    ],
    // English is the base for everyone: no browser-language sniffing and no
    // automatic redirect. The switcher in the sidebar (and the mobile bar) is
    // the only way the language changes.
    detectBrowserLanguage: false
  },

  app: {
    head: {
      title: 'Hossam Hassan — Full-Stack & Cross-Platform Developer',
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
        { property: 'og:image', content: 'https://devhus.me/assets/img/og/default.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Hossam Hassan, full stack developer' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://devhus.me/assets/img/og/default.jpg' }
      ],
      // The icon set is built from one master mark: the SVG for browsers that
      // take it, PNGs for the rest, and favicon.ico for the ones that still ask
      // for it by name. Files live at the site root so /favicon.ico resolves.
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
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
        '/testimonials',
        '/resume',
        '/github',
        '/contact',
        '/ar',
        '/ar/about',
        '/ar/skills',
        '/ar/projects',
        '/ar/testimonials',
        '/ar/resume',
        '/ar/github',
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
