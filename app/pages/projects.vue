<script setup lang="ts">
import { formatTitle } from '~/data/site'
import type { ProjectCategory } from '~/data/projects'
import { countByCategory, projectCategories, projects } from '~/data/projects'

const title = 'Projects'
const description =
  'Thirteen shipped products: ERP platforms, a healthcare store, game launchers, museum games and an AR app. Each one opens to its screens and what it does.'

useSeoMeta({
  title: formatTitle(title),
  description,
  ogTitle: `${title} — Hossam Hassan`,
  ogDescription: description
})

const route = useRoute()
const router = useRouter()

const filters = computed(() => [
  { key: 'all', label: 'All Projects', count: projects.length },
  ...projectCategories.map((category) => ({
    key: category.key,
    label: category.label,
    count: countByCategory(category.key)
  }))
])

// The active filter lives in the URL, so a filtered view can be shared.
const active = computed(() => {
  const requested = String(route.query.type ?? 'all')
  return filters.value.some((filter) => filter.key === requested) ? requested : 'all'
})

const visibleCount = computed(() =>
  active.value === 'all'
    ? projects.length
    : countByCategory(active.value as ProjectCategory)
)

const select = (key: string) => {
  router.replace({ query: key === 'all' ? {} : { type: key } })
}
</script>

<template>
  <div>
    <PageHead eyebrow="My projects" :lead="description">
      <template #title>Things I've <span class="script">built</span></template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="filter-bar" role="group" aria-label="Filter projects">
          <button
            v-for="filter in filters"
            :key="filter.key"
            class="filter-btn"
            :class="{ active: active === filter.key }"
            type="button"
            :aria-pressed="active === filter.key ? 'true' : 'false'"
            @click="select(filter.key)"
          >
            {{ filter.label }} <span style="opacity: .6">{{ filter.count }}</span>
          </button>
        </div>
        <p class="small mb-4 text-dim">
          Showing {{ visibleCount }} of {{ projects.length }} projects.
        </p>
        <div class="row g-4">
          <ProjectCard
            v-for="project in projects"
            :key="project.slug"
            :project="project"
            :hidden="active !== 'all' && !project.categories.includes(active as ProjectCategory)"
          />
          <p class="empty-state" :class="{ show: visibleCount === 0 }">No projects in this category yet.</p>
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
