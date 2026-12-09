<script setup lang="ts">
import { formatTitle } from '~/data/site'
import { roles } from '~/data/resume'

const title = 'About'
const description =
  'A developer from Cairo who took the long way into software, and stayed because it is the one job where the work keeps getting better.'

useSeoMeta({
  title: formatTitle(title),
  description,
  ogTitle: `${title} — Hossam Hassan`,
  ogDescription: description
})

const facts = [
  { label: 'Based in', value: 'Cairo, Egypt' },
  { label: 'Focus', value: 'Full stack' },
  { label: 'In software since', value: '2013' },
  { label: 'Projects shipped', value: '13' }
]

const principles = [
  {
    icon: 'bi-code-slash',
    title: 'Clean code first',
    copy: 'Readable, reviewable, easy to hand over. Code outlives the sprint it was written in.'
  },
  {
    icon: 'bi-lightning-charge',
    title: 'Performance matters',
    copy: 'Fast screens and sensible queries, on a laptop and on a phone with one bar of signal.'
  },
  {
    icon: 'bi-bezier2',
    title: 'Design in the build',
    copy: 'I can take a mockup apart and rebuild it in the browser, spacing and states included.'
  },
  {
    icon: 'bi-people',
    title: 'Own the outcome',
    copy: 'From the schema to the last empty state, the feature is done when someone can use it.'
  }
]

const services = [
  {
    icon: 'bi-window-stack',
    title: 'Web platforms',
    copy: 'Multi-tenant systems, stores, dashboards and booking flows, with the admin side nobody sees but everyone needs.'
  },
  {
    icon: 'bi-display',
    title: 'Desktop apps',
    copy: 'C# WPF launchers and portals: patching, installing, and a client that has to work on a machine you do not control.'
  },
  {
    icon: 'bi-controller',
    title: 'Games & interactive',
    copy: 'Museum installations in JavaScript and a web AR experience, built to be picked up by a child in one minute.'
  },
  {
    icon: 'bi-diagram-3',
    title: 'APIs & integrations',
    copy: 'REST APIs for third parties, payment gateways, and the sync work that keeps two systems telling the same story.'
  }
]
</script>

<template>
  <div>
    <PageHead
      eyebrow="About me"
      lead="A developer from Cairo who took the long way into software, and stayed because it is the one job where the work keeps getting better."
    >
      <template #title>Let's get a bit <span class="script">personal</span></template>
    </PageHead>

    <section class="section-tight">
      <div class="shell">
        <div class="row g-5 align-items-center">
          <div class="col-lg-7">
            <p class="eyebrow">The name</p>
            <h2 class="section-title story-title">Hossam means <span class="grad">the sword</span></h2>
            <p>
              Not the blade as an object, but the keen, decisive edge of one, from the same Arabic root as the words
              for settling a matter and cutting cleanly. I did not choose the name, but I have spent thirteen years
              learning to live up to the part of it that matters: sharpness, and the discipline to keep it sharp.
            </p>
            <p>
              That is why this site looks the way it does. The samurai here is not decoration. He is a craftsman who
              sharpens a blade every day and refuses to ship a dull one. Code is the same trade. Anyone can make
              something work once; the work is in the edge that survives contact with real people, real data and real
              deadlines.
            </p>
            <blockquote class="quote-block mt-4 mb-0 ps-3">
              <span class="quote-line">No magic, no shortcuts. Just a steady hand, a sharp blade, and the way of clean code.</span><span class="script quote-sign"> Always.</span>
            </blockquote>
          </div>
          <div class="col-lg-5">
            <div class="name-card reveal">
              <span class="name-card-kanji" aria-hidden="true">侍</span>
              <span class="name-card-rule" aria-hidden="true" />
              <p class="name-card-arabic" lang="ar" dir="rtl">حسام</p>
              <p class="name-card-latin">Hossam</p>
              <p class="name-card-gloss">the sword, the keen edge</p>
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
              <img src="/assets/img/hero-hossam-phone.jpg" alt="Hossam Hassan" width="538" height="575" style=" object-fit: cover; ">
              <div class="portrait-card-label">
                <div class="portrait-card-name">Hossam Hassan</div>
                <div class="portrait-card-role">devhus</div>
              </div>
            </div>
            <div class="fact-grid mt-4">
              <div v-for="fact in facts" :key="fact.label" class="fact">
                <span>{{ fact.label }}</span><b>{{ fact.value }}</b>
              </div>
            </div>
          </div>
          <div class="col-lg-8">
            <p class="eyebrow">The story</p>
            <h2 class="section-title story-title">Working since a very young age</h2>
            <p>
              My name is Hossam Hassan, aka devhus. I was born and raised in Cairo, Egypt in early 1998, with family
              roots in Sohag, the countryside of Egypt. I am married to a loving wife since early 2022 and a father of
              one child.
            </p>
            <p>
              I have been working since a very young age to provide for my family, and that made a very responsible man
              out of me to face whatever life throws at me. After a good number of jobs I discovered and joined the
              programming field at the age of 19, and here we are, still developing.
            </p>
            <p>
              Since then I have built ERP platforms, healthcare stores, game launchers and museum installations, mostly
              as the developer who takes a product from a database schema to a screen someone can actually use.
            </p>
            <p>
              Today I work as a full stack developer, mostly in PHP and Laravel on the server, JavaScript and Vue or
              Angular on the front, and C# when a desktop client needs to ship. When a project needs design, I do that
              too.
            </p>
            <div class="row g-3 mt-4">
              <div v-for="principle in principles" :key="principle.title" class="col-sm-6">
                <div class="panel panel--tight h-100">
                  <i class="bi accent-icon" :class="principle.icon" />
                  <h3 class="h6 mt-2 mb-1">{{ principle.title }}</h3>
                  <p class="copy-xs mb-0">{{ principle.copy }}</p>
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
            <p class="eyebrow">Career journey</p>
            <h2 class="section-title story-title">Where I've <span class="grad">worked</span></h2>
            <p>
              Five teams since 2013, from a games studio to an ERP company. The full list, with dates, is on the
              <NuxtLink to="/resume">resume page</NuxtLink>.
            </p>
            <div class="timeline mt-4">
              <div v-for="role in roles" :key="role.company" class="tl-item">
                <h4>{{ role.company }}</h4>
                <div class="tl-meta">{{ role.title }}</div>
                <p>{{ role.period }}</p>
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
        <p class="eyebrow">What I do</p>
        <h2 class="section-title story-title">Four kinds of <span class="grad">work</span></h2>
        <div class="row g-4 mt-2">
          <div v-for="service in services" :key="service.title" class="col-md-6 col-xl-3">
            <div class="panel h-100 reveal">
              <i class="bi accent-icon accent-icon--lg" :class="service.icon" />
              <h3 class="h6 mt-3">{{ service.title }}</h3>
              <p class="copy-sm mb-0">{{ service.copy }}</p>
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
  background-image: url('/assets/img/art-about-torii.jpg');
  background-size: cover;
  background-position: center 28%;
  opacity: .14;
  -webkit-mask-image: linear-gradient(180deg, #000, transparent 78%);
  mask-image: linear-gradient(180deg, #000, transparent 78%);
  pointer-events: none;
}

.name-card > * { position: relative; z-index: 1; }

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
  .name-card { padding: 32px 22px 28px; }
}


</style>