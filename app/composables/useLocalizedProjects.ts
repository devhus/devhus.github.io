// Projects are written in English in `data/projects.ts`. Arabic lives in
// `data/projects.ar.ts` and is merged over the English record field by field,
// so a project that is only written in English still shows up in Arabic mode
// with its English text instead of disappearing.
import type { Project, ProjectCategory } from '~/data/projects'
import { featuredSlugs, projectCategories, projects as englishProjects } from '~/data/projects'
import { projectAr } from '~/data/projects.ar'

function localizeProject(project: Project, locale: string): Project {
  if (locale !== 'ar') return project

  const ar = projectAr[project.slug]
  if (!ar) return project

  const title = ar.title ?? project.title

  return {
    ...project,
    title,
    type: ar.type ?? project.type,
    categoryLabel: ar.categoryLabel ?? project.categoryLabel,
    tags: ar.tags ?? project.tags,
    summary: ar.summary ?? project.summary,
    highlights: ar.highlights ?? project.highlights,
    facts: ar.facts ?? project.facts,
    note: ar.note === undefined ? project.note : ar.note,
    testimonial: ar.testimonial ?? project.testimonial,
    thumbnail: { ...project.thumbnail, alt: title },
    hero: { ...project.hero, alt: title },
    shots: project.shots.map((shot, index) => {
      const caption = ar.shots?.[index] ?? shot.caption
      return { ...shot, caption, alt: caption }
    })
  }
}

export function useLocalizedProjects() {
  const { locale, t } = useI18n()

  const all = computed<Project[]>(() => englishProjects.map((project) => localizeProject(project, locale.value)))

  const featured = computed<Project[]>(() =>
    featuredSlugs
      .map((slug) => all.value.find((project) => project.slug === slug))
      .filter((project): project is Project => Boolean(project))
  )

  const bySlug = (slug: string) => all.value.find((project) => project.slug === slug)

  const neighbours = (slug: string) => {
    const index = all.value.findIndex((project) => project.slug === slug)
    if (index === -1) return undefined
    const total = all.value.length
    return {
      previous: all.value[(index - 1 + total) % total]!,
      next: all.value[(index + 1) % total]!
    }
  }

  const categories = computed(() =>
    projectCategories.map((category) => ({
      key: category.key,
      label: t(`categories.${category.key}`)
    }))
  )

  const countIn = (key: ProjectCategory) => all.value.filter((project) => project.categories.includes(key)).length

  return { all, featured, bySlug, neighbours, categories, countIn }
}
