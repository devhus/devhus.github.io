<script setup lang="ts">
import { formatTitle } from '~/data/site'
import { alsoComfortableWith, skillGroups } from '~/data/skills'

const title = 'Skills'
const description =
  'A balanced toolkit across backend, frontend, desktop and design, every piece of it shipped in a project you can open.'

useSeoMeta({
  title: formatTitle(title),
  description,
  ogTitle: `${title} — Hossam Hassan`,
  ogDescription: description
})

const habits = [
  'Read the data model before writing the screen.',
  'Leave the codebase easier to open than I found it.',
  'Ship something the client can click, then refine.'
]
</script>

<template>
  <div>
    <PageHead eyebrow="My skills" :lead="description">
      <template #title>Technologies I <span class="script">work with</span></template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="row g-4">
          <div class="col-lg-8">
            <div v-for="group in skillGroups" :key="group.title" class="skill-group">
              <h3>{{ group.title }}</h3>
              <div class="skill-grid">
                <div v-for="skill in group.skills" :key="skill.name" class="skill-tile">
                  <i class="bi" :class="skill.icon" /><span>{{ skill.name }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="panel reveal">
              <p class="eyebrow">How I work</p>
              <h2 class="h5 mb-3">Three habits</h2>
              <ul class="bullet-list">
                <li v-for="habit in habits" :key="habit">{{ habit }}</li>
              </ul>
            </div>
            <div class="panel mt-4 reveal">
              <p class="eyebrow">Also comfortable with</p>
              <div class="chip-row mb-0">
                <span v-for="item in alsoComfortableWith" :key="item" class="chip">{{ item }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
