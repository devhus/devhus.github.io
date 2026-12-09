// Career history, shared by the resume page and the about page timeline.
// Dates and job titles are translated by the `resume.roles.<key>` messages.

export interface Role {
  /** Translation key under `resume.roles.` */
  key: string
  company: string
  logo: string
  projectSlug?: string
}

export const roles: Role[] = [
  {
    key: 'spiderbees',
    company: 'SpiderBees',
    logo: '/assets/img/resume/spiderbees/logo.webp',
    projectSlug: 'spiderbees-erp'
  },
  {
    key: 'bnaturalia',
    company: 'Bnaturalia',
    logo: '/assets/img/resume/bnaturalia/logo.webp',
    projectSlug: 'bnaturalia'
  },
  {
    key: 'bluelabs',
    company: 'Bluelabs',
    logo: '/assets/img/resume/bluelabs/logo.webp'
  },
  {
    key: 'ralukat',
    company: 'Ralukat Labs',
    logo: '/assets/img/resume/ralukat/logo.webp'
  },
  {
    key: 'arcan',
    company: 'Arcan Games',
    logo: '/assets/img/resume/arcan/logo.webp'
  }
]
