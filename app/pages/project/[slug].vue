<script setup lang="ts">
import { getProject, getProjectNeighbours } from '~/data/projects'
import { formatTitle } from '~/data/site'

const route = useRoute()
const { open: openLightbox } = useLightbox()

const slug = computed(() => String(route.params.slug))
const project = computed(() => getProject(slug.value))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const neighbours = computed(() => getProjectNeighbours(slug.value))

useSeoMeta({
  title: () => formatTitle(project.value?.title),
  description: () => project.value?.summary ?? '',
  ogTitle: () => `${project.value?.title ?? 'Project'} — Hossam Hassan`,
  ogDescription: () => project.value?.summary ?? '',
  ogImage: () => project.value?.hero.src ?? '/assets/img/art-hero-samurai.jpg'
})
</script>

<template>
  <div v-if="project">
    <PageHead
      :eyebrow="project.type"
      :lead="project.summary"
      :crumb="{ label: 'Back to projects', to: '/projects' }"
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
              <p class="eyebrow">What it does</p>
              <h2 class="h5 mb-3">{{ project.title }}</h2>
              <ul class="bullet-list cols">
                <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
              </ul>
            </div>
          </div>
          <div class="col-lg-5">
            <div class="panel h-100">
              <p class="eyebrow">At a glance</p>
              <div class="fact-grid">
                <div v-for="fact in project.facts" :key="fact.label" class="fact">
                  <span>{{ fact.label }}</span><b>{{ fact.value }}</b>
                </div>
              </div>
              <p v-if="project.note" class="small mt-3 mb-0 text-dim">{{ project.note }}</p>
            </div>
          </div>
        </div>

        <div class="mt-5">
          <p class="eyebrow">Screens</p>
          <h2 class="section-title screens-title">Inside {{ project.title }}</h2>
          <div class="gallery mt-3">
            <figure v-for="shot in project.shots" :key="shot.src">
              <button type="button" :aria-label="`Open screenshot: ${shot.caption}`" @click="openLightbox(shot)">
                <img :src="shot.src" :alt="shot.alt" loading="lazy" width="1920" height="1080">
              </button>
              <figcaption>{{ shot.caption }}</figcaption>
            </figure>
          </div>
        </div>

        <nav v-if="neighbours" class="pager" aria-label="Project navigation">
          <NuxtLink :to="`/project/${neighbours.previous.slug}`">
            <i class="bi bi-chevron-left" />
            <span><small>Previous project</small>{{ neighbours.previous.title }}</span>
          </NuxtLink>
          <NuxtLink to="/projects">
            <span><small>All projects</small>Back to the list</span>
            <i class="bi bi-grid" />
          </NuxtLink>
          <NuxtLink :to="`/project/${neighbours.next.slug}`">
            <span class="text-end"><small>Next project</small>{{ neighbours.next.title }}</span>
            <i class="bi bi-chevron-right" />
          </NuxtLink>
        </nav>
      </div>
    </section>
  </div>
</template>
