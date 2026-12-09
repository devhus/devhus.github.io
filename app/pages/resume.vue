<script setup lang="ts">
import { currentRole, languages, roles } from '~/data/resume'
import { toolbox } from '~/data/skills'
import { site, formatTitle } from '~/data/site'

const title = 'Resume'
const description =
  "It's time to dive deep into my professional life. Five teams since 2013, currently a full stack developer at SpiderBees."

useSeoMeta({
  title: formatTitle(title),
  description,
  ogTitle: `${title} — Hossam Hassan`,
  ogDescription: description
})
</script>

<template>
  <div>
    <PageHead eyebrow="Resume" :lead="description">
      <template #title>Career <span class="script">journey</span></template>
      <div class="hero-actions">
        <a class="btn-glow" :href="site.cvPath" download><i class="bi bi-download" /> Download my CV</a>
        <NuxtLink class="btn-ghost" to="/contact"><i class="bi bi-envelope" /> Contact me</NuxtLink>
      </div>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="row g-5">
          <div class="col-lg-7">
            <p class="eyebrow">Experience</p>
            <h2 class="section-title story-title--sm">Where I've worked</h2>
            <div v-for="role in roles" :key="role.company" class="role-card reveal">
              <img
                class="role-logo"
                :src="role.logo"
                :alt="`${role.company} logo`"
                width="52"
                height="52"
                loading="lazy"
              >
              <div>
                <h4>{{ role.company }}</h4>
                <div class="when">{{ role.period }}</div>
                <div class="where">{{ role.title }}</div>
                <NuxtLink v-if="role.project" class="small text-accent" :to="role.project.to">
                  {{ role.project.label }} <i class="bi bi-arrow-right" />
                </NuxtLink>
              </div>
            </div>
          </div>

          <div class="col-lg-5">
            <div class="panel reveal">
              <p class="eyebrow">Currently</p>
              <h2 class="h5 mb-1">{{ currentRole.title }}</h2>
              <p class="copy-sm mb-3">{{ currentRole.company }} &middot; {{ currentRole.period }}</p>
              <p class="copy-sm">{{ currentRole.summary }}</p>
              <NuxtLink class="btn-ghost" :to="currentRole.link.to">
                {{ currentRole.link.label }} <i class="bi bi-arrow-right" />
              </NuxtLink>
            </div>
            <div class="panel mt-4 reveal">
              <p class="eyebrow">Toolbox</p>
              <div class="chip-row mb-0">
                <span v-for="tool in toolbox" :key="tool" class="chip">{{ tool }}</span>
              </div>
            </div>
            <div class="panel mt-4 reveal">
              <p class="eyebrow">Languages</p>
              <p class="copy-sm mb-0">{{ languages }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
