import type { Metadata } from "next";
import { PageHero, SectionHeading } from "@/components/PageHero";
import { FeaturedCard, sortFeatured } from "@/components/ProjectCard";
import ProjectFilter from "@/components/client/ProjectFilter";
import { getProjects } from "@/lib/queries";

export const metadata: Metadata = { title: "Projects", description: "대표 프로젝트와 과제, 개인·팀 프로젝트 아카이브" };

export default async function ProjectsPage() {
  const projects = await getProjects();
  const featured = sortFeatured(projects.filter((p) => p.featured));
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      <PageHero label="Projects" title="프로젝트" desc="대표 프로젝트와 강의 과제, 개인·팀 프로젝트." />

      {featured.length > 0 && (
        <section aria-label="대표 프로젝트" className="mb-16">
          <SectionHeading label="Featured" title="대표 프로젝트" />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {featured.map((p) => (
              <FeaturedCard key={p.id} p={p} />
            ))}
          </div>
        </section>
      )}

      <section aria-label="전체 프로젝트">
        <SectionHeading label="All Projects" title="과제와 개인·팀 작업" className="mb-6" />
        <ProjectFilter projects={others} />
      </section>
    </>
  );
}
