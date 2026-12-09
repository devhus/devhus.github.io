<script setup lang="ts">
import { site, socials, formatTitle } from '~/data/site'

const title = 'Contact'
const description =
  "Have a project in mind, a question, or just want to say hello? I'd love to hear from you."

useSeoMeta({
  title: formatTitle(title),
  description,
  ogTitle: `${title} — Hossam Hassan`,
  ogDescription: description
})

const subjects = ['Project enquiry', 'Full-time role', 'Freelance work', 'Just saying hello']

const form = reactive({
  name: '',
  email: '',
  subject: subjects[0],
  message: ''
})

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
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  status.value = 'sent'
}

const contactLines = [
  { icon: 'bi-envelope', label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: 'bi-telephone', label: 'Phone', value: site.phone, href: `tel:${site.phone}` },
  { icon: 'bi-geo-alt', label: 'Location', value: site.location }
]
</script>

<template>
  <div>
    <PageHead
      eyebrow="Contact me"
      lead="Have a project in mind, a question, or just want to say hello? I'd love to hear from you. The form opens your mail app with the message ready, or write to me directly below."
    >
      <template #title>Get in <span class="script">touch</span></template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="row g-5">
          <div class="col-lg-7">
            <div class="panel reveal">
              <p class="eyebrow">Send a message</p>
              <h2 class="section-title story-title--sm">Let's <span class="grad">talk</span></h2>
              <p class="copy-sm">Fill out the form and I'll get back to you as soon as possible.</p>
              <form novalidate @submit.prevent="submit">
                <div class="mb-3">
                  <label class="form-label" for="name">Name</label>
                  <input
                    id="name"
                    v-model="form.name"
                    class="form-control"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    autocomplete="name"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label class="form-label" for="email">Email</label>
                  <input
                    id="email"
                    v-model="form.email"
                    class="form-control"
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    autocomplete="email"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label class="form-label" for="subject">Subject</label>
                  <select id="subject" v-model="form.subject" class="form-select" name="subject">
                    <option v-for="subject in subjects" :key="subject" :value="subject">{{ subject }}</option>
                  </select>
                </div>
                <div class="mb-3">
                  <label class="form-label" for="message">Message</label>
                  <textarea
                    id="message"
                    v-model="form.message"
                    class="form-control"
                    name="message"
                    rows="5"
                    placeholder="Tell me about it..."
                    required
                  />
                </div>
                <div class="d-flex flex-wrap align-items-center gap-3">
                  <button class="btn-glow" type="submit"><i class="bi bi-send" /> Send message</button>
                  <span class="small text-dim"><i class="bi bi-shield-check" /> Your details are only used to reply.</span>
                </div>
                <p v-if="status !== 'idle'" class="small mt-3 mb-0" :class="{ 'text-warning': status === 'missing' }" role="status">
                  <template v-if="status === 'missing'">Please fill in your name, email and message.</template>
                  <template v-else>
                    Your mail app should open with the message ready to send. Nothing to hand? Write to
                    <a :href="`mailto:${site.email}`">{{ site.email }}</a> or
                    <a :href="site.whatsapp" target="_blank" rel="noopener">WhatsApp</a>.
                  </template>
                </p>
              </form>
            </div>
          </div>

          <div class="col-lg-5">
            <p class="eyebrow">Contact info</p>
            <h2 class="section-title story-title--sm">Get in <span class="grad">touch</span></h2>
            <div class="mt-2">
              <div v-for="line in contactLines" :key="line.label" class="contact-line">
                <div class="contact-icon"><i class="bi" :class="line.icon" /></div>
                <div>
                  <span>{{ line.label }}</span>
                  <a v-if="line.href" :href="line.href">{{ line.value }}</a>
                  <b v-else>{{ line.value }}</b>
                </div>
              </div>
            </div>
            <p class="mini-label mt-4 mb-2">Follow me</p>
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
            <p class="script script--lg mt-4">Let's build something great</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="shell">
        <div class="map-band reveal">
          <div class="inner">
            <p class="eyebrow">Visit me</p>
            <h2 class="section-title story-title--sm">Find me <span class="script">here</span></h2>
            <p class="copy-sm">
              I'm based in Cairo, Egypt, and always open to new opportunities and collaborations, on site or remote.
            </p>
            <a
              class="btn-ghost"
              href="https://www.google.com/maps/search/?api=1&query=Hadayek+Helwan%2C+Cairo%2C+Egypt"
              target="_blank"
              rel="noopener"
            >
              <i class="bi bi-geo-alt" /> View on Map
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
