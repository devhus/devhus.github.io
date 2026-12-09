// Every page calls this once. It writes the whole head that search engines and
// social cards read: the title, the description, the canonical URL, the
// English/Arabic alternates, Open Graph and Twitter tags, and any structured
// data the page passes in.
//
// The values are getters rather than plain strings so that switching language
// in the page updates the head too, not just the visible text.
type Value<T> = T | (() => T)

function read<T>(value: Value<T>): T {
  return typeof value === 'function' ? (value as () => T)() : value
}

export interface PageSeoOptions {
  /** The whole document title, e.g. "About Hossam Hassan — Full Stack Developer". */
  title?: Value<string>
  description: Value<string>
  /** Path inside the locale tree: '/', '/about', '/project/<slug>'. */
  path?: Value<string>
  /** Social card image, as a path from the site root. */
  image?: Value<string>
  imageAlt?: Value<string>
  type?: 'website' | 'article'
  /** Structured data nodes for this page; they are wrapped in a single @graph. */
  jsonLd?: () => Array<Record<string, unknown>> | undefined
  noindex?: boolean
}

const ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

export function usePageSeo(options: PageSeoOptions) {
  const { locale, t } = useI18n()

  const url = (target: string) => absoluteUrl(target, read(options.path) ?? '/')
  const title = () => read(options.title) ?? `${t('site.name')} — ${t('site.role')}`
  const description = () => read(options.description)
  const image = () => SITE_URL + (read(options.image) ?? DEFAULT_OG_IMAGE)
  const imageAlt = () => read(options.imageAlt) ?? title()

  useSeoMeta({
    title,
    description,
    robots: options.noindex ? 'noindex, nofollow' : ROBOTS,
    ogType: options.type ?? 'website',
    ogSiteName: () => t('site.name'),
    ogTitle: title,
    ogDescription: description,
    ogUrl: () => url(locale.value),
    ogLocale: () => OG_LOCALES[locale.value] ?? 'en_US',
    ogLocaleAlternate: () => OG_LOCALES[locale.value === 'en' ? 'ar' : 'en'],
    ogImage: image,
    ogImageAlt: imageAlt,
    ogImageType: 'image/jpeg',
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    twitterImageAlt: imageAlt
  })

  useHead(() => {
    const current = locale.value
    const english = url('en')
    const arabic = url('ar')
    const nodes = options.jsonLd?.()

    return {
      link: [
        { rel: 'canonical', href: current === 'en' ? english : arabic },
        { rel: 'alternate', hreflang: 'en', href: english },
        { rel: 'alternate', hreflang: 'ar', href: arabic },
        { rel: 'alternate', hreflang: 'x-default', href: english }
      ],
      script: nodes?.length
        ? [
            {
              key: 'seo-jsonld',
              type: 'application/ld+json',
              innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes })
            }
          ]
        : []
    }
  })
}
