<script setup lang="ts">
import { projects } from '~/data/projects';
import { roles } from '~/data/resume';

const { t, locale } = useI18n()
const localePath = useLocalePath()

usePageSeo({
  title: () => t('about.seoTitle'),
  description: () => t('about.seoDescription'),
  path: '/about',
  imageAlt: () => `${t('site.name')}, ${t('site.role')}`,
  jsonLd: () => [
    webPageNode({
      locale: locale.value,
      path: '/about',
      type: 'ProfilePage',
      name: `${t('about.eyebrow')} — ${t('site.name')}`,
      description: t('about.seoDescription')
    }),
    breadcrumbNode(locale.value, [
      { name: t('nav.home'), path: '/' },
      { name: t('nav.about'), path: '/about' }
    ])
  ]
})

const facts = [
  { label: 'based', value: 'basedValue' },
  { label: 'focus', value: 'focusValue' },
  { label: 'since', value: 'sinceValue' },
  { label: 'projects', value: projects.length }
]

const principles = [
  { icon: 'bi-code-slash', key: 'clean' },
  { icon: 'bi-lightning-charge', key: 'performance' },
  { icon: 'bi-bezier2', key: 'design' },
  { icon: 'bi-people', key: 'outcome' }
]

const services = [
  { icon: 'bi-window-stack', key: 'web' },
  { icon: 'bi-display', key: 'desktop' },
  { icon: 'bi-controller', key: 'games' },
  { icon: 'bi-diagram-3', key: 'apis' }
]
</script>

<template>
  <div>
    <PageHead :eyebrow="t('about.eyebrow')" :lead="t('about.lead')">
      <template #title>{{ t('about.titleLead') }} <span class="script">{{ t('about.titleScript') }}</span></template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="row g-5 align-items-center">
          <div class="col-lg-7">
            <p class="eyebrow">{{ t('about.name.eyebrow') }}</p>
            <h2 class="section-title story-title">
              {{ t('about.name.titleLead') }} <span class="grad">{{ t('about.name.titleScript') }}</span>
            </h2>
            <p>{{ t('about.name.p1') }}</p>
            <p>{{ t('about.name.p2') }}</p>
            <blockquote class="quote-block mt-4 mb-0 ps-3">
              <span class="quote-line">{{ t('about.name.quote') }}</span><span class="script quote-sign"> {{
                t('about.name.quoteSign') }}</span>
            </blockquote>
          </div>
          <div class="col-lg-5">
            <div class="name-card reveal">
              <span class="name-card-kanji" aria-hidden="true">侍</span>
              <span class="name-card-rule" aria-hidden="true" />
              <p class="name-card-arabic" lang="ar" dir="rtl">حسام</p>
              <p class="name-card-latin">{{ t('about.name.latin') }}</p>
              <p class="name-card-gloss">{{ t('about.name.gloss') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="shell">
        <div class="row g-5">
          <div class="col-lg-4">
            <div class="portrait-card reveal">
              <img src="/assets/img/hero-hossam-phone.jpg" alt="Hossam Hassan" width="538" height="575"
                style=" object-fit: cover; ">
              <div class="portrait-card-label">
                <div class="portrait-card-name">{{ t('site.name') }}</div>
                <div class="portrait-card-role">devhus</div>
              </div>
            </div>
            <div class="fact-grid mt-4">
              <div v-for="fact in facts" :key="fact.label" class="fact">
                <span>{{ t(`about.facts.${fact.label}`) }}</span>
                <b v-if="typeof fact.value == 'string'">{{ t(`about.facts.${fact.value}`) }}</b>
                <b v-if="typeof fact.value == 'number'">{{ fact.value }}</b>
              </div>
            </div>
          </div>
          <div class="col-lg-8">
            <p class="eyebrow">{{ t('about.story.eyebrow') }}</p>
            <h2 class="section-title story-title">{{ t('about.story.title') }}</h2>
            <p>{{ t('about.story.p1') }}</p>
            <p>{{ t('about.story.p2') }}</p>
            <p>{{ t('about.story.p3') }}</p>
            <p>{{ t('about.story.p4') }}</p>
            <div class="row g-3 mt-4">
              <div v-for="principle in principles" :key="principle.key" class="col-sm-6">
                <div class="panel panel--tight h-100">
                  <i class="bi accent-icon" :class="principle.icon" />
                  <h3 class="h6 mt-2 mb-1">{{ t(`about.principles.${principle.key}.title`) }}</h3>
                  <p class="copy-xs mb-0">{{ t(`about.principles.${principle.key}.copy`) }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="shell">
        <div class="row g-5">
          <div class="col-lg-5">
            <p class="eyebrow">{{ t('about.career.eyebrow') }}</p>
            <h2 class="section-title story-title">
              {{ t('about.career.titleLead') }} <span class="grad">{{ t('about.career.titleScript') }}</span>
            </h2>
            <p>
              {{ t('about.career.copyBefore') }}
              <NuxtLink :to="localePath('/resume')">{{ t('about.career.link') }}</NuxtLink>{{
                t('about.career.copyAfter') }}
            </p>
            <div class="timeline mt-4">
              <div v-for="role in roles" :key="role.key" class="tl-item">
                <h4>{{ role.company }}</h4>
                <div class="tl-meta">{{ t(`resume.roles.${role.key}.title`) }}</div>
                <p style=" white-space: pre-line; ">{{ t(`resume.roles.${role.key}.period`) }}</p>
              </div>
            </div>
          </div>
          <div class="col-lg-7">
            <div class="art-band art-band--torii reveal art-band--full" />
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="shell">
        <p class="eyebrow">{{ t('about.services.eyebrow') }}</p>
        <h2 class="section-title story-title">
          {{ t('about.services.titleLead') }} <span class="grad">{{ t('about.services.titleScript') }}</span>
        </h2>
        <div class="row g-4 mt-2">
          <div v-for="service in services" :key="service.key" class="col-md-6 col-xl-3">
            <div class="panel h-100 reveal">
              <i class="bi accent-icon accent-icon--lg" :class="service.icon" />
              <h3 class="h6 mt-3">{{ t(`about.services.${service.key}.title`) }}</h3>
              <p class="copy-sm mb-0">{{ t(`about.services.${service.key}.copy`) }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
<style scoped lang="scss">
// The name story on the About page: the sword, the samurai, and the card that
// holds the name in its own script.

.name-card {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  border: 1px solid var(--line-strong);
  background:
    radial-gradient(115% 85% at 82% 4%, rgba(168, 85, 247, .24), transparent 60%),
    linear-gradient(165deg, rgba(24, 15, 42, .94), rgba(8, 4, 17, .97));
  box-shadow: var(--shadow);
  padding: 42px 32px 36px;
  text-align: center;
}

.name-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url('/assets/img/art-about-torii.webp');
  background-size: cover;
  background-position: center 28%;
  opacity: .14;
  -webkit-mask-image: linear-gradient(180deg, #000, transparent 78%);
  mask-image: linear-gradient(180deg, #000, transparent 78%);
  pointer-events: none;
}

.name-card>* {
  position: relative;
  z-index: 1;
}

.name-card-kanji {
  display: block;
  font-size: clamp(4.2rem, 8.5vw, 5.6rem);
  line-height: 1;
  background: linear-gradient(150deg, #f8f1ff 0%, #c084fc 46%, #7c3aed 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 12px 28px rgba(168, 85, 247, .4));
}

.name-card-rule {
  display: block;
  width: 54px;
  height: 1px;
  margin: 22px auto 20px;
  background: linear-gradient(90deg, transparent, var(--purple-light), transparent);
}

.name-card-arabic {
  font-size: 1.85rem;
  line-height: 1.5;
  color: #f4ecff;
  margin: 0;
}

.name-card-latin {
  font-size: 11.5px;
  letter-spacing: .38em;
  text-indent: .38em;
  text-transform: uppercase;
  color: var(--purple-light);
  margin: 10px 0 0;
}

.name-card-gloss {
  font-size: 13.5px;
  color: #b3a9c8;
  margin: 8px 0 0;
}

@media (max-width: 575.98px) {
  .name-card {
    padding: 32px 22px 28px;
  }
}
</style>
