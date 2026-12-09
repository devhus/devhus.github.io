# Hossam Hassan — devhus portfolio (Nuxt 4)

The portfolio site rebuilt as a Nuxt 4 project: Vue single-file components, a
Bootstrap 5 grid and components, and an SCSS design layer compiled by Vite.

It started life as a set of static HTML pages. The markup, copy, artwork and
screenshots are the same; the structure underneath is not.

## Stack

| Piece     | Version / choice                                         |
| --------- | -------------------------------------------------------- |
| Framework | Nuxt 4.7.1 (Vue 3, Vite, Nitro)                          |
| Styling   | Bootstrap 5.3.9 compiled from SCSS + a custom SCSS layer |
| Icons     | Bootstrap Icons 1.13.2                                   |
| Rendering | Static, prerendered at build time (`nuxt generate`)      |
| Node      | 22 (20.19+ works too)                                    |

## Commands

```bash
npm install       # install dependencies
npm run dev       # dev server on http://localhost:3000
npm run build     # production server build (Node output in .output)
npm run generate  # static build, ready for any static host (dist/)
npm run preview   # preview a production build locally
```

## Structure

```
app/
  app.vue                    root component
  error.vue                  404 / error page
  layouts/default.vue        sidebar + mobile bar + footer shell
  pages/
    index.vue                home
    about.vue                about
    skills.vue               skills
    projects.vue             project grid with category filters
    resume.vue               career history
    contact.vue              contact form and details
    project/[slug].vue       one page per project, built from the data file
  components/                AppSidebar, AppMobileBar, SiteFooter, PageHead,
                             ProjectCard, CtaPanel, BackToTop, ScreenshotLightbox
  composables/               useNav, useScrollReveal, useLightbox, usePageSeo
  data/                      site, projects, skills, resume (all site content)
  utils/                     seo (absolute URLs) and schema (JSON-LD builders)
  assets/scss/
    main.scss                entry point: configures Bootstrap, loads the layer
    _tokens.scss             colours, radii, shadows as SCSS variables + CSS vars
    _fonts.scss              @font-face for the self-hosted Poppins and Caveat
    _base.scss _layout.scss _sidebar.scss _buttons.scss _hero.scss _panels.scss
    _filters.scss _skills.scss _timeline.scss _project.scss _contact.scss
    _footer.scss _lightbox.scss _utilities.scss _reveal.scss _responsive.scss
server/routes/sitemap.xml.ts sitemap, prerendered at build time
scripts/og-images.mjs        1200x630 social cards from the project artwork
public/
  robots.txt                 crawler rules and the sitemap location
  assets/img                 artwork, portraits, project screenshots
  assets/img/og              generated social cards, one per page
  assets/files               the CV PDF
  assets/fonts               self-hosted woff2 files
nuxt.config.ts               head defaults, prerender routes, Vite SCSS options
netlify.toml                 Netlify build settings
vercel.json                  Vercel framework hint
```

## Where the content lives

- **Site details, navigation, socials** — `app/data/site.ts`
- **Projects** — `app/data/projects.ts`. Each entry holds the title, type, tags,
  facts, highlights and screenshot list. Adding a project means adding one
  object; the card, the detail page and the previous/next pager all follow.
- **Skills** — `app/data/skills.ts`
- **Career history** — `app/data/resume.ts`

Images are plain files in `public/assets/img`, referenced by URL
(`/assets/img/...`), so replacing a screenshot is a file copy.

## SEO

Search and social metadata live in one place so the pages cannot drift apart:

- `app/composables/usePageSeo.ts` — every page calls it once with its title,
  description, path and any structured data. It writes the canonical URL, the
  English/Arabic `hreflang` alternates (plus `x-default`), the Open Graph and
  Twitter tags, and the robots meta.
- `app/utils/seo.ts` — the site's absolute URL, the canonical trailing-slash
  form of a path, and the list of static pages.
- `app/utils/schema.ts` — JSON-LD: Person, WebSite, WebPage / ProfilePage /
  ContactPage, BreadcrumbList, the projects CollectionPage and a CreativeWork
  per project.
- `server/routes/sitemap.xml.ts` — `/sitemap.xml`, built at build time from the
  same data as the pages: every static page and every project, in both
  languages, each with its alternate links.
- `public/robots.txt` — allows everything and points at the sitemap.
- `scripts/og-images.mjs` — the 1200x630 social cards in `public/assets/img/og`.
  `npm run generate` runs it, so adding a project and building gives that
  project a card. It needs ffmpeg; without it the existing cards are kept.

Titles and descriptions are translated, so each language has its own: the
`seoTitle` and `seoDescription` keys under each page's section in
`i18n/locales/en.json` and `i18n/locales/ar.json`.

## Deploy

### Netlify

`netlify.toml` is already set up:

```toml
[build]
  command = "npm run generate"
  publish = "dist"
```

1. Push the repo to GitHub or GitLab.
2. Netlify → **Add new site → Import an existing project** → pick the repo.
3. The build settings come from `netlify.toml`; click **Deploy**.
4. Optional: **Domain management** to point a custom domain.

Netlify serves `404.html` for unknown paths and caches `/_nuxt/*` for a year.

### Vercel

1. Push the repo to GitHub or GitLab.
2. Vercel → **Add New → Project** → import the repo.
3. The framework preset is detected as **Nuxt**; keep the build command
   `npm run build` and the default output directory.
4. Click **Deploy**.

Every page is prerendered at build time, so both hosts serve plain HTML with the
Nuxt client taking over after hydration. No environment variables are needed.

## Notes

- The contact form has no backend: it composes a `mailto:` link and opens the
  visitor's mail app, exactly like the original site.
- Screenshot galleries open in a lightbox (`ScreenshotLightbox.vue`); Escape or a
  click on the backdrop closes it.
- Scroll reveals, the mobile sidebar and the project filters are Vue state now,
  not DOM queries in a separate script file.
