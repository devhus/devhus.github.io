// Contribution streaks, counted from his public contribution calendar.
//
// The figures a README streak card shows are not in the REST API without a
// token, so this reads the calendar from the public mirror of it and does the
// counting here. That keeps the numbers in the page's own type and colour
// instead of a picture from someone else's server, and it keeps them live: the
// browser recounts from today's calendar instead of showing the day the site
// was last deployed.
//
// Like the activity feed, one snapshot is baked in at build time so the page is
// useful before JavaScript runs, and the browser refreshes it once it is an
// hour old. A bad minute on the mirror's side hides the block rather than
// breaking the page.
import { site } from '~/data/site'

const API = 'https://github-contributions-api.jogruber.de/v4'
const CACHE_MS = 60 * 60 * 1000
/** How much history the heatmap draws: 53 columns of seven days. */
const HEATMAP_DAYS = 371

/** A run of consecutive days with at least one contribution. */
export interface StreakSpan {
  days: number
  /** ISO date of the first day of the run. */
  start: string
  /** ISO date of the last day of the run. */
  end: string
}

export interface StreakDay {
  date: string
  count: number
  /** 0 for nothing, 1 to 4 for the shade the heatmap draws. */
  level: number
}

export interface GithubStreaks {
  /** False when the calendar did not answer; the block is then left out. */
  ok: boolean
  /** Milliseconds, so the browser can tell a fresh snapshot from a stale one. */
  fetchedAt: number
  /** Every contribution on the calendar up to today. */
  total: number
  /** ISO date of the first day he contributed. */
  since: string
  /** How many days carry at least one contribution. */
  activeDays: number
  current: StreakSpan
  longest: StreakSpan
  /** The last year, one array per week, oldest week first. */
  weeks: StreakDay[][]
}

interface ApiDay {
  date: string
  count: number
}

interface ApiPayload {
  total: Record<string, number>
  contributions: ApiDay[]
}

/* ---------------- dates, in UTC so a visitor's clock cannot shift a day ---------------- */

const pad = (value: number) => String(value).padStart(2, '0')

const toIso = (date: Date) =>
  `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`

const fromIso = (iso: string) => new Date(`${iso}T00:00:00Z`)

const shiftDays = (iso: string, days: number) => {
  const date = fromIso(iso)
  date.setUTCDate(date.getUTCDate() + days)
  return toIso(date)
}

/** Today where the reader is: a contribution made this evening still counts. */
const todayIso = () => {
  const now = new Date()
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/* ---------------- counting ---------------- */

const EMPTY_SPAN: StreakSpan = { days: 0, start: '', end: '' }

/**
 * The streak still running: it ends today, or yesterday while today is still
 * open, because a day in progress has not been missed yet.
 */
function currentStreak(counts: Map<string, number>, today: string): StreakSpan {
  let end = today
  if (!(counts.get(today) ?? 0)) end = shiftDays(today, -1)

  let days = 0
  let cursor = end
  while ((counts.get(cursor) ?? 0) > 0) {
    days += 1
    cursor = shiftDays(cursor, -1)
  }

  return days ? { days, start: shiftDays(end, -(days - 1)), end } : EMPTY_SPAN
}

/** The longest run on the whole calendar, which may already be over. */
function longestStreak(days: ApiDay[]): StreakSpan {
  let best = EMPTY_SPAN
  let runStart = ''
  let runLength = 0
  let previous = ''

  for (const day of days) {
    if (day.count > 0) {
      // A run continues only from the day before it: after a quiet day the
      // counter is at zero, and that day starts the next run.
      if (runLength > 0 && shiftDays(previous, 1) === day.date) {
        runLength += 1
      } else {
        runLength = 1
        runStart = day.date
      }
      if (runLength > best.days) best = { days: runLength, start: runStart, end: day.date }
    } else {
      runLength = 0
    }
    previous = day.date
  }

  return best
}

/** Four shades, cut where his own calendar makes them read apart. */
function levelOf(count: number): number {
  if (!count) return 0
  if (count >= 10) return 4
  if (count >= 6) return 3
  if (count >= 3) return 2
  return 1
}

/**
 * The last year as columns of seven days, so it can be drawn as a grid. The
 * first column starts on the Sunday before the window, which keeps every
 * column a full week.
 */
function heatmapWeeks(days: Map<string, number>, today: string): StreakDay[][] {
  let start = shiftDays(today, -(HEATMAP_DAYS - 1))
  start = shiftDays(start, -fromIso(start).getUTCDay())

  const weeks: StreakDay[][] = []
  let column: StreakDay[] = []

  for (let cursor = start; cursor <= today; cursor = shiftDays(cursor, 1)) {
    const count = days.get(cursor) ?? 0
    column.push({ date: cursor, count, level: levelOf(count) })
    if (column.length === 7) {
      weeks.push(column)
      column = []
    }
  }

  if (column.length) weeks.push(column)
  return weeks
}

/**
 * One snapshot of the streaks. It never throws: a failure comes back as
 * `ok: false` so the page can leave the block out.
 */
export async function loadStreaks(): Promise<GithubStreaks> {
  const failed: GithubStreaks = {
    ok: false,
    fetchedAt: Date.now(),
    total: 0,
    since: '',
    activeDays: 0,
    current: EMPTY_SPAN,
    longest: EMPTY_SPAN,
    weeks: []
  }

  let payload: ApiPayload

  try {
    payload = await $fetch<ApiPayload>(`${API}/${site.githubUser}?y=all`, { timeout: 8000 })
  } catch {
    return failed
  }

  const today = todayIso()
  const days = (payload.contributions ?? [])
    .filter((day) => day.date && day.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date))

  if (!days.length) return failed

  const counts = new Map(days.map((day) => [day.date, day.count]))
  const total = days.reduce((sum, day) => sum + day.count, 0)
  const since = days.find((day) => day.count > 0)?.date ?? ''

  return {
    ok: true,
    fetchedAt: Date.now(),
    total,
    since,
    activeDays: days.filter((day) => day.count > 0).length,
    current: currentStreak(counts, today),
    longest: longestStreak(days),
    weeks: heatmapWeeks(counts, today)
  }
}

export function useGithubStreaks() {
  const { data, refresh, status } = useAsyncData<GithubStreaks>('github-streaks', loadStreaks, {
    default: () => null
  })

  if (import.meta.client) {
    onMounted(() => {
      const snapshot = data.value
      if (!snapshot || !snapshot.ok || Date.now() - snapshot.fetchedAt > CACHE_MS) refresh()
    })
  }

  const streaks = computed(() => (data.value?.ok ? data.value : null))
  const loading = computed(() => status.value === 'pending')

  return { streaks, loading, refresh }
}
