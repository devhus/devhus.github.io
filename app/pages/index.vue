<script setup lang="ts">
import { skillHighlights, toolbox, skillsCount } from '~/data/skills'
import { site } from '~/data/site'
import { projects } from '~/data/projects'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { featured } = useLocalizedProjects()

usePageSeo({
  description: () => t('home.seoDescription'),
  imageAlt: () => `${t('site.name')}, ${t('site.role')}`,
  jsonLd: () => [webSiteNode(t), personNode(t, locale.value)]
})

const stats = computed(() => {
  const years = +(new Date().getFullYear()) - 2013;
  const projectsCount = projects.length;
  return [
    { value: `${years}+`, key: 'years' },
    { value: projectsCount, key: 'projects' },
    { value: skillsCount, key: 'technologies' },
    { value: '100%', key: 'dedication' }
  ];
})
</script>

<template>
  <div>
    <section class="hero">
      <div class="hero-art" aria-hidden="true" />
      <span class="hero-kanji" aria-hidden="true">より良いコード、より良い未来を</span>
      <div class="shell">
        <div class="row g-5 align-items-center">
          <div class="col-lg-7">
            <p class="eyebrow">{{ t('home.eyebrow') }}</p>
            <h1 class="hero-name">{{ t('home.firstName') }}<br><span class="grad">{{ t('home.lastName') }}</span></h1>
            <p class="hero-role">{{ t('site.role') }}</p>
            <p class="hero-copy">{{ t('home.copy') }}</p>
            <div class="hero-actions">
              <NuxtLink class="btn-glow" :to="localePath('/projects')">
                <i class="bi bi-code-slash" /> {{ t('home.viewProjects') }}
              </NuxtLink>
              <a class="btn-ghost" :href="site.cvPath" download><i class="bi bi-download" /> {{ t('home.downloadCv')
              }}</a>
            </div>
            <img
              class="hero-portrait"
              src="/assets/img/hero-hossam-phone.jpg"
              alt="Hossam Hassan, full stack developer"
              width="1000"
              height="1250"
              fetchpriority="high"
            >
          </div>
          <div class="col-lg-5 d-none d-lg-block">
            <div class="code-card">
              <div class="dots"><span /><span /><span /></div>
              <div><span class="c-key">const</span> build = <span class="c-key">async</span> () =&gt; {</div>
              <div>&nbsp;&nbsp;<span class="c-key">return</span> {</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;cleanCode: <span class="c-str">true</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;performance: <span class="c-str">'high'</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;userExperience: <span class="c-str">'great'</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;passion: <span class="c-str">true</span></div>
              <div>&nbsp;&nbsp;};</div>
              <div>};</div>
              <div class="c-com">// Code sharp as a blade. Focus of a samurai.</div>
            </div>
          </div>
        </div>
        <div class="stat-row reveal">
          <div v-for="stat in stats" :key="stat.key" class="stat">
            <!-- dir="ltr" keeps "13+" reading 13+ instead of flipping to +13 in the RTL bidi order. -->
            <b><span class="grad" dir="ltr">{{ stat.value }}</span></b><span>{{ t(`home.stats.${stat.key}`) }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="shell">
        <div class="row g-5 align-items-center">
          <div class="col-lg-6">
            <div class="art-band art-band--torii art-band--tall reveal d-flex align-items-center">
              <div class="art-band-content">
                <div class="code-card">
                  <div class="c-com">// Hello, world!</div>
                  <div><span class="c-key">I'm</span> Hossam Hassan</div>
                  <div>Full-Stack &amp; <span class="c-key">Cross-Platform</span> Developer</div>
                  <div>Always on the path, the way of the <span class="c-key">Clean Code</span>.</div>
                  <div class="c-com">&gt;_</div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <p class="eyebrow">{{ t('home.about.eyebrow') }}</p>
            <h2 class="section-title">
              {{ t('home.about.titleLead') }}<br><span class="grad">{{ t('home.about.titleScript') }}</span>
            </h2>
            <p>{{ t('home.about.p1') }}</p>
            <p>{{ t('home.about.p2') }}</p>
            <blockquote class="quote-block mt-4 mb-4 ps-3">
              {{ t('home.about.quote') }}
            </blockquote>
            <NuxtLink class="btn-ghost" :to="localePath('/about')">
              {{ t('home.about.more') }} <i class="bi bi-arrow-right" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section page-band">
      <div class="shell">
        <div class="section-head reveal">
          <div>
            <p class="eyebrow">{{ t('home.skills.eyebrow') }}</p>
            <h2 class="section-title">
              {{ t('home.skills.titleLead') }} <span class="grad">{{ t('home.skills.titleScript') }}</span>
            </h2>
          </div>
          <NuxtLink class="head-link" :to="localePath('/skills')">
            {{ t('home.skills.link') }} <i class="bi bi-arrow-right" />
          </NuxtLink>
        </div>
        <p class="reveal max-w-prose">{{ t('home.skills.copy') }}</p>
        <div class="skill-grid reveal mt-4">
          <div v-for="skill in skillHighlights" :key="skill.name" class="skill-tile">
            <i class="bi" :class="skill.icon" /><span>{{ skill.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="shell">
        <div class="section-head reveal">
          <div>
            <p class="eyebrow">{{ t('home.projects.eyebrow') }}</p>
            <h2 class="section-title">
              {{ t('home.projects.titleLead') }} <span class="grad">{{ t('home.projects.titleScript') }}</span>
            </h2>
          </div>
          <NuxtLink class="head-link" :to="localePath('/projects')">
            {{ t('home.projects.link') }} <i class="bi bi-arrow-right" />
          </NuxtLink>
        </div>
        <div class="row g-4 mt-2">
          <ProjectCard v-for="project in featured" :key="project.slug" :project="project" />
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
