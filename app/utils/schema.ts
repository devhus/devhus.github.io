// Structured data (schema.org / JSON-LD) for the pages where it genuinely
// describes something: the person, the site, the project collection and each
// project. Everything here comes from the same data the pages render, so the
// markup can never claim more than the page shows.
import type { Project } from '~/data/projects'
import { skillGroups } from '~/data/skills'
import { site, socials } from '~/data/site'
import { SITE_URL, absoluteUrl } from './seo'

type Translate = (key: string) => string
type Node = Record<string, unknown>

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

export function personNode(t: Translate, locale: string): Node {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: t('site.name'),
    alternateName: site.alias,
    jobTitle: t('site.role'),
    url: absoluteUrl(locale, '/'),
    image: `${SITE_URL}/assets/img/hero-hossam.webp`,
    email: `mailto:${site.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cairo',
      addressCountry: 'EG'
    },
    worksFor: { '@type': 'Organization', name: 'SpiderBees' },
    sameAs: socials.filter((social) => social.external).map((social) => social.href),
    knowsAbout: skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
    knowsLanguage: ['ar', 'en']
  }
}

export function webSiteNode(t: Translate): Node {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: t('site.name'),
    alternateName: site.brand,
    description: t('home.seoDescription'),
    inLanguage: ['en', 'ar'],
    publisher: { '@id': PERSON_ID }
  }
}

export function webPageNode(options: {
  locale: string
  path: string
  type?: 'WebPage' | 'ProfilePage' | 'ContactPage'
  name: string
  description: string
}): Node {
  const url = absoluteUrl(options.locale, options.path)
  return {
    '@type': options.type ?? 'WebPage',
    '@id': `${url}#page`,
    url,
    name: options.name,
    description: options.description,
    inLanguage: options.locale,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: { '@id': PERSON_ID }
  }
}

export function breadcrumbNode(locale: string, trail: Array<{ name: string; path: string }>): Node {
  const last = trail[trail.length - 1]!
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(locale, last.path)}#breadcrumb`,
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(locale, item.path)
    }))
  }
}

export function collectionNode(options: {
  locale: string
  name: string
  description: string
  projects: Project[]
}): Node {
  const url = absoluteUrl(options.locale, '/projects')
  return {
    '@type': 'CollectionPage',
    '@id': `${url}#page`,
    url,
    name: options.name,
    description: options.description,
    inLanguage: options.locale,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: options.projects.length,
      itemListElement: options.projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(options.locale, `/project/${project.slug}`),
        name: project.title
      }))
    }
  }
}

export function projectNode(locale: string, project: Project): Node {
  const url = absoluteUrl(locale, `/project/${project.slug}`)
  return {
    '@type': 'CreativeWork',
    '@id': `${url}#work`,
    url,
    name: project.title,
    headline: project.title,
    description: project.summary,
    image: `${SITE_URL}${project.hero.src}`,
    inLanguage: locale,
    genre: project.type,
    keywords: project.tags.join(', '),
    creator: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID }
  }
}
