import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "../data/portfolio";

type FilterValue = "all" | ProjectCategory;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ai-automation", label: "AI & automation" },
  { value: "coursework", label: "Coursework" },
  { value: "research", label: "Research" },
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="py-16 lg:py-20 border-t border-[var(--hairline)] scroll-mt-16 lg:scroll-mt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.42, ease: EASE }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
      >
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="keycap">03</span>
            <span className="text-sm text-[var(--muted)]">Selected work</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
            Projects and builds
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label="Filter projects"
        >
          {FILTERS.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.value)}
                className={`relative h-8 px-3 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projects-filter-tab"
                    transition={{ duration: 0.26, ease: EASE }}
                    className="absolute inset-0 rounded-lg bg-[var(--surface-raised)] border border-[var(--hairline-strong)] btn-top-highlight"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Clean 2-column editorial grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.04,
                ease: EASE,
                layout: { duration: 0.3, ease: EASE },
              }}
              className="group rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 transition-[border-color,transform] duration-200 hover:border-[var(--hairline-strong)] hover:-translate-y-0.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="keycap">{project.index}</span>
                  <span className="text-xs text-[var(--muted)]">{project.categoryLabel}</span>
                </div>
                <span className="text-xs font-mono-tech text-[var(--muted)]">
                  {project.originLabel}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-medium tracking-[-0.01em] text-[var(--ink)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                {project.title}
              </h3>
              <p className="mt-0.5 text-sm text-[var(--muted)]">{project.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-1 rounded-[6px] border border-[var(--hairline)] bg-[var(--bg)] text-xs font-mono-tech text-[var(--ink-secondary)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] transition-colors duration-150 hover:text-[var(--accent)] cursor-pointer"
                >
                  <span>Read case study</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[var(--muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </button>

                <div className="flex items-center gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink)]"
                    >
                      <GitHubIcon className="h-4 w-4 text-[var(--muted)]" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] transition-opacity duration-150 hover:opacity-80"
                    >
                      <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                      <span>Live demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.24, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] p-6 sm:p-8"
              style={{ boxShadow: "var(--shadow-float)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="keycap">{selected.index}</span>
                  <span className="text-xs font-mono-tech text-[var(--muted)]">
                    {selected.originLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study"
                  className="inline-flex items-center gap-1.5 h-8 px-2 rounded-lg border border-[var(--hairline)] text-xs text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--hairline-strong)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <kbd className="keycap">Esc</kbd>
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <h3
                id="case-study-title"
                className="mt-4 text-2xl font-medium tracking-[-0.015em] text-[var(--ink)]"
              >
                {selected.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">{selected.subtitle}</p>

              {selected.statusNote && (
                <div className="mt-4 rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-raised)] px-4 py-3 text-xs text-[var(--ink-secondary)]">
                  {selected.statusNote}
                </div>
              )}

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <div>
                  <h4 className="text-xs font-medium text-[var(--muted)] mb-1.5">Overview</h4>
                  <p>{selected.summary}</p>
                </div>

                <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg)] p-4">
                  <h4 className="text-xs font-medium text-[var(--accent)] mb-1.5">My exact role</h4>
                  <p className="text-[var(--ink)]">{selected.myRole}</p>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-[var(--muted)] mb-2">Highlights</h4>
                  <ul className="space-y-2">
                    {selected.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--muted)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {(selected.githubUrl || selected.liveUrl) && (
                <div className="mt-6 pt-5 border-t border-[var(--hairline)] flex flex-wrap items-center gap-3">
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)] inline-flex items-center gap-2 text-sm font-medium transition-opacity duration-150 hover:opacity-90"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>Open repository</span>
                    </a>
                  )}
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-raised)] text-[var(--ink)] inline-flex items-center gap-2 text-sm font-medium transition-colors duration-150 hover:border-[var(--accent)]"
                    >
                      <ExternalLink className="h-4 w-4 text-[var(--muted)]" strokeWidth={1.5} />
                      <span>Open live demo</span>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
