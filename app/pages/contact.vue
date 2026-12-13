<script setup lang="ts">
import { site, socials } from '~/data/site'

const { t, locale } = useI18n()

usePageSeo({
  title: () => t('contact.seoTitle'),
  description: () => t('contact.seoDescription'),
  path: '/contact',
  imageAlt: () => `${t('site.name')}, ${t('site.role')}`,
  jsonLd: () => [
    webPageNode({
      locale: locale.value,
      path: '/contact',
      type: 'ContactPage',
      name: `${t('contact.eyebrow')} — ${t('site.name')}`,
      description: t('contact.seoDescription')
    }),
    breadcrumbNode(locale.value, [
      { name: t('nav.home'), path: '/' },
      { name: t('nav.contact'), path: '/contact' }
    ])
  ]
})

// The two audience choices lead the list, then the general ones. The form
// still opens on "Project enquiry" for anyone who writes without picking.
const subjectKeys = ['company', 'individual', 'project', 'role', 'freelance', 'hello']
const subjects = computed(() => subjectKeys.map((key) => t(`contact.subjects.${key}`)))

const formEl = ref<HTMLFormElement | null>(null)

const form = reactive({
  name: '',
  email: '',
  subject: t('contact.subjects.project'),
  message: ''
})

// A path card fills the subject in for the visitor, then brings the form into
// view with the cursor already in the first field.
const pickPath = (key: 'company' | 'individual') => {
  form.subject = t(`contact.subjects.${key}`)
  formEl.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  nextTick(() => {
    formEl.value?.querySelector<HTMLInputElement>('input')?.focus({ preventScroll: true })
  })
}

const status = ref<'idle' | 'missing' | 'sent'>('idle')

// There is no backend: the form hands the message to the visitor's mail app.
const submit = () => {
  const name = form.name.trim()
  const email = form.email.trim()
  const message = form.message.trim()

  if (!name || !email || !message) {
    status.value = 'missing'
    return
  }

  const subject = `${form.subject} — ${name}`
  const body = `${message}\n\n—\n${name}\n${email}`
  window.location.href = `mailto:${site.emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  status.value = 'sent'
}

// wa.me opens in the WhatsApp app on a phone and in WhatsApp Web on a desktop,
// with the greeting already written in the visitor's language.
const whatsappHref = computed(
  () => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(t('contact.whatsapp.greeting'))}`
)

const contactLines = computed(() => [
  { icon: 'bi-envelope', label: t('contact.info.email'), value: site.email, href: `mailto:${site.emailAddress}` },
  { icon: 'bi-telephone', label: t('contact.info.phone'), value: site.phone, href: `tel:${site.phoneDial}` },
  { icon: 'bi-geo-alt', label: t('contact.info.location'), value: t('contact.info.locationValue') }
])
</script>

<template>
  <div>
    <PageHead :eyebrow="t('contact.eyebrow')" :lead="t('contact.lead')">
      <template #title>{{ t('contact.titleLead') }} <span class="script">{{ t('contact.titleScript') }}</span></template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <p class="eyebrow">{{ t('contact.paths.eyebrow') }}</p>
        <div class="path-grid reveal">
          <article class="path-card">
            <div class="contact-icon"><i class="bi bi-buildings" /></div>
            <h3>{{ t('contact.paths.company.title') }}</h3>
            <p>{{ t('contact.paths.company.copy') }}</p>
            <button type="button" class="btn-path" @click="pickPath('company')">
              {{ t('contact.paths.company.cta') }} <i class="bi bi-arrow-right" />
            </button>
          </article>
          <article class="path-card">
            <div class="contact-icon"><i class="bi bi-person" /></div>
            <h3>{{ t('contact.paths.individual.title') }}</h3>
            <p>{{ t('contact.paths.individual.copy') }}</p>
            <button type="button" class="btn-path" @click="pickPath('individual')">
              {{ t('contact.paths.individual.cta') }} <i class="bi bi-arrow-right" />
            </button>
          </article>
        </div>

        <div class="row g-5 mt-1">
          <div class="col-lg-7">
            <div class="panel reveal">
              <p class="eyebrow">{{ t('contact.form.eyebrow') }}</p>
              <h2 class="section-title story-title--sm">
                {{ t('contact.form.titleLead') }} <span class="grad">{{ t('contact.form.titleScript') }}</span>
              </h2>
              <p class="copy-sm">{{ t('contact.form.copy') }}</p>
              <form ref="formEl" novalidate @submit.prevent="submit">
                <div class="mb-3">
                  <label class="form-label" for="name">{{ t('contact.form.name') }}</label>
                  <input
                    id="name"
                    v-model="form.name"
                    class="form-control"
                    type="text"
                    name="name"
                    :placeholder="t('contact.form.namePlaceholder')"
                    autocomplete="name"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label class="form-label" for="email">{{ t('contact.form.email') }}</label>
                  <input
                    id="email"
                    v-model="form.email"
                    class="form-control"
                    type="email"
                    name="email"
                    :placeholder="t('contact.form.emailPlaceholder')"
                    autocomplete="email"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label class="form-label" for="subject">{{ t('contact.form.subject') }}</label>
                  <select id="subject" v-model="form.subject" class="form-select" name="subject">
                    <option v-for="subject in subjects" :key="subject" :value="subject">{{ subject }}</option>
                  </select>
                </div>
                <div class="mb-3">
                  <label class="form-label" for="message">{{ t('contact.form.message') }}</label>
                  <textarea
                    id="message"
                    v-model="form.message"
                    class="form-control"
                    name="message"
                    rows="5"
                    :placeholder="t('contact.form.messagePlaceholder')"
                    required
                  />
                </div>
                <div class="d-flex flex-wrap align-items-center gap-3">
                  <button class="btn-glow" type="submit"><i class="bi bi-send" /> {{ t('contact.form.submit') }}</button>
                  <span class="small text-dim"><i class="bi bi-shield-check" /> {{ t('contact.form.privacy') }}</span>
                </div>
                <p v-if="status !== 'idle'" class="small mt-3 mb-0" :class="{ 'text-warning': status === 'missing' }" role="status">
                  <template v-if="status === 'missing'">{{ t('contact.form.missing') }}</template>
                  <template v-else>
                    {{ t('contact.form.sentBefore') }}
                    <a :href="`mailto:${site.emailAddress}`">{{ site.email }}</a>
                    {{ t('contact.form.sentOr') }}
                    <a :href="site.whatsapp" target="_blank" rel="noopener">{{ t('contact.form.sentWhatsapp') }}</a>{{ t('contact.form.sentAfter') }}
                  </template>
                </p>
              </form>
            </div>
          </div>

          <div class="col-lg-5">
            <p class="eyebrow">{{ t('contact.info.eyebrow') }}</p>
            <h2 class="section-title story-title--sm">
              {{ t('contact.info.titleLead') }} <span class="grad">{{ t('contact.info.titleScript') }}</span>
            </h2>
            <div class="mt-2">
              <div v-for="line in contactLines" :key="line.label" class="contact-line">
                <div class="contact-icon"><i class="bi" :class="line.icon" /></div>
                <div>
                  <span>{{ line.label }}</span>
                  <!-- bdi keeps a phone number or address reading left to right on the Arabic page. -->
                  <a v-if="line.href" :href="line.href"><bdi>{{ line.value }}</bdi></a>
                  <b v-else><bdi>{{ line.value }}</bdi></b>
                </div>
              </div>
            </div>
            <div class="whatsapp-box reveal">
              <div class="whatsapp-head">
                <div class="contact-icon contact-icon--whatsapp"><i class="bi bi-whatsapp" /></div>
                <div class="whatsapp-head-text">
                  <span class="mini-label">{{ t('contact.whatsapp.label') }}</span>
                  <b>{{ t('contact.whatsapp.title') }}</b>
                </div>
              </div>
              <p class="whatsapp-copy">{{ t('contact.whatsapp.copy') }}</p>
              <a class="btn-whatsapp" :href="whatsappHref" target="_blank" rel="noopener">
                <i class="bi bi-whatsapp" /> {{ t('contact.whatsapp.button') }}
              </a>
            </div>
            <p class="mini-label mt-4 mb-2">{{ t('contact.info.follow') }}</p>
            <div class="social-row">
              <a
                v-for="social in socials"
                :key="social.label"
                :href="social.href"
                :target="social.external ? '_blank' : undefined"
                :rel="social.external ? 'noopener' : undefined"
                :aria-label="social.label"
              >
                <i class="bi" :class="social.icon" />
              </a>
            </div>
            <p class="script script--lg mt-4">{{ t('contact.info.script') }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="shell">
        <div class="map-band reveal">
          <div class="inner">
            <p class="eyebrow">{{ t('contact.visit.eyebrow') }}</p>
            <h2 class="section-title story-title--sm">
              {{ t('contact.visit.titleLead') }} <span class="script">{{ t('contact.visit.titleScript') }}</span>
            </h2>
            <p class="copy-sm">{{ t('contact.visit.copy') }}</p>
            <a
              class="btn-ghost"
              href="https://www.google.com/maps/search/?api=1&query=Hadayek+Helwan%2C+Cairo%2C+Egypt"
              target="_blank"
              rel="noopener"
            >
              <i class="bi bi-geo-alt" /> {{ t('contact.visit.map') }}
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
