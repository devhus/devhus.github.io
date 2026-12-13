// Skill groups shown on the skills page, plus the shortlist on the home page.
// Technology names stay as they are in both languages; group titles and the
// surrounding phrases come from the locale files.

export interface Skill {
  name: string
  icon: string,
  highlight?: boolean,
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
      { name: 'MCP', icon: 'bi-plug', highlight: true },
      { name: 'AI Agents', icon: 'bi-robot', highlight: true },
      { name: 'LLM/RAG', icon: 'bi-cpu', highlight: true },
      { name: 'Automations', icon: 'bi-lightning-charge', highlight: true }
    ]
  },
  {
    key: 'backend',
    skills: [
      { name: 'PHP', icon: 'bi-filetype-php', highlight: true },
      { name: 'Laravel', icon: 'bi-layers', highlight: true },
      { name: 'C#', icon: 'bi-hash', highlight: true },
      { name: 'SQL', icon: 'bi-database', highlight: true },
      { name: 'T-SQL', icon: 'bi-hdd-stack' },
      { name: 'APIs Management', icon: 'bi-diagram-3' },
      { name: 'Microservices', icon: 'bi-boxes' },
      { name: 'NodeJs', icon: 'bi-hexagon', highlight: true },
      { name: 'Security', icon: 'bi-shield-lock' }
    ]
  },
  {
    key: 'frontend',
    skills: [
      { name: 'HTML5', icon: 'bi-filetype-html' },
      { name: 'CSS3', icon: 'bi-filetype-css' },
      { name: 'SASS', icon: 'bi-filetype-sass' },
      { name: 'Javascript', icon: 'bi-filetype-js', highlight: true },
      { name: 'Typescript', icon: 'bi-filetype-tsx', highlight: true },
      { name: 'Vue', icon: 'bi-triangle', highlight: true },
      { name: 'Nuxt', icon: 'bi-box', highlight: true },
      { name: 'Angular', icon: 'bi-code-square' }
    ]
  },
  {
    key: 'desktop',
    skills: [
      { name: 'ElectronJs', icon: 'bi-window-stack', highlight: true },
      { name: 'Ionic', icon: 'bi-phone', highlight: true },
      { name: 'Cross-platform', icon: 'bi-arrow-left-right' },
      { name: 'Wordpress', icon: 'bi-wordpress' }
    ]
  },
  {
    key: 'tools',
    skills: [
      { name: 'GIT', icon: 'bi-git', highlight: true },
      { name: 'VSCode', icon: 'bi-code-slash' },
      { name: 'Visual Studio', icon: 'bi-window' },
      { name: 'Graphic Design', icon: 'bi-palette', highlight: true },
      { name: 'Photoshop', icon: 'bi-brush' },
      { name: 'Figma', icon: 'bi-vector-pen' },
      { name: 'Canva', icon: 'bi-easel' }
    ]
  }
]

export const skills = skillGroups.reduce((a, group) => {
  a.push(...group.skills)
  return a;
}, [] as Skill[]);

export const skillsCount = skills.length;

// The twelve tiles the home page shows.
export const skillHighlights: Skill[] = skills.filter((skill) => !!skill.highlight);

export const toolbox = skillGroups.flatMap((group) => group.skills.map((skill) => skill.name))

// Phrases, so they are translated; the icon-free chip row on the skills page.
export const alsoComfortableWith = ['multiTenant', 'rest', 'payments', 'realtime', 'responsive', 'offline', 'webAr', 'tcp']
