import type { ReactNode } from "react";

/** 서브 페이지 상단 제목 영역 */
export function PageHero({ label, title, accent, desc }: { label?: string; title: string; accent?: string; desc?: ReactNode }) {
  return (
    <header className="pb-10 pt-2 sm:pb-12">
      {label && <p className="section-label">{label}</p>}
      <h1 className="mt-2 text-[1.75rem] font-bold sm:text-[2.1rem]">{accent ? `${title} ${accent}` : title}</h1>
      {desc && <p className="mt-3 max-w-2xl text-muted">{desc}</p>}
    </header>
  );
}

export function SectionHeading({ label, title, accent, desc, className = "" }: { label?: string; title: string; accent?: string; desc?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {label && <p className="section-label">{label}</p>}
      <h2 className="section-title mt-1">{accent ? `${title} ${accent}` : title}</h2>
      {desc && <p className="mt-1 text-sm text-muted">{desc}</p>}
    </div>
  );
}
