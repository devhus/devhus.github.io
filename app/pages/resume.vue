<script setup lang="ts">
import { roles } from '~/data/resume'
import { toolbox } from '~/data/skills'
import { site } from '~/data/site'

const { t, locale } = useI18n()
const localePath = useLocalePath()

usePageSeo({
  title: () => t('resume.seoTitle'),
  description: () => t('resume.seoDescription'),
  path: '/resume',
  imageAlt: () => `${t('site.name')}, ${t('site.role')}`,
  jsonLd: () => [
    webPageNode({
      locale: locale.value,
      path: '/resume',
      name: `${t('resume.eyebrow')} — ${t('site.name')}`,
      description: t('resume.seoDescription')
    }),
    breadcrumbNode(locale.value, [
      { name: t('nav.home'), path: '/' },
      { name: t('nav.resume'), path: '/resume' }
    ])
  ]
})
</script>

<template>
  <div>
    <PageHead :eyebrow="t('resume.eyebrow')" :lead="t('resume.lead')">
      <template #title>{{ t('resume.titleLead') }} <span class="script">{{ t('resume.titleScript') }}</span></template>
      <div class="hero-actions">
        <a class="btn-glow" :href="site.cvPath" download><i class="bi bi-download" /> {{ t('resume.downloadCv') }}</a>
        <NuxtLink class="btn-ghost" :to="localePath('/contact')">
          <i class="bi bi-envelope" /> {{ t('resume.contact') }}
        </NuxtLink>
      </div>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="row g-5">
          <div class="col-lg-7">
            <p class="eyebrow">{{ t('resume.experience') }}</p>
            <h2 class="section-title story-title--sm">{{ t('resume.where') }}</h2>
            <div v-for="role in roles" :key="role.key" class="role-card reveal">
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
                <div class="when">{{ t(`resume.roles.${role.key}.period`) }}</div>
                <div class="where">{{ t(`resume.roles.${role.key}.title`) }}</div>
                <NuxtLink v-if="role.projectSlug" class="small text-accent" :to="localePath(`/project/${role.projectSlug}`)">
                  {{ t(`resume.roles.${role.key}.project`) }} <i class="bi bi-arrow-right" />
                </NuxtLink>
              </div>
            </div>
          </div>

          <div class="col-lg-5">
            <div class="panel reveal">
              <p class="eyebrow">{{ t('resume.currently') }}</p>
              <h2 class="h5 mb-1">{{ t('resume.current.title') }}</h2>
              <p class="copy-sm mb-3">{{ t('resume.current.company') }} &middot; {{ t('resume.current.period') }}</p>
              <p class="copy-sm">{{ t('resume.current.summary') }}</p>
              <NuxtLink class="btn-ghost" :to="localePath('/project/spidercrm')">
                {{ t('resume.current.link') }} <i class="bi bi-arrow-right" />
              </NuxtLink>
            </div>
            <div class="panel mt-4 reveal">
              <p class="eyebrow">{{ t('resume.toolbox') }}</p>
              <div class="chip-row mb-0">
                <span v-for="tool in toolbox" :key="tool" class="chip">{{ tool }}</span>
              </div>
            </div>
            <div class="panel mt-4 reveal">
              <p class="eyebrow">{{ t('resume.languages') }}</p>
              <ul class="language-list copy-sm mb-0">
                <li>{{ t('resume.languageList.arabic') }}</li>
                <li>{{ t('resume.languageList.english') }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
