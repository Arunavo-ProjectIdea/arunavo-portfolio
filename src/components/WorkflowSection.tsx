import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { WORKFLOW_TRACES } from "../data/portfolio";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function WorkflowSection() {
  const [selectedId, setSelectedId] = useState(WORKFLOW_TRACES[0].id);
  const [activeStep, setActiveStep] = useState(0);
  const [runSeed, setRunSeed] = useState(0);

  const activeTrace =
    WORKFLOW_TRACES.find((t) => t.id === selectedId) ?? WORKFLOW_TRACES[0];

  useEffect(() => {
    setActiveStep(0);
    const timers: number[] = [];
    for (let i = 1; i < activeTrace.steps.length; i++) {
      timers.push(
        window.setTimeout(() => {
          setActiveStep(i);
        }, i * 360)
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [selectedId, runSeed, activeTrace.steps.length]);

  const progressFraction = (activeStep + 1) / activeTrace.steps.length;

  return (
    <section
      id="workflow"
      className="py-16 lg:py-20 border-t border-[var(--hairline)] scroll-mt-16 lg:scroll-mt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.42, ease: EASE }}
        className="mb-6"
      >
        <div className="flex items-center gap-2.5 mb-3">
          <span className="keycap">02</span>
          <span className="text-sm text-[var(--muted)]">Workflow trace</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
          From idea to shipped software
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          Select a build to inspect how my idea, architecture spec, and AI coding agent execution fit
          together step by step.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.46, ease: EASE }}
        className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] overflow-hidden"
      >
        {/* Tabs + controls */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--hairline)] flex flex-wrap items-center justify-between gap-2.5">
          <div
            className="flex flex-wrap items-center gap-1"
            role="tablist"
            aria-label="Select project trace"
          >
            {WORKFLOW_TRACES.map((trace) => {
              const isActive = trace.id === activeTrace.id;
              return (
                <button
                  key={trace.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(trace.id)}
                  className={`relative h-8 px-3 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workflow-active-tab"
                      transition={{ duration: 0.26, ease: EASE }}
                      className="absolute inset-0 rounded-lg bg-[var(--surface-raised)] border border-[var(--hairline-strong)] btn-top-highlight"
                    />
                  )}
                  <span className="relative z-10">{trace.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setRunSeed((n) => n + 1)}
              className="h-8 px-2.5 rounded-lg border border-[var(--hairline)] text-xs font-medium text-[var(--ink-secondary)] inline-flex items-center gap-1.5 transition-colors duration-150 hover:border-[var(--hairline-strong)] hover:text-[var(--ink)] active:scale-[0.98] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[var(--muted)]" strokeWidth={1.5} />
              <span>Replay</span>
            </button>
            <a
              href={activeTrace.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] transition-opacity duration-150 hover:opacity-80"
            >
              <span>Repo</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>

        {/* Prompt strip */}
        <div className="px-4 sm:px-5 py-3 border-b border-[var(--hairline)] bg-[var(--bg-deep)]/60">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeTrace.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="font-mono-tech text-xs text-[var(--ink-secondary)] leading-relaxed"
            >
              <span className="text-[var(--muted)] mr-2">Prompt:</span>
              {activeTrace.promptSnippet}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Hairline animated progress beam */}
        <div className="h-[2px] w-full bg-[var(--hairline)] overflow-hidden">
          <motion.div
            className="h-full bg-[var(--accent)] origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progressFraction }}
            transition={{ duration: 0.32, ease: EASE }}
          />
        </div>

        {/* Clean 4-column desktop grid */}
        <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {activeTrace.steps.map((step, idx) => {
            const isReached = idx <= activeStep;
            const isCurrent = idx === activeStep;
            return (
              <motion.button
                type="button"
                key={`${activeTrace.id}-${runSeed}-${step.index}`}
                onClick={() => setActiveStep(idx)}
                initial={{ opacity: 0, y: 10 }}
                animate={isReached ? { opacity: 1, y: 0 } : { opacity: 0.32, y: 4 }}
                transition={{ duration: 0.34, ease: EASE }}
                className={`text-left rounded-xl border p-4 flex flex-col justify-between transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 cursor-pointer ${
                  isCurrent
                    ? "border-[var(--accent)]/60 bg-[var(--surface-raised)]/70"
                    : "border-[var(--hairline)] bg-[var(--bg)] hover:border-[var(--hairline-strong)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="keycap">{step.index}</span>
                    <span
                      className={`text-xs font-medium ${
                        isCurrent ? "text-[var(--accent)]" : "text-[var(--muted)]"
                      }`}
                    >
                      {step.actor}
                    </span>
                  </div>
                  <h3 className="text-sm font-medium text-[var(--ink)] mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {step.detail}
                  </p>
                </div>
                <p className="mt-4 pt-2.5 border-t border-[var(--hairline)] font-mono-tech text-[11px] text-[var(--muted)]">
                  {step.result}
                </p>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
