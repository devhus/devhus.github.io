// Everything about the person the site belongs to, in one place. Anything a
// visitor reads lives in i18n/locales and is looked up by key, so the same
// markup serves both languages.

export interface NavItem {
  /** Translation key under `nav.` */
  key: string
  to: string
  icon: string
}

export interface SocialLink {
  label: string
  href: string
  icon: string
  external: boolean
}

export const site = {
  name: 'Hossam Hassan',
  alias: 'devhus',
  brand: 'DevHus',
  /** The DevHus mark, shown in the sidebar, the mobile bar and the footer. */
  logo: '/assets/img/logo.svg',
  /** Shown on the page, kept obfuscated against scrapers. */
  email: 'devhus01[at]gmail.com',
  /** The address the mail links actually open. */
  emailAddress: 'devhus01@gmail.com',
  /** Shown on the page, with the brackets kept as a style. */
  phone: '[+2]01097087346',
  /** The number a tap actually dials, in international form. */
  phoneDial: '+201097087346',
  whatsapp: 'https://web.whatsapp.com/send?phone=201097087346',
  /** The same number, bare digits, for the wa.me links that open on any device. */
  whatsappNumber: '201097087346',
  /** The GitHub account the activity page reads from. */
  githubUser: 'devhus',
  cvPath: '/assets/files/devhus-cv.pdf'
}

export const navigation: NavItem[] = [
  { key: 'home', to: '/', icon: 'bi-house' },
  { key: 'about', to: '/about', icon: 'bi-person' },
  { key: 'skills', to: '/skills', icon: 'bi-gear' },
  { key: 'projects', to: '/projects', icon: 'bi-grid' },
  { key: 'testimonials', to: '/testimonials', icon: 'bi-chat-quote' },
  { key: 'resume', to: '/resume', icon: 'bi-briefcase' },
  { key: 'github', to: '/github', icon: 'bi-github' },
  { key: 'contact', to: '/contact', icon: 'bi-envelope' }
]

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/devhus', icon: 'bi-github', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devhus/', icon: 'bi-linkedin', external: true },
  { label: 'WhatsApp', href: site.whatsapp, icon: 'bi-whatsapp', external: true },
  { label: 'Email', href: `mailto:${site.emailAddress}`, icon: 'bi-envelope', external: false }
]
