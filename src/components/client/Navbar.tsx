"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/github", label: "GitHub" },
  { href: "/projects", label: "Projects" },
  { href: "/security", label: "Security" },
  { href: "/guestbook", label: "Guestbook" },
];

export default function Navbar({ name, handle }: { name: string; handle: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Esc로 메뉴 닫기 (링크를 누를 때도 닫음)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface-strong backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="주요 메뉴">
        <Link href="/" className="logo flex items-baseline gap-2" onClick={() => setOpen(false)}>
          {name}
          <span className="font-mono text-xs font-normal text-muted">{handle}</span>
        </Link>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-5 text-[15px] lg:flex lg:pr-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`py-2 transition ${isActive(n.href) ? "font-semibold text-ink" : "text-muted hover:text-ink"}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 place-items-center rounded-md px-2 text-sm font-medium text-ink hover:bg-surface-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "닫기" : "메뉴"}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-4 pb-3 pt-1 lg:hidden">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block py-3 text-base ${isActive(n.href) ? "font-semibold text-ink" : "text-muted"}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
