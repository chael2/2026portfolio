import Link from "next/link";
import { getProfile } from "@/lib/queries";

export default async function Footer() {
  const profile = await getProfile();
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© 2026 {profile.name}</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          <li><a href={profile.links.github} {...ext} className="hover:text-ink">GitHub</a></li>
          <li><a href={profile.links.blog} {...ext} className="hover:text-ink">블로그</a></li>
          {profile.links.email && (
            <li><a href={`mailto:${profile.links.email}`} className="hover:text-ink">메일</a></li>
          )}
          <li><Link href="/login" className="hover:text-ink">관리자</Link></li>
        </ul>
      </div>
    </footer>
  );
}
