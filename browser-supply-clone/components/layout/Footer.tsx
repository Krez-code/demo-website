import Link from "next/link";
import Image from "next/image";
import footerData from "@/data/footer.json";
import { type FooterData } from "@/types";

const footer = footerData as FooterData;

function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
    </svg>
  );
}

function BrowserSupplyLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="white" />
      <path d="M8 10h16M8 16h11M8 22h7" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-background border-t border-border" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12 flex flex-col md:flex-row justify-between gap-10">
          {/* Brand column */}
          <div className="flex flex-col gap-4 max-w-[220px]">
            <Link
              href={footer.logo.href}
              className="flex items-center gap-2 text-white font-semibold text-sm"
              aria-label="NexFrame Home"
            >
              <BrowserSupplyLogo />
              <span>{footer.logo.text}</span>
            </Link>
            <p className="text-[13px] text-text-muted leading-relaxed">
              {footer.tagline}
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-1 -ml-2">
              {footer.social.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 text-white/40 hover:text-white transition-colors duration-150 rounded-lg hover:bg-white/5"
                  id={`footer-social-${social.icon}`}
                >
                  {social.icon === "x" ? <XIcon /> : <YouTubeIcon />}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="flex gap-12 sm:gap-16">
            {footer.columns.map((column, colIndex) => (
              <nav key={colIndex} aria-label={`Footer navigation ${colIndex + 1}`}>
                <ul className="space-y-3" role="list">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13px] text-text-muted hover:text-white transition-colors duration-150"
                        id={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Copyright bar */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[13px] text-[#ababab]">
            © 2026 NexFrame. <strong className="text-white font-medium">Framer</strong> website templates
          </p>
          <div className="text-[13px] text-[#ababab] flex items-center gap-2">
            Created by{" "}
            <a
              href="https://x.com/ramishaziz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-medium hover:text-white/80 transition-colors flex items-center gap-2"
            >
              <Image src="https://framerusercontent.com/images/R23VjP4uUuU8W32qC0L8kYnQYw.jpg" width={20} height={20} alt="Ramish Aziz" className="w-5 h-5 rounded-full object-cover" />
              Ramish Aziz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
