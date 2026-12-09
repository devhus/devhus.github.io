<script setup lang="ts">
import { alsoComfortableWith, skillGroups } from '~/data/skills'

const { t, locale } = useI18n()

usePageSeo({
  title: () => t('skills.seoTitle'),
  description: () => t('skills.seoDescription'),
  path: '/skills',
  imageAlt: () => `${t('site.name')}, ${t('site.role')}`,
  jsonLd: () => [
    webPageNode({
      locale: locale.value,
      path: '/skills',
      name: `${t('skills.eyebrow')} — ${t('site.name')}`,
      description: t('skills.seoDescription')
    }),
    breadcrumbNode(locale.value, [
      { name: t('nav.home'), path: '/' },
      { name: t('nav.skills'), path: '/skills' }
    ])
  ]
})

const habits = ['read', 'leave', 'ship']
</script>

<template>
  <div>
    <PageHead :eyebrow="t('skills.eyebrow')" :lead="t('skills.lead')">
      <template #title>{{ t('skills.titleLead') }} <span class="script">{{ t('skills.titleScript') }}</span></template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="row g-4">
          <div class="col-lg-8">
            <div
              v-for="group in skillGroups"
              :key="group.key"
              class="skill-group"
              :class="{ 'skill-group--ai': group.key === 'ai' }"
            >
              <h3>{{ t(`skills.groups.${group.key}`) }}</h3>
              <p v-if="group.blurbKey" class="skill-group-blurb">{{ t(group.blurbKey) }}</p>
              <div class="skill-grid">
                <div v-for="skill in group.skills" :key="skill.name" class="skill-tile">
                  <i class="bi" :class="skill.icon" /><span>{{ skill.name }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-4">
            <div class="panel reveal">
              <p class="eyebrow">{{ t('skills.habits.eyebrow') }}</p>
              <h2 class="h5 mb-3">{{ t('skills.habits.title') }}</h2>
              <ul class="bullet-list">
                <li v-for="habit in habits" :key="habit">{{ t(`skills.habits.${habit}`) }}</li>
              </ul>
            </div>
            <div class="panel mt-4 reveal">
              <p class="eyebrow">{{ t('skills.also.eyebrow') }}</p>
              <div class="chip-row mb-0">
                <span v-for="item in alsoComfortableWith" :key="item" class="chip">{{ t(`skills.also.${item}`) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
