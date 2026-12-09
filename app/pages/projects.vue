<script setup lang="ts">
import type { ProjectCategory } from '~/data/projects'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { all, categories, countIn } = useLocalizedProjects()

usePageSeo({
  title: () => t('projects.seoTitle'),
  description: () => t('projects.seoDescription'),
  path: '/projects',
  imageAlt: () => `${t('nav.projects')} — ${t('site.name')}`,
  jsonLd: () => [
    collectionNode({
      locale: locale.value,
      name: `${t('projects.eyebrow')} — ${t('site.name')}`,
      description: t('projects.seoDescription'),
      projects: all.value
    }),
    breadcrumbNode(locale.value, [
      { name: t('nav.home'), path: '/' },
      { name: t('nav.projects'), path: '/projects' }
    ])
  ]
})

const route = useRoute()
const router = useRouter()

const filters = computed(() => [
  { key: 'all', label: t('projects.all'), count: all.value.length },
  ...categories.value.map((category) => ({
    key: category.key,
    label: category.label,
    count: countIn(category.key)
  }))
])

// The active filter lives in the URL, so a filtered view can be shared.
const active = computed(() => {
  const requested = String(route.query.type ?? 'all')
  return filters.value.some((filter) => filter.key === requested) ? requested : 'all'
})

const visibleCount = computed(() =>
  active.value === 'all' ? all.value.length : countIn(active.value as ProjectCategory)
)

const select = (key: string) => {
  router.replace({ query: key === 'all' ? {} : { type: key } })
}
</script>

<template>
  <div>
    <PageHead :eyebrow="t('projects.eyebrow')" :lead="t('projects.seoDescription')">
      <template #title>{{ t('projects.titleLead') }} <span class="script">{{ t('projects.titleScript') }}</span></template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="filter-bar" role="group" :aria-label="t('a11y.filterGroup')">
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
          {{ t('projects.showing', { visible: visibleCount, total: all.length }) }}
        </p>
        <div class="row g-4">
          <ProjectCard
            v-for="project in all"
            :key="project.slug"
            :project="project"
            :hidden="active !== 'all' && !project.categories.includes(active as ProjectCategory)"
          />
          <p class="empty-state" :class="{ show: visibleCount === 0 }">{{ t('projects.empty') }}</p>
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
