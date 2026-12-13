<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { open: openLightbox } = useLightbox()
const { bySlug, neighbours: findNeighbours } = useLocalizedProjects()

const slug = computed(() => String(route.params.slug))
const project = computed(() => bySlug(slug.value))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: t('project.notFound'), fatal: true })
}

const neighbours = computed(() => findNeighbours(slug.value))

usePageSeo({
  title: () => `${project.value?.title ?? t('nav.projects')} — ${t('site.name')}`,
  description: () => project.value?.summary ?? '',
  path: () => `/project/${slug.value}`,
  image: () => `/assets/img/og/${slug.value}.jpg`,
  imageAlt: () => `${project.value?.title ?? t('nav.projects')} — ${t('site.name')}`,
  type: 'article',
  jsonLd: () => {
    if (!project.value) return []
    return [
      projectNode(locale.value, project.value),
      breadcrumbNode(locale.value, [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.projects'), path: '/projects' },
        { name: project.value.title, path: `/project/${project.value.slug}` }
      ])
    ]
  }
})
</script>

<template>
  <div v-if="project">
    <PageHead
      :eyebrow="project.type"
      :lead="project.summary"
      :crumb="{ label: t('project.crumb'), to: localePath('/projects') }"
    >
      <template #title>{{ project.title }}</template>
      <div class="chip-row mt-3">
        <span class="chip chip-solid">{{ project.categoryLabel }}</span>
        <span v-for="tag in project.tags" :key="tag" class="chip">{{ tag }}</span>
      </div>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="detail-hero reveal">
          <img :src="project.hero.src" :alt="project.hero.alt" width="1920" height="1080">
        </div>

        <div class="row g-4 mt-4">
          <div class="col-lg-7">
            <div class="panel h-100">
              <p class="eyebrow">{{ t('project.what') }}</p>
              <h2 class="h5 mb-3">{{ project.title }}</h2>
              <ul class="bullet-list cols">
                <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
              </ul>
            </div>
          </div>
          <div class="col-lg-5">
            <div class="panel h-100">
              <p class="eyebrow">{{ t('project.glance') }}</p>
              <div class="fact-grid">
                <div v-for="fact in project.facts" :key="fact.label" class="fact">
                  <span>{{ fact.label }}</span><b>{{ fact.value }}</b>
                </div>
              </div>
              <p v-if="project.note" class="small mt-3 mb-0 text-dim">{{ project.note }}</p>
            </div>
          </div>
        </div>

        <div v-if="project.testimonial" class="mt-5">
          <div class="row">
            <div class="col-lg-9">
              <div class="panel reveal">
                <p class="eyebrow">{{ t('project.quote.eyebrow') }}</p>
                <p v-if="project.testimonial.placeholder" class="quote-sample">
                  <i class="bi bi-exclamation-circle" aria-hidden="true" />
                  <span>{{ t('project.quote.sample') }}</span>
                </p>
                <blockquote class="quote-block mb-0 ps-3">
                  {{ project.testimonial.quote }}
                </blockquote>
                <p class="quote-by mb-0">
                  <span class="quote-name">{{ project.testimonial.name }}</span>
                  <span class="quote-role">{{ project.testimonial.role }}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-5">
          <p class="eyebrow">{{ t('project.screens') }}</p>
          <h2 class="section-title screens-title">{{ t('project.inside', { title: project.title }) }}</h2>
          <div class="gallery mt-3">
            <figure v-for="(shot, index) in project.shots" :key="shot.src">
              <button type="button" :aria-label="t('a11y.openShot', { caption: shot.caption })" @click="openLightbox(project.shots, index)">
                <img :src="shot.src" :alt="shot.alt" loading="lazy" width="1920" height="1080">
              </button>
              <figcaption>{{ shot.caption }}</figcaption>
            </figure>
          </div>
        </div>

        <nav v-if="neighbours" class="pager" :aria-label="t('a11y.projectNav')">
          <NuxtLink :to="localePath(`/project/${neighbours.previous.slug}`)">
            <i class="bi bi-chevron-left" />
            <span><small>{{ t('project.previous') }}</small>{{ neighbours.previous.title }}</span>
          </NuxtLink>
          <NuxtLink :to="localePath('/projects')">
            <span><small>{{ t('project.all') }}</small>{{ t('project.backToList') }}</span>
            <i class="bi bi-grid" />
          </NuxtLink>
          <NuxtLink :to="localePath(`/project/${neighbours.next.slug}`)">
            <span class="text-end"><small>{{ t('project.next') }}</small>{{ neighbours.next.title }}</span>
            <i class="bi bi-chevron-right" />
          </NuxtLink>
        </nav>
      </div>
    </section>
  </div>
</template>
