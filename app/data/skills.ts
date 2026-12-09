// Skill groups shown on the skills page, plus the shortlist on the home page.

export interface Skill {
  name: string
  icon: string
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend & data',
    skills: [
      { name: 'PHP', icon: 'bi-filetype-php' },
      { name: 'Laravel', icon: 'bi-layers' },
      { name: 'C#', icon: 'bi-hash' },
      { name: 'SQL', icon: 'bi-database' },
      { name: 'T-SQL', icon: 'bi-hdd-stack' },
      { name: 'APIs Management', icon: 'bi-diagram-3' },
      { name: 'NodeJs', icon: 'bi-hexagon' },
      { name: 'Security', icon: 'bi-shield-lock' }
    ]
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: 'bi-filetype-html' },
      { name: 'CSS3', icon: 'bi-filetype-css' },
      { name: 'SASS', icon: 'bi-filetype-sass' },
      { name: 'Javascript', icon: 'bi-filetype-js' },
      { name: 'Typescript', icon: 'bi-filetype-tsx' },
      { name: 'Vue', icon: 'bi-triangle' },
      { name: 'Nuxt', icon: 'bi-box' },
      { name: 'Angular', icon: 'bi-code-square' }
    ]
  },
  {
    title: 'Desktop & cross-platform',
    skills: [
      { name: 'ElectronJs', icon: 'bi-window-stack' },
      { name: 'Ionic', icon: 'bi-phone' },
      { name: 'Cross-platform', icon: 'bi-arrow-left-right' },
      { name: 'Wordpress', icon: 'bi-wordpress' }
    ]
  },
  {
    title: 'Tools & craft',
    skills: [
      { name: 'GIT', icon: 'bi-git' },
      { name: 'VSCode', icon: 'bi-code-slash' },
      { name: 'Visual Studio', icon: 'bi-window' },
      { name: 'Graphic Design', icon: 'bi-palette' }
    ]
  }
]

// The twelve tiles the home page shows.
export const skillHighlights: Skill[] = [
  { name: 'PHP', icon: 'bi-filetype-php' },
  { name: 'Laravel', icon: 'bi-layers' },
  { name: 'Javascript', icon: 'bi-filetype-js' },
  { name: 'Typescript', icon: 'bi-filetype-tsx' },
  { name: 'Vue', icon: 'bi-triangle' },
  { name: 'Nuxt', icon: 'bi-box' },
  { name: 'C#', icon: 'bi-hash' },
  { name: 'SQL', icon: 'bi-database' },
  { name: 'NodeJs', icon: 'bi-hexagon' },
  { name: 'ElectronJs', icon: 'bi-window-stack' },
  { name: 'GIT', icon: 'bi-git' },
  { name: 'Graphic Design', icon: 'bi-palette' }
]

export const toolbox = skillGroups.flatMap((group) => group.skills.map((skill) => skill.name))

export const alsoComfortableWith = [
  'Multi-tenant architecture',
  'REST APIs',
  'Payment gateways',
  'Realtime notifications',
  'Responsive UI',
  'Offline-first apps',
  'Web AR',
  'TCP sockets'
]
