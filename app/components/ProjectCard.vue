<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{
  project: Project
  hidden?: boolean
}>()
</script>

<template>
  <div
    class="col-md-6 col-xl-4 project-item reveal"
    :class="{ 'is-hidden': hidden }"
    :data-cats="project.categories.join(' ')"
  >
    <article class="project-card">
      <NuxtLink class="thumb" :to="`/project/${project.slug}`" :aria-label="`Open ${project.title}`">
        <img
          :src="project.thumbnail.src"
          :alt="project.thumbnail.alt"
          loading="lazy"
          width="1920"
          height="1080"
        >
      </NuxtLink>
      <div class="project-body">
        <h3><NuxtLink :to="`/project/${project.slug}`">{{ project.title }}</NuxtLink></h3>
        <p>{{ project.summary }}</p>
        <div class="chip-row">
          <span class="chip chip-solid">{{ project.type }}</span>
          <span v-for="tag in project.tags" :key="tag" class="chip">{{ tag }}</span>
        </div>
        <NuxtLink class="card-link" :to="`/project/${project.slug}`">
          <span>View Project</span><i class="bi bi-arrow-right" />
        </NuxtLink>
      </div>
    </article>
  </div>
</template>
