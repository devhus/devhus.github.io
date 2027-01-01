<script setup lang="ts">
import { site } from '~/data/site'

const { t, locale } = useI18n()
const { data, refresh, loading, ownRepos, forkCount } = useGithubActivity()
const { streaks } = useGithubStreaks()

usePageSeo({
  title: () => t('github.seoTitle'),
  description: () => t('github.seoDescription'),
  path: '/github',
  imageAlt: () => `${t('nav.github')} — ${t('site.name')}`,
  jsonLd: () => [
    webPageNode({
      locale: locale.value,
      path: '/github',
      name: `${t('github.eyebrow')} — ${t('site.name')}`,
      description: t('github.seoDescription')
    }),
    breadcrumbNode(locale.value, [
      { name: t('nav.home'), path: '/' },
      { name: t('nav.github'), path: '/github' }
    ])
  ]
})

const profile = computed(() => data.value?.profile ?? null)
const events = computed(() => data.value?.events ?? [])
const repos = computed(() => data.value?.repos ?? [])
const fetchedAt = computed(() => data.value?.fetchedAt ?? 0)

const profileUrl = `https://github.com/${site.githubUser}`

/* ---------------- numbers ---------------- */

const languages = computed(() => {
  const counts = new Map<string, number>()
  for (const repo of repos.value) {
    if (!repo.language) continue
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1)
  }

  const total = [...counts.values()].reduce((sum, count) => sum + count, 0) || 1

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count, percent: Math.round((count / total) * 100) }))
})

const stats = computed(() => {
  if (!profile.value) return []
  return [
    { key: 'repos', value: String(profile.value.publicRepos) },
    { key: 'followers', value: String(profile.value.followers) },
    { key: 'languages', value: String(languages.value.length) },
    { key: 'since', value: profile.value.since }
  ]
})

/* ---------------- dates ---------------- */

// GitHub's own colours for the language dots.
const LANGUAGE_COLOURS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  PHP: '#4F5D95',
  Vue: '#41b883',
  'C#': '#178600',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Python: '#3572A5',
  Shell: '#89e051',
  Dart: '#00B4AB',
  Blade: '#f7523f'
}

const languageColour = (name: string) => LANGUAGE_COLOURS[name] ?? 'var(--purple-light)'

const shortDate = (iso: string | number) =>
  new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(new Date(iso))

// Relative times are computed in the browser only: a prerendered "2 hours ago"
// would be wrong by the time anyone reads it.
const relative = (iso: string | number) => {
  const diff = new Date(iso).getTime() - Date.now()
  const steps: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ['year', 31_536_000_000],
    ['month', 2_592_000_000],
    ['week', 604_800_000],
    ['day', 86_400_000],
    ['hour', 3_600_000],
    ['minute', 60_000]
  ]

  const formatter = new Intl.RelativeTimeFormat(locale.value === 'ar' ? 'ar' : 'en', { numeric: 'auto' })

  for (const [unit, ms] of steps) {
    if (Math.abs(diff) >= ms) return formatter.format(Math.round(diff / ms), unit)
  }
  return formatter.format(0, 'minute')
}

/* ---------------- streaks ---------------- */

// The digits follow the page's language, so an Arabic reader sees Arabic
// numerals in the figures and in the dates under them.
const figureFormat = computed(() => new Intl.NumberFormat(locale.value === 'ar' ? 'ar-EG' : 'en-US'))
const count = (value: number) => figureFormat.value.format(value)

const dayWord = (days: number) =>
  days === 1 ? t('github.streak.day') : t('github.streak.days')

const streakFigures = computed(() => {
  const snapshot = streaks.value
  if (!snapshot) return []

  const current = snapshot.current
  const longest = snapshot.longest

  return [
    {
      key: 'current',
      value: count(current.days),
      unit: dayWord(current.days),
      label: t('github.streak.current'),
      sub: current.days
        ? t('github.streak.currentSub', { from: shortDate(current.start) })
        : t('github.streak.none')
    },
    {
      key: 'longest',
      value: count(longest.days),
      unit: dayWord(longest.days),
      label: t('github.streak.longest'),
      sub: longest.days
        ? t('github.streak.spanSub', { from: shortDate(longest.start), to: shortDate(longest.end) })
        : t('github.streak.none')
    },
    {
      key: 'total',
      value: count(snapshot.total),
      unit: '',
      label: t('github.streak.total'),
      sub: snapshot.since
        ? t('github.streak.totalSub', { from: shortDate(snapshot.since) })
        : ''
    }
  ]
})

const heatCells = computed(() => (streaks.value?.weeks ?? []).flat())

const heatStrip = ref<HTMLElement | null>(null)

// A year of weeks is wider than a phone. The recent ones are the ones worth
// seeing, so the strip opens at its right-hand end.
onMounted(() => {
  const strip = heatStrip.value
  if (strip) strip.scrollLeft = strip.scrollWidth
})

const heatTitle = (day: { date: string; count: number }) =>
  `${count(day.count)} · ${day.date}`

/* ---------------- activity ---------------- */

const KIND_ICONS: Record<string, string> = {
  commit: 'bi-git',
  pullRequest: 'bi-arrow-left-right',
  other: 'bi-record-circle'
}

const kindIcon = (kind: string) => KIND_ICONS[kind] ?? KIND_ICONS.other
</script>

<template>
  <div>
    <PageHead :eyebrow="t('github.eyebrow')" :lead="t('github.lead')">
      <template #title>
        {{ t('github.titleLead') }} <span class="script">{{ t('github.titleScript') }}</span>
      </template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div v-if="profile" class="gh-profile panel reveal">
          <img
            class="gh-avatar"
            :src="profile.avatar"
            :alt="`${profile.name} on GitHub`"
            width="76"
            height="76"
            loading="lazy"
          >
          <div class="gh-identity">
            <h2 class="h5 mb-1">{{ profile.name }}</h2>
            <a class="gh-login" :href="profile.url" target="_blank" rel="noopener">@{{ profile.login }}</a>
            <p class="gh-bio">{{ profile.bio }}</p>
            <ul class="gh-meta">
              <li v-if="profile.location">
                <i class="bi bi-geo-alt" aria-hidden="true" /> {{ profile.location }}
              </li>
              <li>
                <i class="bi bi-calendar3" aria-hidden="true" />
                {{ t('github.profile.joined', { year: profile.since }) }}
              </li>
            </ul>
          </div>
          <a class="btn-glow gh-open" :href="profile.url" target="_blank" rel="noopener">
            <i class="bi bi-github" aria-hidden="true" /> {{ t('github.openProfile') }}
          </a>
        </div>

        <div v-else class="panel gh-offline reveal">
          <p class="eyebrow">{{ t('github.error.eyebrow') }}</p>
          <h2 class="h5 mb-2">{{ t('github.error.title') }}</h2>
          <p class="copy-sm mb-3">{{ t('github.error.copy') }}</p>
          <div class="gh-offline-actions">
            <a class="btn-glow" :href="profileUrl" target="_blank" rel="noopener">
              <i class="bi bi-github" aria-hidden="true" /> {{ t('github.openProfile') }}
            </a>
            <button class="btn-ghost" type="button" :disabled="loading" @click="refresh()">
              <i class="bi bi-arrow-clockwise" aria-hidden="true" /> {{ t('github.error.retry') }}
            </button>
          </div>
        </div>

        <div v-if="profile" class="gh-stats">
          <div v-for="stat in stats" :key="stat.key" class="gh-stat">
            <span class="gh-stat-value">{{ stat.value }}</span>
            <span class="gh-stat-label">{{ t(`github.stats.${stat.key}`) }}</span>
          </div>
        </div>

        <section v-if="streaks" class="panel gh-streak reveal">
          <p class="eyebrow">{{ t('github.streak.eyebrow') }}</p>
          <h2 class="h5 mb-0">{{ t('github.streak.title') }}</h2>

          <div class="gh-streak-figures">
            <div
              v-for="figure in streakFigures"
              :key="figure.key"
              class="gh-figure"
              :class="`gh-figure--${figure.key}`"
            >
              <p class="gh-figure-value">
                {{ figure.value }}<span v-if="figure.unit" class="gh-figure-unit">{{ figure.unit }}</span>
              </p>
              <p class="gh-figure-label">{{ figure.label }}</p>
              <p class="gh-figure-sub">{{ figure.sub }}</p>
            </div>
          </div>

          <div ref="heatStrip" class="gh-heat">
            <div
              class="gh-heat-grid"
              role="img"
              :aria-label="t('github.streak.heatmapLabel', { total: count(streaks.total) })"
            >
              <span
                v-for="day in heatCells"
                :key="day.date"
                class="gh-heat-cell"
                :class="`gh-heat-cell--${day.level}`"
                :title="day.count ? heatTitle(day) : undefined"
              />
            </div>
          </div>

          <div class="gh-heat-foot">
            <p class="gh-heat-caption">{{ t('github.streak.heatmap') }}</p>
            <p class="gh-heat-legend">
              <span>{{ t('github.streak.less') }}</span>
              <i class="gh-heat-cell gh-heat-cell--0" aria-hidden="true" />
              <i class="gh-heat-cell gh-heat-cell--1" aria-hidden="true" />
              <i class="gh-heat-cell gh-heat-cell--2" aria-hidden="true" />
              <i class="gh-heat-cell gh-heat-cell--3" aria-hidden="true" />
              <i class="gh-heat-cell gh-heat-cell--4" aria-hidden="true" />
              <span>{{ t('github.streak.more') }}</span>
            </p>
          </div>

          <p class="gh-streak-note">
            <i class="bi bi-calendar-heart" aria-hidden="true" /> {{ t('github.streak.note') }}
          </p>
        </section>

        <div v-if="profile" class="row g-4 mt-1 gh-panels">
          <div class="col-lg-7">
            <div class="panel h-100 reveal">
              <p class="eyebrow">{{ t('github.activity.eyebrow') }}</p>
              <h2 class="h5 mb-3">{{ t('github.activity.title') }}</h2>
              <ul v-if="events.length" class="gh-events">
                <li v-for="event in events" :key="event.id" class="gh-event">
                  <span class="gh-event-icon"><i class="bi" :class="kindIcon(event.kind)" aria-hidden="true" /></span>
                  <div class="gh-event-body">
                    <p class="gh-event-title">
                      <a :href="event.url" target="_blank" rel="noopener">{{ event.title }}</a>
                    </p>
                    <p class="gh-event-meta">
                      <span class="gh-event-kind">{{ t(`github.activity.kinds.${event.kind}`) }}</span>
                      <a :href="event.repoUrl" target="_blank" rel="noopener">{{ event.repo }}</a>
                      <span v-if="event.detail" class="gh-event-detail">{{ event.detail }}</span>
                      <ClientOnly>
                        <span class="gh-event-when">{{ relative(event.at) }}</span>
                        <template #fallback>
                          <span class="gh-event-when">{{ shortDate(event.at) }}</span>
                        </template>
                      </ClientOnly>
                    </p>
                  </div>
                </li>
              </ul>
              <p v-else class="copy-sm text-dim mb-0">{{ t('github.activity.empty') }}</p>
            </div>
          </div>

          <div class="col-lg-5">
            <div class="panel reveal">
              <p class="eyebrow">{{ t('github.languages.eyebrow') }}</p>
              <h2 class="h5 mb-3">{{ t('github.languages.title') }}</h2>
              <ul class="gh-languages">
                <li v-for="language in languages" :key="language.name">
                  <span class="gh-language-head">
                    <span class="gh-language-name">
                      <i class="gh-dot" :style="{ background: languageColour(language.name) }" aria-hidden="true" />
                      {{ language.name }}
                    </span>
                    <span class="gh-language-count">{{ language.count }}</span>
                  </span>
                  <span class="gh-bar"><span :style="{ width: `${language.percent}%` }" /></span>
                </li>
              </ul>
              <p class="copy-xs text-dim mb-0 mt-3">{{ t('github.languages.note') }}</p>
            </div>
          </div>
        </div>

        <div v-if="profile && ownRepos.length" class="mt-5">
          <p class="eyebrow">{{ t('github.repos.eyebrow') }}</p>
          <h2 class="section-title gh-repos-title">{{ t('github.repos.title') }}</h2>
          <div class="row g-4 mt-1">
            <div v-for="repo in ownRepos" :key="repo.name" class="col-lg-4 col-md-6">
              <article class="gh-repo reveal">
                <h3 class="gh-repo-name">
                  <i class="bi bi-repo" aria-hidden="true" />
                  <a :href="repo.url" target="_blank" rel="noopener">{{ repo.name }}</a>
                </h3>
                <p class="gh-repo-copy">{{ repo.description || t('github.repos.noDescription') }}</p>
                <p class="gh-repo-meta">
                  <span v-if="repo.language" class="gh-language-name">
                    <i class="gh-dot" :style="{ background: languageColour(repo.language) }" aria-hidden="true" />
                    {{ repo.language }}
                  </span>
                  <span v-if="repo.stars" class="gh-repo-stat">
                    <i class="bi bi-star" aria-hidden="true" /> {{ repo.stars }}
                  </span>
                  <ClientOnly v-if="repo.updated">
                    <span class="gh-repo-stat">{{ t('github.repos.updated', { when: relative(repo.updated) }) }}</span>
                    <template #fallback>
                      <span class="gh-repo-stat">{{ shortDate(repo.updated) }}</span>
                    </template>
                  </ClientOnly>
                </p>
              </article>
            </div>
          </div>
          <div class="gh-repos-foot">
            <p v-if="forkCount" class="copy-sm text-dim mb-0">{{ t('github.repos.foot') }}</p>
            <a class="btn-ghost" :href="`${profileUrl}?tab=repositories`" target="_blank" rel="noopener">
              <i class="bi bi-github" aria-hidden="true" /> {{ t('github.repos.all') }}
            </a>
          </div>
        </div>

        <p v-if="profile" class="gh-note">
          <i class="bi bi-broadcast" aria-hidden="true" /> {{ t('github.live') }}
          <ClientOnly>
            <span>· {{ t('github.updated', { when: relative(fetchedAt) }) }}</span>
            <template #fallback>
              <span>· {{ t('github.updated', { when: shortDate(fetchedAt) }) }}</span>
            </template>
          </ClientOnly>
        </p>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
