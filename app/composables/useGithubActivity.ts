// GitHub activity, read from the public GitHub API.
//
// The site is static, so the data is fetched once at build time and that
// snapshot is baked into the HTML: the page is useful for crawlers and for
// anyone without JavaScript. The browser fetches it again when the snapshot is
// older than an hour, so a visitor sees today's work rather than the day the
// site was last deployed.
//
// The feed is built from two public sources, because neither one is enough on
// its own: the commits of the repositories he has pushed to most recently
// (what changed) and the public events for his pull requests (how it got in).
// GitHub's public events endpoint no longer carries commit messages, and a
// portfolio page of "Pushed to master" repeated ten times helps nobody.
import { site } from '~/data/site'

const API = 'https://api.github.com'
const CACHE_MS = 60 * 60 * 1000

/** How many of his own repositories the grid shows. */
const REPOS_SHOWN = 6
/** How many recently pushed repositories the commit feed reads. */
const COMMIT_REPOS = 4
/** How many commits to read from each of those. */
const COMMITS_PER_REPO = 5
/** How many rows the activity feed shows. */
const EVENTS_SHOWN = 8

export interface GithubProfile {
  login: string
  name: string
  bio: string
  avatar: string
  url: string
  location: string
  /** The year the account was opened. */
  since: string
  followers: number
  following: number
  publicRepos: number
}

export interface GithubRepo {
  name: string
  description: string
  language: string
  stars: number
  forks: number
  /** ISO date of the last push, or empty when GitHub has none. */
  updated: string
  url: string
  fork: boolean
}

export interface GithubEvent {
  id: string
  /** Translation key under `github.activity.kinds.`. */
  kind: 'commit' | 'pullRequest' | 'other'
  repo: string
  repoUrl: string
  /** What it was: the commit's first line, or the branch a pull request came from. */
  title: string
  /** The small print: "merged #2", a branch name, or nothing. */
  detail: string
  /** The commit or the pull request on GitHub. */
  url: string
  /** ISO date. */
  at: string
}

export interface GithubSnapshot {
  /** False when GitHub did not answer; the page then points at the profile. */
  ok: boolean
  /** Milliseconds, so the browser can tell a fresh snapshot from a stale one. */
  fetchedAt: number
  profile: GithubProfile | null
  repos: GithubRepo[]
  events: GithubEvent[]
}

/* ---------------- the shapes GitHub actually returns ---------------- */

interface ApiUser {
  login: string
  name: string | null
  bio: string | null
  avatar_url: string
  html_url: string
  location: string | null
  created_at: string
  followers: number
  following: number
  public_repos: number
}

interface ApiRepo {
  name: string
  full_name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  pushed_at: string | null
  fork: boolean
}

interface ApiCommit {
  sha: string
  html_url: string
  commit: {
    message: string
    author: { date: string } | null
    committer: { date: string } | null
  }
}

interface ApiEvent {
  id: string
  type: string
  created_at: string
  repo: { name: string }
  payload: {
    action?: string
    number?: number
    pull_request?: { number?: number; head?: { ref?: string }; base?: { ref?: string } }
  }
}

function oneLine(text: string | null | undefined, limit = 96): string {
  const clean = (text ?? '').replace(/\s+/g, ' ').trim()
  return clean.length > limit ? `${clean.slice(0, limit - 1)}…` : clean
}

function toProfile(user: ApiUser): GithubProfile {
  return {
    login: user.login,
    name: user.name ?? user.login,
    bio: oneLine(user.bio, 200),
    avatar: user.avatar_url,
    url: user.html_url,
    location: user.location ?? '',
    since: user.created_at.slice(0, 4),
    followers: user.followers,
    following: user.following,
    publicRepos: user.public_repos
  }
}

function toRepo(repo: ApiRepo): GithubRepo {
  return {
    name: repo.name,
    description: oneLine(repo.description, 140),
    language: repo.language ?? '',
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updated: repo.pushed_at ?? '',
    url: repo.html_url,
    fork: repo.fork
  }
}

function commitEvents(repo: ApiRepo, commits: ApiCommit[]): GithubEvent[] {
  return commits.map((commit) => ({
    id: commit.sha,
    kind: 'commit' as const,
    repo: repo.full_name,
    repoUrl: repo.html_url,
    title: oneLine(commit.commit.message.split('\n')[0]) || commit.sha.slice(0, 7),
    detail: '',
    url: commit.html_url,
    at: commit.commit.author?.date ?? commit.commit.committer?.date ?? ''
  }))
}

function pullRequestEvents(events: ApiEvent[]): GithubEvent[] {
  return events
    .filter((event) => event.type === 'PullRequestEvent' && event.payload.pull_request)
    .map((event) => {
      const pull = event.payload.pull_request!
      const number = pull.number ?? event.payload.number
      const action = event.payload.action ?? ''

      return {
        id: event.id,
        kind: 'pullRequest' as const,
        repo: event.repo.name,
        repoUrl: `https://github.com/${event.repo.name}`,
        title: pull.head?.ref ?? event.repo.name,
        detail: [action, number ? `#${number}` : ''].filter(Boolean).join(' '),
        url: number ? `https://github.com/${event.repo.name}/pull/${number}` : `https://github.com/${event.repo.name}`,
        at: event.created_at
      }
    })
}

async function getJson<T>(path: string): Promise<T> {
  return await $fetch<T>(`${API}${path}`, {
    headers: { accept: 'application/vnd.github+json' },
    timeout: 8000
  })
}

/**
 * One snapshot of the profile, its public repositories and its latest public
 * work. It never throws: a failure comes back as `ok: false`, so a bad minute
 * on GitHub's side cannot break the build or the page.
 */
export async function loadGithub(): Promise<GithubSnapshot> {
  const failed: GithubSnapshot = { ok: false, fetchedAt: Date.now(), profile: null, repos: [], events: [] }

  let user: ApiUser
  let rawRepos: ApiRepo[]

  try {
    ;[user, rawRepos] = await Promise.all([
      getJson<ApiUser>(`/users/${site.githubUser}`),
      getJson<ApiRepo[]>(`/users/${site.githubUser}/repos?per_page=100&sort=pushed`)
    ])
  } catch {
    return failed
  }

  // His own work first, forks after it, each group newest first: the grid is
  // meant to show what he built, not what he read.
  const sorted = [...rawRepos].sort((a, b) => {
    if (a.fork !== b.fork) return a.fork ? 1 : -1
    return (b.pushed_at ?? '').localeCompare(a.pushed_at ?? '')
  })

  const ownRepos = sorted.filter((repo) => !repo.fork)
  const recentlyPushed = ownRepos.filter((repo) => repo.pushed_at).slice(0, COMMIT_REPOS)

  // Each of these is optional: a repository that fails to answer drops out of
  // the feed instead of taking the page with it.
  const [commitLists, events] = await Promise.all([
    Promise.allSettled(
      recentlyPushed.map((repo) =>
        getJson<ApiCommit[]>(`/repos/${repo.full_name}/commits?per_page=${COMMITS_PER_REPO}`)
      )
    ),
    getJson<ApiEvent[]>(`/users/${site.githubUser}/events/public?per_page=30`).catch(() => [])
  ])

  const commits = commitLists.flatMap((result, index) =>
    result.status === 'fulfilled' ? commitEvents(recentlyPushed[index]!, result.value) : []
  )

  const activity = [...commits, ...pullRequestEvents(events)]
    .filter((event) => event.at)
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, EVENTS_SHOWN)

  return {
    ok: true,
    fetchedAt: Date.now(),
    profile: toProfile(user),
    repos: sorted.map(toRepo),
    events: activity
  }
}

export function useGithubActivity() {
  const { data, refresh, status } = useAsyncData<GithubSnapshot>('github-activity', loadGithub, {
    default: () => null
  })

  // The baked snapshot is refreshed in the browser once it is an hour old, so
  // the page keeps showing today's work between deploys.
  if (import.meta.client) {
    onMounted(() => {
      const snapshot = data.value
      if (!snapshot || !snapshot.ok || Date.now() - snapshot.fetchedAt > CACHE_MS) refresh()
    })
  }

  const ownRepos = computed(() => (data.value?.repos ?? []).filter((repo) => !repo.fork).slice(0, REPOS_SHOWN))
  const forkCount = computed(() => (data.value?.repos ?? []).filter((repo) => repo.fork).length)
  const loading = computed(() => status.value === 'pending')

  return { data, refresh, loading, ownRepos, forkCount }
}
