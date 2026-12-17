import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolio";

interface TopNavProps {
  onOpenPalette: () => void;
}

export const TOP_SECTIONS = [
  { id: "story", index: "01", label: "Story" },
  { id: "workflow", index: "02", label: "Workflow" },
  { id: "projects", index: "03", label: "Projects" },
  { id: "skills", index: "04", label: "Skills" },
  { id: "education", index: "05", label: "Education" },
  { id: "contact", index: "06", label: "Contact" },
] as const;

export default function TopNav({ onOpenPalette }: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled
          ? "bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--hairline)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#story"
          className="text-sm sm:text-base font-medium text-[var(--ink)] tracking-tight transition-opacity duration-150 hover:opacity-80"
        >
          {PROFILE.name}
        </a>

        <div className="hidden md:flex items-center gap-1">
          {TOP_SECTIONS.filter((s) => s.id !== "story").map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="h-9 px-3 rounded-lg inline-flex items-center text-sm text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink)] hover:bg-[var(--surface-raised)]/80"
            >
              {sec.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command menu"
            title="Command menu (K)"
            className="hidden sm:inline-flex items-center gap-2 h-9 px-2.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface)]/80 text-xs text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--hairline-strong)] hover:text-[var(--ink)] cursor-pointer"
          >
            <span>Menu</span>
            <kbd className="keycap">K</kbd>
          </button>

          <a
            href={PROFILE.cvPath}
            download="Arunavo_Das_CV.pdf"
            className="hidden sm:inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)] text-sm font-medium btn-top-highlight transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]"
          >
            <Download className="h-4 w-4" strokeWidth={1.5} />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden h-9 w-9 rounded-lg border border-[var(--hairline)] bg-[var(--surface)]/80 inline-flex items-center justify-center text-[var(--ink)] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--hairline)] bg-[var(--bg)]/95 backdrop-blur-md px-6 py-4 flex flex-col gap-1">
          {TOP_SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={() => setMobileOpen(false)}
              className="h-10 px-3 rounded-lg inline-flex items-center gap-3 text-sm text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-raised)]"
            >
              <span className="font-mono-tech text-xs text-[var(--muted)]">{sec.index}</span>
              <span>{sec.label}</span>
            </a>
          ))}
          <a
            href={PROFILE.cvPath}
            download="Arunavo_Das_CV.pdf"
            onClick={() => setMobileOpen(false)}
            className="mt-2 h-11 px-4 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)] inline-flex items-center justify-center gap-2 text-sm font-medium"
          >
            <Download className="h-4 w-4" strokeWidth={1.5} />
            <span>Download CV</span>
          </a>
        </div>
      )}
    </header>
  );
}
