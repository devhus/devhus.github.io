<script setup lang="ts">
import { featuredProjects } from '~/data/projects'
import { skillHighlights } from '~/data/skills'
import { site, formatTitle } from '~/data/site'

const title = 'Hossam Hassan — Full Stack Developer'
const description =
  'Hossam Hassan (devhus) is a full stack developer in Cairo building web platforms, desktop apps and games end to end.'

useSeoMeta({
  title: formatTitle(),
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: '/assets/img/art-hero-samurai.jpg'
})

const stats = [
  { value: '13+', label: 'Years coding' },
  { value: '13', label: 'Projects shipped' },
  { value: '24', label: 'Technologies' },
  { value: '100%', label: 'Dedication' }
]
</script>

<template>
  <div>
    <section class="hero">
      <div class="hero-art" aria-hidden="true" />
      <span class="hero-kanji" aria-hidden="true">より良いコード、より良い未来を</span>
      <div class="shell">
        <div class="row g-5 align-items-center">
          <div class="col-lg-7">
            <p class="eyebrow">Salutations, I'm</p>
            <h1 class="hero-name">Hossam<br><span class="grad">Hassan</span></h1>
            <p class="hero-role">Full Stack Developer</p>
            <p class="hero-copy">
              I build web platforms, desktop apps and games end to end: clean architecture, careful interfaces, and code
              that holds up when real people start using it.
            </p>
            <div class="hero-actions">
              <NuxtLink class="btn-glow" to="/projects"><i class="bi bi-code-slash" /> View My Projects</NuxtLink>
              <a class="btn-ghost" :href="site.cvPath" download><i class="bi bi-download" /> Download CV</a>
            </div>
            <img
              class="hero-portrait"
              src="/assets/img/hero-hossam-phone.jpg"
              alt="Hossam Hassan"
              width="1000"
              height="1500"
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
          <div v-for="stat in stats" :key="stat.label" class="stat">
            <b><span class="grad">{{ stat.value }}</span></b><span>{{ stat.label }}</span>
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
                  <div><span class="c-key">Full Stack</span> Developer</div>
                  <div>Always on the path, the way of the <span class="c-key">Clean Code</span>.</div>
                  <div class="c-com">&gt;_</div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <p class="eyebrow">About me</p>
            <h2 class="section-title">Turning ideas into<br><span class="grad">digital reality</span></h2>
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
            <blockquote class="quote-block mt-4 mb-4 ps-3">
              &ldquo;I simply make your ideas become true. No magic required, but your ideas are.&rdquo;
            </blockquote>
            <NuxtLink class="btn-ghost" to="/about">More about me <i class="bi bi-arrow-right" /></NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section page-band">
      <div class="shell">
        <div class="section-head reveal">
          <div>
            <p class="eyebrow">My skills</p>
            <h2 class="section-title">Technologies I <span class="grad">work with</span></h2>
          </div>
          <NuxtLink class="head-link" to="/skills">View all skills <i class="bi bi-arrow-right" /></NuxtLink>
        </div>
        <p class="reveal max-w-prose">
          A working toolkit across backend, frontend, desktop and design, picked up project by project rather than
          collected for a list.
        </p>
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
            <p class="eyebrow">Featured projects</p>
            <h2 class="section-title">My latest <span class="grad">work</span></h2>
          </div>
          <NuxtLink class="head-link" to="/projects">View all projects <i class="bi bi-arrow-right" /></NuxtLink>
        </div>
        <div class="row g-4 mt-2">
          <ProjectCard v-for="project in featuredProjects" :key="project.slug" :project="project" />
        </div>
      </div>
    </section>

    <CtaPanel />
  </div>
</template>
