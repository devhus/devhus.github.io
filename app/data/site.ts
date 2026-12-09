// Everything about the person the site belongs to, in one place.

export interface NavItem {
  label: string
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
  brandMark: 'コード侍',
  role: 'Full Stack Developer',
  email: 'devhus01@gmail.com',
  phone: '+201097087346',
  location: 'Hadayek Helwan, Cairo, Egypt',
  whatsapp: 'https://web.whatsapp.com/send?phone=201097087346',
  cvPath: '/assets/files/devhus-cv.pdf',
  motto: ['Code', 'Create', 'Grow']
}

// Titles read as "Page — Hossam Hassan"; the home page keeps the default.
export const formatTitle = (title?: string) => (title ? `${title} — ${site.name}` : `${site.name} — ${site.role}`)

export const navigation: NavItem[] = [
  { label: 'Home', to: '/', icon: 'bi-house' },
  { label: 'About', to: '/about', icon: 'bi-person' },
  { label: 'Skills', to: '/skills', icon: 'bi-gear' },
  { label: 'Projects', to: '/projects', icon: 'bi-grid' },
  { label: 'Resume', to: '/resume', icon: 'bi-briefcase' },
  { label: 'Contact', to: '/contact', icon: 'bi-envelope' }
]

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/devhus', icon: 'bi-github', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devhus/', icon: 'bi-linkedin', external: true },
  { label: 'WhatsApp', href: site.whatsapp, icon: 'bi-whatsapp', external: true },
  { label: 'Email', href: `mailto:${site.email}`, icon: 'bi-envelope', external: false }
]
