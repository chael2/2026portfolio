"use client";

import { useState } from "react";
import type { ProjectItem } from "@/lib/queries";
import { ProjectCard } from "../ProjectCard";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "security", label: "Security" },
  { key: "hardware", label: "Hardware" },
  { key: "study", label: "Study" },
] as const;

/** 카테고리 탭 필터 */
export default function ProjectFilter({ projects }: { projects: ProjectItem[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const count = (k: string) => (k === "all" ? projects.length : projects.filter((p) => p.category === k).length);
  const available = FILTERS.filter((f) => count(f.key) > 0);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-x-5 gap-y-1 text-sm" role="group" aria-label="프로젝트 분류">
        {available.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`py-1 transition ${
              filter === f.key ? "font-semibold text-ink underline decoration-2 underline-offset-[6px]" : "text-muted hover:text-ink"
            }`}
          >
            {f.label} <span className="font-mono text-xs text-muted">{count(f.key)}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.id} p={p} />
        ))}
      </div>
    </>
  );
}
