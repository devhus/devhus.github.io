// One place for the site's absolute address and the shape of its URLs. Every
// canonical, hreflang alternate, Open Graph tag and sitemap entry is built from
// these, so they can never disagree with each other.
export const SITE_URL = 'https://devhus.me'

export const DEFAULT_OG_IMAGE = '/assets/img/og/default.jpg'
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630

export const OG_LOCALES: Record<string, string> = { en: 'en_US', ar: 'ar_EG' }

/** Every page that exists in both languages, before the project pages. */
export const STATIC_PATHS = [
  '/',
  '/about',
  '/skills',
  '/projects',
  '/testimonials',
  '/resume',
  '/github',
  '/contact'
]

/**
 * The absolute URL of a path inside a locale, written the way the site is
 * actually served: GitHub Pages redirects /about to /about/, so the trailing
 * slash is the canonical form and the one crawlers should see.
 */
export function absoluteUrl(locale: string, path = '/'): string {
  const clean = path === '/' || path === '' ? '' : `/${path.replace(/^\/+|\/+$/g, '')}`
  const prefix = locale === 'en' ? '' : `/${locale}`
  return `${SITE_URL}${prefix}${clean}/`
}
