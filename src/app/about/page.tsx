import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { getProfile, getSkills } from "@/lib/queries";

export const metadata: Metadata = { title: "About", description: "프로필과 기술 스택 소개" };

const GROUP_LABEL: Record<string, string> = { language: "Languages", framework: "Frameworks & DB", tool: "Tools & OS" };
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default async function AboutPage() {
  const [profile, skills] = await Promise.all([getProfile(), getSkills()]);
  const groups = Object.keys(GROUP_LABEL)
    .map((g) => ({ key: g, label: GROUP_LABEL[g], items: skills.filter((s) => s.group === g) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero label="Profile" title="About Me" desc={profile.tagline} />

      <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
        {/* 좌측: 프로필 (PC에서는 스크롤 시 고정) */}
        <aside className="space-y-6 lg:sticky lg:top-20">
          <div className="glow-card p-6">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt={`${profile.name} 프로필 사진`}
                width={192}
                height={192}
                quality={90}
                priority
                className="size-24 rounded-full border border-line object-cover"
              />
            ) : (
              <div className="grid size-24 place-items-center rounded-full border border-line bg-surface-2 text-3xl font-bold" aria-hidden>
                {profile.name.slice(0, 1)}
              </div>
            )}
            <h2 className="mt-4 text-xl font-bold">{profile.name}</h2>
            <p className="mt-0.5 text-sm text-muted">
              {profile.headline} · {profile.handle}
            </p>
            <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-[15px]">
              <li><a href={profile.links.github} {...ext} className="link">GitHub</a></li>
              <li><a href={profile.links.blog} {...ext} className="link">블로그</a></li>
              {profile.links.email && (
                <li><a href={`mailto:${profile.links.email}`} className="link">{profile.links.email}</a></li>
              )}
            </ul>
          </div>

          <div className="glow-card p-6">
            <h2 className="section-label">Fields</h2>
            <ul className="mt-3 space-y-2.5">
              {profile.fields.map((f) => (
                <li key={f.label} className="flex items-center gap-2.5 text-[15px]">
                  <Icon name={f.icon} className="size-4 shrink-0 text-muted" />
                  {f.label}
                </li>
              ))}
            </ul>
          </div>

          {profile.certifications?.length > 0 && (
            <div className="glow-card p-6">
              <h2 className="section-label">Certificates</h2>
              <ul className="mt-3 space-y-2.5">
                {profile.certifications.map((c) => (
                  <li key={c.name} className="text-[15px]">
                    {c.name}
                    {(c.issuer || c.date) && (
                      <span className="block text-sm text-muted">{[c.issuer, c.date].filter(Boolean).join(" · ")}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* 우측: 소개 + 기술 스택 */}
        <div className="space-y-6">
          <section className="glow-card p-6 sm:p-8">
            <h2 className="section-label">Introduction</h2>
            <p className="mt-3 text-[17px] leading-[1.85]">{profile.about}</p>
          </section>

          <section className="glow-card p-6 sm:p-8" aria-labelledby="stack">
            <h2 className="section-label" id="stack">Tech Stack</h2>
            <dl className="mt-3">
              {groups.map((g) => (
                <div key={g.key} className="grid gap-1 border-t border-line py-4 first:border-t-0 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="text-sm font-semibold text-muted">{g.label}</dt>
                  <dd>
                    <ul className="space-y-1">
                      {g.items.map((s) => (
                        <li key={s.id}>
                          {s.name}
                          {s.note && <span className="text-muted"> · {s.note}</span>}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <Link href="/guestbook" className="glow-card group flex items-center justify-between gap-4 p-6">
            <div>
              <p className="section-label">Guestbook</p>
              <p className="mt-1 text-[17px] font-semibold">방명록 남기기</p>
            </div>
            <span className="text-muted transition group-hover:text-primary" aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </>
  );
}
