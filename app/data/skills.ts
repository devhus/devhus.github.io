// Skill groups shown on the skills page, plus the shortlist on the home page.
// Technology names stay as they are in both languages; group titles and the
// surrounding phrases come from the locale files.

export interface Skill {
  name: string
  icon: string
}

export interface SkillGroup {
  /** Translation key under `skills.groups.` */
  key: string
  /** Optional full translation key for a line of copy under the group title. */
  blurbKey?: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    key: 'ai',
    blurbKey: 'skills.aiBlurb',
    skills: [
      { name: 'MCP', icon: 'bi-plug' },
      { name: 'AI Agents', icon: 'bi-robot' },
      { name: 'LLM/RAG', icon: 'bi-cpu' },
      { name: 'Automations', icon: 'bi-lightning-charge' }
    ]
  },
  {
    key: 'backend',
    skills: [
      { name: 'PHP', icon: 'bi-filetype-php' },
      { name: 'Laravel', icon: 'bi-layers' },
      { name: 'C#', icon: 'bi-hash' },
      { name: 'SQL', icon: 'bi-database' },
      { name: 'T-SQL', icon: 'bi-hdd-stack' },
      { name: 'APIs Management', icon: 'bi-diagram-3' },
      { name: 'Microservices', icon: 'bi-boxes' },
      { name: 'NodeJs', icon: 'bi-hexagon' },
      { name: 'Security', icon: 'bi-shield-lock' }
    ]
  },
  {
    key: 'frontend',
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
    key: 'desktop',
    skills: [
      { name: 'ElectronJs', icon: 'bi-window-stack' },
      { name: 'Ionic', icon: 'bi-phone' },
      { name: 'Cross-platform', icon: 'bi-arrow-left-right' },
      { name: 'Wordpress', icon: 'bi-wordpress' }
    ]
  },
  {
    key: 'tools',
    skills: [
      { name: 'GIT', icon: 'bi-git' },
      { name: 'VSCode', icon: 'bi-code-slash' },
      { name: 'Visual Studio', icon: 'bi-window' },
      { name: 'Graphic Design', icon: 'bi-palette' }
    ]
  }
]

// The tiles the home page shows. The AI work leads, then the stack it runs on.
export const skillHighlights: Skill[] = [
  { name: 'MCP', icon: 'bi-plug' },
  { name: 'AI Agents', icon: 'bi-robot' },
  { name: 'LLM/RAG', icon: 'bi-cpu' },
  { name: 'Automations', icon: 'bi-lightning-charge' },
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

// Phrases, so they are translated; the icon-free chip row on the skills page.
export const alsoComfortableWith = ['multiTenant', 'rest', 'payments', 'realtime', 'responsive', 'offline', 'webAr', 'tcp']
