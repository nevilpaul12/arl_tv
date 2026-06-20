"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type NavLink = { id: string; label: string };

const LINKS: NavLink[] = [
  { id: "hero", label: "TV's" },
  { id: "story", label: "About Us" },
  { id: "voices", label: "Testimonials" },
  { id: "features", label: "Features" },
];

/**
 * Glassmorphic bar pinned to the TOP of the viewport: frosted warm-tinted
 * surface, ARL wordmark left, centered links with an orange active-underline,
 * and a Buy Now CTA. A scrollspy highlights the section currently in view.
 */
export function Navbar() {
  const [active, setActive] = useState<string>("hero");

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-black/60 via-[#2a1a0f]/55 to-black/60 px-4 py-3 backdrop-blur-2xl shadow-[0_10px_40px_-16px_rgb(0_0_0/0.8),inset_0_1px_0_0_rgb(255_255_255/0.06)] sm:px-6">
        {/* Brand */}
        <a
          href="#hero"
          aria-label="ARL TV — back to top"
          className="flex shrink-0 items-center"
        >
          <span className="relative inline-flex flex-col leading-none">
            <span className="flex items-start text-2xl font-black tracking-tight text-foreground">
              ARL
              <span className="ml-0.5 mt-0.5 text-[0.6rem] text-primary">®</span>
            </span>
            <span className="mt-0.5 text-[0.5rem] font-medium uppercase tracking-[0.3em] text-muted-foreground">
              Beyond Imagination
            </span>
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 h-3 w-12 rounded-full border-b-2 border-primary/80 [transform:skewX(-12deg)]"
            />
          </span>
        </a>

        {/* Links */}
        <ul className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-2 [&::-webkit-scrollbar]:hidden">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative block whitespace-nowrap px-2 py-1 text-sm font-medium transition-colors duration-300 sm:px-3 sm:text-base",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-2 right-2 h-0.5 rounded-full bg-primary transition-transform duration-300 sm:left-3 sm:right-3",
                      isActive ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="shrink-0 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-primary-foreground transition-[transform,box-shadow] duration-300 hover:shadow-[0_8px_28px_-8px_rgb(var(--glow)/0.9)] active:scale-95 sm:px-6 sm:text-sm"
        >
          Buy&nbsp;Now
        </a>
      </div>
    </nav>
  );
}
