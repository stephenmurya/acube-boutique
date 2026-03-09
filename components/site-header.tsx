"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const solidShell = isScrolled || isMenuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="page-shell pt-3 sm:pt-5">
        <div
          className={[
            "max-w-full rounded-[1.75rem] border px-3 py-3 transition-all duration-500 sm:rounded-full sm:px-6",
            solidShell
              ? "border-white/10 bg-[#111111]/85 text-white shadow-soft backdrop-blur-xl"
              : "border-transparent bg-transparent text-white",
          ].join(" ")}
        >
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
              <span className="rounded-full border border-current/20 p-2">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-lg leading-none tracking-[0.06em] sm:text-xl sm:tracking-[0.08em]">
                  ACube
                </p>
                <p className="truncate text-[0.55rem] uppercase tracking-[0.24em] text-current/60 sm:text-[0.6rem] sm:tracking-[0.35em]">
                  Boutique
                </p>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={[
                      "text-sm tracking-[0.2em] uppercase transition-colors",
                      isActive ? "text-accent" : "text-current/80 hover:text-current",
                    ].join(" ")}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <p className="text-xs uppercase tracking-[0.3em] text-current/55">
                Wuse, Abuja
              </p>
              <Link
                href="/visit"
                className="rounded-full bg-accent px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                Visit Boutique
              </Link>
            </div>

            <button
              type="button"
              aria-label="Toggle navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="shrink-0 rounded-full border border-current/15 p-2 lg:hidden"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {isMenuOpen ? (
            <nav className="mt-5 grid gap-3 border-t border-white/10 pt-4 lg:hidden">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={[
                      "rounded-2xl px-3 py-3 text-sm uppercase tracking-[0.2em] transition-colors sm:tracking-[0.25em]",
                      isActive
                        ? "bg-white/10 text-accent"
                        : "bg-white/5 text-white/80 hover:bg-white/10 hover:text-white",
                    ].join(" ")}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/visit"
                className="rounded-2xl bg-accent px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-white sm:tracking-[0.25em]"
              >
                Visit Boutique
              </Link>
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  );
}
