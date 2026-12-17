import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Download, ExternalLink, Search, X } from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolio";
import { TOP_SECTIONS } from "./TopNav";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  group: string;
  hint: string;
  run: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const actions: PaletteAction[] = [
    ...TOP_SECTIONS.map((s) => ({
      id: `jump-${s.id}`,
      label: `Go to ${s.label}`,
      group: "Sections",
      hint: s.index,
      run: () => {
        document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    })),
    {
      id: "copy-email",
      label: `Copy email (${PROFILE.email})`,
      group: "Actions",
      hint: "Copy",
      run: () => {
        onCopyEmail();
        onClose();
      },
    },
    {
      id: "download-cv",
      label: "Download CV PDF",
      group: "Actions",
      hint: "PDF",
      run: () => {
        const a = document.createElement("a");
        a.href = PROFILE.cvPath;
        a.download = "Arunavo_Das_CV.pdf";
        a.click();
        onClose();
      },
    },
    {
      id: "open-linkedin",
      label: "Open LinkedIn profile",
      group: "Links",
      hint: "External",
      run: () => {
        window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "open-github",
      label: "Open GitHub profile",
      group: "Links",
      hint: "External",
      run: () => {
        window.open(PROFILE.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    ...PROJECTS.filter((p) => p.githubUrl).map((p) => ({
      id: `repo-${p.id}`,
      label: `Open ${p.title} repository`,
      group: "Projects",
      hint: "GitHub",
      run: () => {
        window.open(p.githubUrl, "_blank", "noopener,noreferrer");
        onClose();
      },
    })),
  ];

  const normalized = query.trim().toLowerCase();
  const visible = normalized
    ? actions.filter(
        (a) =>
          a.label.toLowerCase().includes(normalized) ||
          a.group.toLowerCase().includes(normalized)
      )
    : actions;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] overflow-hidden"
            style={{ boxShadow: "var(--shadow-float)" }}
          >
            <div className="flex items-center gap-3 px-4 h-12 border-b border-[var(--hairline)]">
              <Search className="h-4 w-4 text-[var(--muted)] shrink-0" strokeWidth={1.5} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <kbd className="keycap">Esc</kbd>
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2 space-y-0.5">
              {visible.length === 0 ? (
                <p className="py-8 text-center text-xs text-[var(--muted)]">
                  No matching commands
                </p>
              ) : (
                visible.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    onClick={action.run}
                    className="w-full h-9 px-3 rounded-lg flex items-center justify-between gap-3 text-left text-sm text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--surface-raised)] cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      {action.id === "copy-email" ? (
                        <Copy className="h-4 w-4 text-[var(--muted)] shrink-0" strokeWidth={1.5} />
                      ) : action.id === "download-cv" ? (
                        <Download className="h-4 w-4 text-[var(--muted)] shrink-0" strokeWidth={1.5} />
                      ) : (
                        <ExternalLink className="h-4 w-4 text-[var(--muted)] shrink-0" strokeWidth={1.5} />
                      )}
                      <span className="truncate">{action.label}</span>
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--muted)] shrink-0">
                      {action.hint}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
