import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Download, Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "../data/portfolio";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ContactSectionProps {
  onCopyEmail: () => void;
  onCopyPhone: () => void;
}

export default function ContactSection({ onCopyEmail, onCopyPhone }: ContactSectionProps) {
  return (
    <footer
      id="contact"
      className="py-16 lg:py-20 border-t border-[var(--hairline)] scroll-mt-16 lg:scroll-mt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.44, ease: EASE }}
      >
        <div className="flex items-center gap-2.5 mb-3">
          <span className="keycap">06</span>
          <span className="text-sm text-[var(--muted)]">Contact</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
          Let&apos;s build something together
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] max-w-xl">
          Available for internships, junior roles, and project collaborations in AI agents, workflow
          automation, and full-stack web apps.
        </p>

        <div className="mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-2.5">
          <button
            type="button"
            onClick={onCopyEmail}
            className="w-full h-11 px-4 rounded-lg border border-[var(--hairline)] bg-[var(--bg)] flex items-center justify-between gap-3 text-left transition-[border-color,transform] duration-150 hover:border-[var(--hairline-strong)] active:scale-[0.98] cursor-pointer"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Mail className="h-4 w-4 text-[var(--muted)] shrink-0" strokeWidth={1.5} />
              <span className="text-sm text-[var(--ink)] truncate">{PROFILE.email}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] shrink-0">
              <Copy className="h-4 w-4" strokeWidth={1.5} />
              <span>Copy</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onCopyPhone}
            className="w-full h-11 px-4 rounded-lg border border-[var(--hairline)] bg-[var(--bg)] flex items-center justify-between gap-3 text-left transition-[border-color,transform] duration-150 hover:border-[var(--hairline-strong)] active:scale-[0.98] cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[var(--muted)] shrink-0" strokeWidth={1.5} />
              <span className="text-sm font-mono-tech text-[var(--ink)]">{PROFILE.phone}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)] shrink-0">
              <Copy className="h-4 w-4" strokeWidth={1.5} />
              <span>Copy</span>
            </span>
          </button>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-3 rounded-lg border border-[var(--hairline)] bg-[var(--bg)] inline-flex items-center justify-center gap-2 text-xs font-medium text-[var(--ink)] transition-colors duration-150 hover:border-[var(--hairline-strong)]"
            >
              <LinkedInIcon className="h-4 w-4 text-[var(--muted)]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-3 rounded-lg border border-[var(--hairline)] bg-[var(--bg)] inline-flex items-center justify-center gap-2 text-xs font-medium text-[var(--ink)] transition-colors duration-150 hover:border-[var(--hairline-strong)]"
            >
              <GitHubIcon className="h-4 w-4 text-[var(--muted)]" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.cvPath}
              download="Arunavo_Das_CV.pdf"
              className="h-10 px-3 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)] inline-flex items-center justify-center gap-2 text-xs font-medium btn-top-highlight transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              <span>CV PDF</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <p className="font-mono-tech">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <span>Command menu</span>
              <kbd className="keycap">K</kbd>
            </span>
            <a
              href="#story"
              className="inline-flex items-center gap-1 text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink)]"
            >
              <span>Back to top</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
