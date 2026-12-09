// sitemap.xml, built from the same data the pages are built from: every static
// page in both languages, plus every project page. Each entry carries the
// English/Arabic alternates, so Google treats the two trees as translations of
// each other instead of duplicates.
//
// The route is prerendered at build time (see nitro.prerender in nuxt.config),
// so the live site serves a plain static /sitemap.xml.
import { projects } from '../../app/data/projects'
import { STATIC_PATHS, absoluteUrl } from '../../app/utils/seo'

const LOCALES = ['en', 'ar'] as const

function escape(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')

  const paths = [...STATIC_PATHS, ...projects.map((project) => `/project/${project.slug}`)]

  const entries: string[] = []
  for (const path of paths) {
    const english = absoluteUrl('en', path)
    const arabic = absoluteUrl('ar', path)
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="en" href="${escape(english)}" />`,
      `    <xhtml:link rel="alternate" hreflang="ar" href="${escape(arabic)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(english)}" />`
    ].join('\n')

    for (const locale of LOCALES) {
      entries.push(
        ['  <url>', `    <loc>${escape(absoluteUrl(locale, path))}</loc>`, alternates, '  </url>'].join('\n')
      )
    }
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    ''
  ].join('\n')
})
