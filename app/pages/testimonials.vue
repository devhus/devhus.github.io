<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { all, samples } = useTestimonials()
const { bySlug } = useLocalizedProjects()

// No Review structured data on this page: the quotes are samples until the
// clients' own words replace them, and markup that tells Google otherwise would
// be a claim the page cannot back.
usePageSeo({
  title: () => t('testimonials.seoTitle'),
  description: () => t('testimonials.seoDescription'),
  path: '/testimonials',
  imageAlt: () => `${t('testimonials.eyebrow')} — ${t('site.name')}`,
  jsonLd: () => [
    webPageNode({
      locale: locale.value,
      path: '/testimonials',
      name: `${t('testimonials.eyebrow')} — ${t('site.name')}`,
      description: t('testimonials.seoDescription')
    }),
    breadcrumbNode(locale.value, [
      { name: t('nav.home'), path: '/' },
      { name: t('nav.testimonials'), path: '/testimonials' }
    ])
  ]
})

/**
 * Two letters for the round badge beside the name. A record can carry its own,
 * for a name whose initials would not read as letters on a badge.
 */
const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('')

const projectTitle = (slug?: string) => (slug ? bySlug(slug)?.title : undefined)
</script>

<template>
  <div>
    <PageHead :eyebrow="t('testimonials.eyebrow')" :lead="t('testimonials.lead')">
      <template #title>
        {{ t('testimonials.titleLead') }} <span class="script">{{ t('testimonials.titleScript') }}</span>
      </template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <p v-if="samples" class="sample-notice">
          <i class="bi bi-exclamation-circle" aria-hidden="true" />
          <span>{{ t('testimonials.sampleNotice') }}</span>
        </p>

        <div class="row g-4">
          <div v-for="item in all" :key="item.id" class="col-lg-4 col-md-6">
            <figure class="testimonial-card reveal">
              <span v-if="item.placeholder" class="chip chip-sample">{{ t('testimonials.sample') }}</span>
              <blockquote class="quote-block">{{ item.quote }}</blockquote>
              <figcaption class="testimonial-by">
                <span class="testimonial-avatar" aria-hidden="true">{{ item.initials ?? initialsOf(item.name) }}</span>
                <span class="testimonial-who">
                  <span class="quote-name">{{ item.name }}</span>
                  <span class="quote-role">{{ item.role }}<template v-if="item.company"> · {{ item.company }}</template></span>
                </span>
              </figcaption>
              <NuxtLink
                v-if="item.projectSlug && projectTitle(item.projectSlug)"
                class="card-link"
                :to="localePath(`/project/${item.projectSlug}`)"
              >
                {{ t('testimonials.projectLink', { title: projectTitle(item.projectSlug) }) }}
                <i class="bi bi-arrow-right" aria-hidden="true" />
              </NuxtLink>
            </figure>
          </div>
        </div>

        <div class="testimonials-foot">
          <p class="copy-sm mb-0 text-dim">{{ t('testimonials.foot') }}</p>
          <NuxtLink class="btn-ghost" :to="localePath('/projects')">
            <i class="bi bi-grid" aria-hidden="true" /> {{ t('testimonials.allProjects') }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
