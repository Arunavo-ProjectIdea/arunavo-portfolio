import { motion } from "framer-motion";
import { CORE_STRENGTHS, ECOSYSTEM_TOOLS } from "../data/portfolio";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 lg:py-20 border-t border-[var(--hairline)] scroll-mt-16 lg:scroll-mt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.42, ease: EASE }}
        className="mb-8"
      >
        <div className="flex items-center gap-2.5 mb-3">
          <span className="keycap">04</span>
          <span className="text-sm text-[var(--muted)]">Skills &amp; stack</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
          What I drive personally vs. tools I orchestrate
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CORE_STRENGTHS.map((skill, idx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.38, delay: idx * 0.04, ease: EASE }}
            className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4 transition-[border-color,transform] duration-200 hover:border-[var(--hairline-strong)] hover:-translate-y-0.5"
          >
            <p className="text-sm font-medium text-[var(--ink)]">{skill.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{skill.detail}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.42, ease: EASE }}
        className="mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5"
      >
        <p className="text-xs font-medium text-[var(--muted)] mb-3">
          Tools and stack used via AI-assisted workflows
        </p>
        <div className="flex flex-wrap gap-2">
          {ECOSYSTEM_TOOLS.map((tool) => (
            <span
              key={tool}
              className="px-2.5 py-1 rounded-[6px] border border-[var(--hairline)] bg-[var(--bg)] text-xs font-mono-tech text-[var(--ink-secondary)]"
            >
              {tool}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
