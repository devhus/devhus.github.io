// Career history, shared by the resume page and the about page timeline.

export interface Role {
  company: string
  logo: string
  period: string
  title: string
  project?: { label: string; to: string }
}

export const roles: Role[] = [
  {
    company: 'SpiderBees',
    logo: '/assets/img/resume/spiderbees/logo.webp',
    period: 'Dec 2021 – Present',
    title: 'Fullstack Developer',
    project: { label: 'See SpiderBees ERP', to: '/project/spiderbees-erp' }
  },
  {
    company: 'Bnaturalia',
    logo: '/assets/img/resume/bnaturalia/logo.webp',
    period: 'Full time Apr 2021 – Apr 2022 · Part time Oct 2019 – Dec 2020',
    title: 'Fullstack Developer',
    project: { label: 'See Bnaturalia', to: '/project/bnaturalia' }
  },
  {
    company: 'Bluelabs',
    logo: '/assets/img/resume/bluelabs/logo.webp',
    period: 'Sep 2020 – Mar 2021',
    title: 'Fullstack Developer'
  },
  {
    company: 'Ralukat Labs',
    logo: '/assets/img/resume/ralukat/logo.webp',
    period: 'Feb 2018 – Sep 2019',
    title: 'Desktop Developer, Full-stack Developer'
  },
  {
    company: 'Arcan Games',
    logo: '/assets/img/resume/arcan/logo.webp',
    period: 'Mar 2013 – Apr 2018',
    title: 'Web Developer'
  }
]

export const currentRole = {
  title: 'Fullstack Developer',
  company: 'SpiderBees',
  period: 'Dec 2021 to present',
  summary:
    'Building and maintaining the SpiderBees ERP: a multi-tenant platform with CRM, finance, inventory, HR and a website builder, plus its cross-platform mobile app.',
  link: { label: 'See the ERP', to: '/project/spiderbees-erp' }
}

export const languages = 'Arabic (native) and English (professional).'
