"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "career", label: "Career" },
  { id: "accomplishments", label: "Accomplishments" },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id") ?? "hero";
            setActiveId(id);
            break;
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    document.querySelectorAll("section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-md transition-colors duration-300 supports-[backdrop-filter]:bg-[var(--color-bg)]/80">
      <nav className="mx-auto flex max-w-[var(--max-content)] items-center justify-between px-6 py-4 sm:px-8">
        <Link
          href="/#hero"
          className="font-heading text-xl font-semibold text-[var(--color-text)] transition-colors duration-300 hover:text-[var(--color-accent)]"
          onClick={handleNavClick}
        >
          Vishal Patel
        </Link>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-[var(--color-text)] transition-colors duration-300 hover:bg-[var(--color-accent)]/10 hover:text-[var(--color-accent)] md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <ul
          className={`absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-[var(--color-border)] bg-[var(--color-bg)] px-6 py-4 md:static md:flex md:flex-row md:gap-6 md:border-0 md:bg-transparent md:px-0 md:py-0 ${
            mobileOpen ? "flex" : "hidden md:flex"
          }`}
        >
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <Link
                href={`/#${id}`}
                onClick={handleNavClick}
                className={`block rounded px-3 py-2 text-sm font-medium transition-colors duration-300 md:px-0 md:py-0 ${
                  activeId === id
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-accent)]"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
