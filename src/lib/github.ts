/** Build-time GitHub integration for peterjbardenhagen/repo-template.bardenhagen.xyz.
 * Every call is time-boxed and fail-soft: if the API is unreachable or rate-limited
 * during a build, pages render with sensible fallback copy instead of failing. */
export const REPO = 'peterjbardenhagen/repo-template.bardenhagen.xyz';
export const REPO_URL = `https://github.com/${REPO}`;

export interface RepoInfo {
  stars: number; forks: number; watchers: number; openIssues: number;
  updated: string; license: string; defaultBranch: string; live: boolean;
}
export interface ReleaseInfo { tag: string; name: string; url: string; date: string }
export interface CommitInfo { sha: string; message: string; url: string; date: string }

const fallback: RepoInfo = {
  stars: 0, forks: 0, watchers: 0, openIssues: 0,
  updated: 'Active', license: 'See repository', defaultBranch: 'main', live: false,
};

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'repo-template-site' },
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch { return null; }
}

const fmtDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Active';

let cache: Promise<{ repo: RepoInfo; release: ReleaseInfo | null; commits: CommitInfo[] }> | null = null;

/** Memoised per build so hero badge, navbar and panel share one set of API calls. */
export function getGitHubData() {
  cache ??= (async () => {
    const [repo, release, commits] = await Promise.all([
      gh<any>(`/repos/${REPO}`),
      gh<any>(`/repos/${REPO}/releases/latest`),
      gh<any[]>(`/repos/${REPO}/commits?per_page=4`),
    ]);
    return {
      repo: repo ? {
        stars: repo.stargazers_count ?? 0,
        forks: repo.forks_count ?? 0,
        watchers: repo.subscribers_count ?? repo.watchers_count ?? 0,
        openIssues: repo.open_issues_count ?? 0,
        updated: fmtDate(repo.pushed_at),
        license: repo.license?.spdx_id ?? 'See repository',
        defaultBranch: repo.default_branch ?? 'main',
        live: true,
      } : fallback,
      release: release?.tag_name ? {
        tag: release.tag_name, name: release.name || release.tag_name,
        url: release.html_url, date: fmtDate(release.published_at),
      } : null,
      commits: Array.isArray(commits) ? commits.map((c) => ({
        sha: String(c.sha ?? '').slice(0, 7),
        message: String(c.commit?.message ?? '').split('\n')[0],
        url: c.html_url, date: fmtDate(c.commit?.author?.date),
      })).filter((c) => c.sha && c.message) : [],
    };
  })();
  return cache;
}
