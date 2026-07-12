"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import navigationData from "@/data/navigation.json";
import { type NavigationData } from "@/types";

const nav = navigationData as NavigationData;

/* ─────────── Icon components ─────────── */
function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
    </svg>
  );
}

function LogoIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="white" />
      <path d="M8 10.5h16M8 16h11M8 21.5h7" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? (
        <>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </>
      ) : (
        <>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </>
      )}
    </svg>
  );
}

/* ─────────── Navbar ─────────── */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Scroll detection */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll(); // run once on mount
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close mobile on route change */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
  }, [pathname]);

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-black/80 backdrop-blur-2xl border-b border-white/[0.07]"
            : "bg-transparent"
        )}
        role="banner"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <nav
            className="h-14 flex items-center justify-between gap-4"
            aria-label="Main navigation"
          >
            {/* ── Logo ── */}
            <Link
              href={nav.logo.href}
              className="flex items-center gap-2.5 font-semibold text-sm text-white shrink-0 hover:opacity-90 transition-opacity"
              aria-label="NexFrame — home"
              id="nav-logo"
            >
              <LogoIcon />
              <span className="hidden sm:inline tracking-tight">
                {nav.logo.text}
              </span>
            </Link>

            {/* ── Centre nav links (desktop) ── */}
            <ul
              className="hidden md:flex items-center gap-0.5"
              role="list"
            >
              {nav.links.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      className={cn(
                        "group relative block overflow-hidden px-3 py-1.5 rounded-lg text-[14px] font-semibold transition-colors duration-150",
                        active
                          ? "text-white"
                          : "text-white/80 hover:text-white"
                      )}
                    >
                      {/* Text roll animation wrapper */}
                      <span className="relative flex flex-col transition-transform duration-300 group-hover:-translate-y-full">
                        <span className="block">{link.label}</span>
                        <span className="absolute top-full left-0 block">{link.label}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* ── Right side ── */}
            <div className="flex items-center gap-1.5">
              {/* Social icons */}
              <div className="hidden md:flex items-center gap-0.5 mr-1">
                {nav.social.map((s) => (
                  <a
                    key={s.icon}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    id={`nav-social-${s.icon}`}
                    className="p-2 text-white/40 hover:text-white transition-colors duration-150 rounded-lg hover:bg-white/5"
                  >
                    {s.icon === "x" ? <XIcon /> : <YouTubeIcon />}
                  </a>
                ))}
              </div>

              {/* CTA button */}
              <Link
                href={nav.cta.href}
                id="nav-cta-bundle"
                className={cn(
                  "px-[16px] py-[10px] text-[13px] font-semibold rounded-[8px] transition-all duration-200",
                  isActive(nav.cta.href)
                    ? "bg-white text-black"
                    : "text-white bg-white/10 hover:bg-white/20"
                )}
              >
                {nav.cta.label}
              </Link>

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 text-white/60 hover:text-white transition-colors rounded-lg hover:bg-white/5 -mr-1"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                id="nav-mobile-toggle"
              >
                <MenuIcon open={mobileOpen} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* ── Mobile menu overlay ── */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col pt-14"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="px-5 py-6 flex flex-col gap-1">
            {/* Page links */}
            {nav.links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "block px-4 py-3 rounded-xl text-[15px] font-medium transition-colors",
                    active
                      ? "text-white bg-white/8"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Bundle CTA */}
            <Link
              href={nav.cta.href}
              className="mt-3 block w-full text-center px-4 py-3 rounded-xl text-[15px] font-semibold bg-white text-black hover:bg-white/90 transition-colors"
            >
              {nav.cta.label}
            </Link>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/10">
              {nav.social.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="p-2.5 text-white/50 hover:text-white transition-colors rounded-xl hover:bg-white/8"
                >
                  {s.icon === "x" ? <XIcon /> : <YouTubeIcon />}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
