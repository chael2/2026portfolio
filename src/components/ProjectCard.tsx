import Link from "next/link";
import { LinkButtons } from "./LinkButtons";
import type { ProjectItem } from "@/lib/queries";

const KIND: Record<string, string> = { team: "팀", personal: "개인", assignment: "과제" };

export function ProjectCard({ p }: { p: ProjectItem }) {
  const meta = [KIND[p.kind] ?? p.kind, p.badge].filter(Boolean).join(" · ");
  return (
    <article className="glow-card flex h-full flex-col p-5 sm:p-6">
      <p className="font-mono text-xs text-muted">
        {meta}
        {p.inProgress && " · 개발 중"}
      </p>
      <h3 className="mt-2 text-[17px] font-semibold leading-snug">
        <Link href={`/projects/${p.slug}`} className="hover:text-primary hover:underline hover:underline-offset-4">
          {p.title}
        </Link>
      </h3>
      <p className="mt-1.5 flex-1 text-[15px] text-muted">{p.summary}</p>
      {p.stack?.length > 0 && <p className="mt-4 font-mono text-xs text-muted">{p.stack.join(", ")}</p>}
      {p.githubUrl || p.deployUrl ? (
        <LinkButtons githubUrl={p.githubUrl} deployUrl={p.deployUrl} size="sm" className="mt-4 border-t border-line pt-3" />
      ) : (
        <p className="mt-4 border-t border-line pt-3 text-sm text-muted">공개 저장소 없음</p>
      )}
    </article>
  );
}

const FEATURED_LABEL: Record<string, string> = { team: "대표 팀 프로젝트", personal: "대표 개인 프로젝트", assignment: "대표 프로젝트" };

/** 대표 프로젝트를 팀 → 개인 순으로 정렬 */
export function sortFeatured(list: ProjectItem[]) {
  const rank: Record<string, number> = { team: 0, personal: 1, assignment: 2 };
  return [...list].sort((a, b) => (rank[a.kind] ?? 9) - (rank[b.kind] ?? 9) || a.order - b.order);
}

/** 대표 프로젝트 카드: 맡은 일과 핵심 내용까지 보여 줌 */
export function FeaturedCard({ p, compact = false }: { p: ProjectItem; compact?: boolean }) {
  const highlights = compact ? p.highlights?.slice(0, 3) : p.highlights;
  return (
    <article className="glow-card flex h-full flex-col p-6 sm:p-8">
      <p className="text-sm font-semibold text-primary">
        {FEATURED_LABEL[p.kind] ?? "대표 프로젝트"}
        {p.inProgress && <span className="font-normal text-muted"> · 개발 중</span>}
      </p>
      <h3 className="mt-2 text-xl font-bold leading-snug sm:text-[1.35rem]">
        <Link href={`/projects/${p.slug}`} className="hover:text-primary hover:underline hover:underline-offset-4">
          {p.title}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] text-muted">{p.summary}</p>
      {p.role && (
        <p className="mt-3 text-[15px]">
          <span className="text-muted">맡은 일 </span>
          {p.role}
        </p>
      )}
      {highlights && highlights.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] text-muted marker:text-line-strong">
          {highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <div className="flex-1" />
      {p.stack?.length > 0 && <p className="mt-5 font-mono text-xs text-muted">{[p.period, p.stack.join(", ")].filter(Boolean).join(" — ")}</p>}
      {p.githubUrl || p.deployUrl ? (
        <LinkButtons githubUrl={p.githubUrl} deployUrl={p.deployUrl} className="mt-4 border-t border-line pt-3" />
      ) : (
        <p className="mt-4 border-t border-line pt-3 text-sm text-muted">공개 저장소 없음</p>
      )}
    </article>
  );
}
