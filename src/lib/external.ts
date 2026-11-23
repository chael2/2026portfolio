import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getPosts, getProfile, getProjects, type PostItem, type ProjectItem } from "./queries";

/**
 * 외부 데이터 자동 반영 (Tistory RSS, GitHub API)
 * - 서버에서만 요청하므로 브라우저 CSP(connect-src)는 바꿀 필요 없음
 * - 성공하면 1시간 단위로 캐시, 실패하면 seed/DB 데이터로 대신 그리고 몇 분만 캐시
 * - /api/revalidate 호출 시 "posts", "github" 태그로 즉시 갱신
 */

const TIMEOUT_MS = 5000;
const MAX_POSTS = 6;

/* ── 공통 유틸 ─────────────────────────────────────────── */

const NAMED: Record<string, string> = {
  nbsp: " ", lt: "<", gt: ">", quot: '"', apos: "'", amp: "&",
  middot: "·", hellip: "…", ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", bull: "•", times: "×",
};

function decodeEntities(s: string) {
  return s
    .replace(/&amp;(?=[a-z]+;|#\d+;|#x[0-9a-f]+;)/gi, "&") // 이중 인코딩(&amp;middot;) 먼저 풀기
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, name: string) => NAMED[name.toLowerCase()] ?? m);
}

/** CDATA·HTML 태그를 걷어내고 순수 텍스트만 남김 (React가 텍스트로 이스케이프해 렌더링) */
function toText(raw = "") {
  const noCdata = raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  const decoded = decodeEntities(noCdata); // 이스케이프된 HTML이 들어오는 경우까지 처리
  return decodeEntities(decoded.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function truncate(s: string, n: number) {
  return s.length > n ? `${s.slice(0, n).trimEnd()}…` : s;
}

/** "[Linux]/[Linux]" 같은 카테고리 경로를 "Linux"로 정리 */
function cleanCategory(raw: string) {
  const last = raw.split("/").filter(Boolean).pop() ?? "";
  return last.replace(/^\[|\]$/g, "").trim();
}

/** 허용한 주소로 시작하는 https 링크만 통과 (javascript: 등 차단) */
function safeUrl(raw: string, allowedPrefix: string) {
  try {
    const u = new URL(raw.trim());
    const base = new URL(allowedPrefix);
    if (u.protocol !== "https:" || u.host !== base.host || !u.pathname.startsWith(base.pathname)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

async function fetchWithTimeout(url: string, init: RequestInit = {}) {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res;
}

function tagValue(item: string, tag: string) {
  return item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"))?.[1] ?? "";
}

/* ── Tistory RSS ──────────────────────────────────────── */

export type BlogPost = PostItem & { date?: string };

export async function getTistoryPosts(): Promise<BlogPost[]> {
  "use cache";
  cacheTag("posts");

  const profile = await getProfile();
  const blog = profile.links.blog.endsWith("/") ? profile.links.blog : `${profile.links.blog}/`;

  try {
    const xml = await (await fetchWithTimeout(`${blog}rss`)).text();
    const items = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];
    const posts = items
      .map((item): BlogPost | null => {
        const url = safeUrl(toText(tagValue(item, "link")), blog);
        const title = toText(tagValue(item, "title"));
        if (!url || !title) return null;
        const pub = Date.parse(toText(tagValue(item, "pubDate")));
        return {
          id: url,
          url,
          title: truncate(title, 80),
          tag: cleanCategory(toText(tagValue(item, "category"))),
          summary: truncate(toText(tagValue(item, "description")), 110),
          order: 0,
          date: Number.isNaN(pub) ? undefined : new Date(pub).toISOString(),
        };
      })
      .filter((p): p is BlogPost => p !== null)
      .slice(0, MAX_POSTS);

    if (posts.length > 0) {
      cacheLife("hours");
      return posts;
    }
    console.error("[rss] 글이 없어 seed 데이터로 표시");
  } catch (err) {
    console.error("[rss] Tistory RSS 조회 실패 → seed 데이터로 표시", err);
  }
  cacheLife("minutes");
  return getPosts();
}

/* ── GitHub API ───────────────────────────────────────── */

export type RepoItem = {
  id: string;
  name: string;
  url: string;
  title: string; // seed에 있으면 한글 제목, 없으면 저장소 이름
  summary: string;
  icon?: string;
  category?: string;
  kind?: string;
  stack: string[];
  stars: number;
  updatedAt?: string;
};

type GithubRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  pushed_at: string | null;
};

/** GitHub 목록에서 숨길 저장소 이름 (소문자) */
const HIDDEN_REPOS = new Set(["web_programming_midterm_demo"]);

const LANG_ICON: Record<string, string> = {
  JavaScript: "js",
  TypeScript: "js",
  HTML: "html",
  CSS: "css",
  Java: "java",
  Python: "python",
  "C++": "c",
  C: "c",
  Shell: "terminal",
};

function fromSeed(p: ProjectItem): RepoItem {
  return {
    id: p.id,
    name: p.githubUrl!.replace(/\/$/, "").split("/").pop()!,
    url: p.githubUrl!,
    title: p.title,
    summary: p.summary,
    icon: p.icon,
    category: p.category,
    kind: p.kind,
    stack: p.stack,
    stars: 0,
  };
}

export async function getGithubRepos(): Promise<{ repos: RepoItem[]; live: boolean }> {
  "use cache";
  cacheTag("github", "projects");

  const [profile, projects] = await Promise.all([getProfile(), getProjects()]);
  const user = profile.links.github.replace(/\/$/, "").split("/").pop()!;
  const seedRepos = projects.filter((p) => p.showOnGithub && p.githubUrl);

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    const res = await fetchWithTimeout(
      `https://api.github.com/users/${encodeURIComponent(user)}/repos?type=owner&sort=pushed&per_page=100`,
      { headers },
    );
    const data = (await res.json()) as GithubRepo[];
    if (!Array.isArray(data)) throw new Error("GitHub API 응답 형식이 예상과 다름");

    const byUrl = new Map(projects.filter((p) => p.githubUrl).map((p) => [p.githubUrl!.toLowerCase().replace(/\/$/, ""), p]));
    const repos = data
      .filter((r) => !r.fork && !r.archived && !HIDDEN_REPOS.has(r.name.toLowerCase()))
      .map((r): RepoItem | null => {
        const url = safeUrl(r.html_url, "https://github.com/");
        if (!url) return null;
        const seed = byUrl.get(url.toLowerCase().replace(/\/$/, ""));
        return {
          id: url,
          name: r.name,
          url,
          title: seed?.title ?? r.name,
          summary: seed?.summary ?? truncate(r.description ?? "", 120),
          icon: seed?.icon ?? (r.language ? LANG_ICON[r.language] : undefined),
          category: seed?.category,
          kind: seed?.kind,
          stack: seed?.stack ?? (r.language ? [r.language] : []),
          stars: r.stargazers_count,
          updatedAt: r.pushed_at ?? undefined,
        };
      })
      .filter((r): r is RepoItem => r !== null);

    if (repos.length > 0) {
      // 다른 계정 소유의 팀 저장소 등 API 목록에 없는 seed 항목은 뒤에 덧붙임
      const seen = new Set(repos.map((r) => r.url.toLowerCase().replace(/\/$/, "")));
      const extra = seedRepos
        .filter((p) => !seen.has(p.githubUrl!.toLowerCase().replace(/\/$/, "")))
        .map(fromSeed);
      cacheLife("hours");
      return { repos: [...repos, ...extra], live: true };
    }
  } catch (err) {
    console.error("[github] 저장소 조회 실패 → seed 데이터로 표시", err);
  }
  cacheLife("minutes");
  return { repos: seedRepos.map(fromSeed), live: false };
}
