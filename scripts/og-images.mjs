// Social card images (1200x630 JPEG) for the site and for every project page.
// The cards are built from the same artwork the pages show, so a new project
// gets a card from the same data entry. Runs before `nuxt generate`; when
// ffmpeg is not installed the existing cards are kept and the build goes on.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public/assets/img/og')
const projectsFile = join(root, 'app/data/projects.ts')

const cards = [['default', '/assets/img/art-hero-samurai.jpg']]

const source = readFileSync(projectsFile, 'utf8')
for (const block of source.split('slug: "').slice(1)) {
  const slug = block.slice(0, block.indexOf('"'))
  const hero = /hero:\s*\{\s*src:\s*"([^"]+)"/.exec(block)
  if (slug && hero) cards.push([slug, hero[1]])
}

if (cards.length < 2) {
  console.warn('[og] no projects found in app/data/projects.ts, keeping the existing cards')
  process.exit(0)
}

try {
  execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' })
} catch {
  console.warn('[og] ffmpeg not found, keeping the existing card images')
  process.exit(0)
}

mkdirSync(outDir, { recursive: true })

for (const [slug, src] of cards) {
  const input = join(root, 'public', src)
  const output = join(outDir, `${slug}.jpg`)

  if (!existsSync(input)) {
    console.warn(`[og] ${src} is missing, skipped ${slug}.jpg`)
    continue
  }
  if (existsSync(output) && statSync(output).mtimeMs >= statSync(input).mtimeMs) continue

  execFileSync(
    'ffmpeg',
    [
      '-y', '-v', 'error',
      '-i', input,
      '-vf', 'scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630',
      '-q:v', '4', '-frames:v', '1',
      output
    ],
    { stdio: 'inherit' }
  )
  console.log(`[og] ${slug}.jpg`)
}
