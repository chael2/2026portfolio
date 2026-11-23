import Link from "next/link";
import CyberTerminal from "@/components/client/CyberTerminal";
import { FeaturedCard, sortFeatured } from "@/components/ProjectCard";
import { getProfile, getProjects, getSkills } from "@/lib/queries";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default async function HomePage() {
  const [profile, projects, skills] = await Promise.all([getProfile(), getProjects(), getSkills()]);
  const featured = sortFeatured(projects.filter((p) => p.featured));
  // 대표 프로젝트가 없으면 현재 수업 프로젝트를 대신 보여 줌
  const top = featured.length > 0 ? featured : projects.filter((p) => p.isCurrentCourse);

  const hubs = [
    { href: "/about", title: "About", desc: "관심 분야와 기술 스택" },
    { href: "/blog", title: "Blog", desc: "Linux, CTF 풀이 기록" },
    { href: "/github", title: "GitHub", desc: "주요 저장소와 코드" },
    { href: "/projects", title: "Projects", desc: `대표 프로젝트와 과제, 개인·팀 프로젝트 ${projects.length}개` },
    { href: "/security", title: "Security", desc: "보안 헤더, 로그인, 입력 검증 등 이 사이트에 적용한 설정" },
    { href: "/guestbook", title: "Guestbook", desc: "방문 소감이나 하고 싶은 말 남기기" },
  ];

  return (
    <>
      {/* 소개 + 터미널: 모바일 1열 → PC 2열 */}
      <section className="grid items-center gap-10 pb-4 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <p className="text-sm font-medium text-muted">{profile.headline}</p>
          <h1 className="mt-2 text-[2rem] font-bold leading-tight sm:text-[2.5rem]">안녕하세요, {profile.name}입니다</h1>
          <p className="mt-5 max-w-xl text-[17px] leading-[1.8] text-muted">
            {profile.intro} {profile.about}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link href="/projects" className="btn btn-primary">
              프로젝트 보기
            </Link>
            <Link href="/about" className="btn btn-ghost">
              소개 보기
            </Link>
          </div>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
            <a href={profile.links.github} {...ext} className="link">GitHub</a>
            <a href={profile.links.blog} {...ext} className="link">블로그</a>
            {profile.links.email && (
              <a href={`mailto:${profile.links.email}`} className="link">{profile.links.email}</a>
            )}
          </p>
        </div>

        <CyberTerminal
          profile={{ name: profile.name, handle: profile.handle, headline: profile.headline }}
          skills={skills.map((s) => ({ name: s.name, note: s.note }))}
          projects={projects.map((p) => ({ title: p.title, badge: p.badge, summary: p.summary, kind: p.kind, deployUrl: p.deployUrl, githubUrl: p.githubUrl }))}
        />
      </section>

      {/* 대표 프로젝트 */}
      {top.length > 0 && (
        <section className="mt-16 sm:mt-20" aria-labelledby="featured">
          <h2 id="featured" className="section-title">{featured.length > 0 ? "대표 프로젝트" : "지금 만들고 있는 것"}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {top.map((p) => (
              <FeaturedCard key={p.id} p={p} compact />
            ))}
          </div>
        </section>
      )}

      {/* 페이지 바로가기: 1열 → sm 2열 → lg 4열 */}
      <section className="mt-16 sm:mt-20" aria-labelledby="overview">
        <h2 id="overview" className="section-title">둘러보기</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hubs.map((h) => (
            <Link key={h.href} href={h.href} className="glow-card group flex min-h-36 flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="text-[17px] font-semibold">{h.title}</h3>
                <p className="mt-1.5 text-[15px] text-muted">{h.desc}</p>
              </div>
              <span className="mt-5 text-sm text-muted transition group-hover:text-primary" aria-hidden>
                바로가기 →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
