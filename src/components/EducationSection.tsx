import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolio";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function EducationSection() {
  return (
    <section
      id="education"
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
          <span className="keycap">05</span>
          <span className="text-sm text-[var(--muted)]">Background</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
          Education and ongoing research
        </h2>
      </motion.div>

      <div className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: EASE }}
          className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-6"
        >
          {PROFILE.education.map((edu) => (
            <div
              key={`${edu.school}-${edu.degree}`}
              className="pl-4 border-l border-[var(--hairline-strong)]"
            >
              <span className="font-mono-tech text-xs text-[var(--muted)]">{edu.period}</span>
              <h3 className="mt-1 text-base font-medium text-[var(--ink)]">{edu.school}</h3>
              <p className="text-sm text-[var(--ink-secondary)]">{edu.degree}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{edu.note}</p>
            </div>
          ))}

          <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
            <span>Languages</span>
            <span className="text-[var(--ink)]">{PROFILE.languages}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, delay: 0.04, ease: EASE }}
          className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-medium text-[var(--ink)]">
              Technical &amp; research interests
            </h3>
            <span className="font-mono-tech text-xs text-[var(--muted)]">Focus areas</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROFILE.technicalInterests.map((interest) => (
              <span
                key={interest}
                className="px-2.5 py-1 rounded-[6px] border border-[var(--hairline)] bg-[var(--bg)] text-xs text-[var(--ink-secondary)]"
              >
                {interest}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, delay: 0.06, ease: EASE }}
          className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h3 className="text-sm font-medium text-[var(--ink)]">
              Ongoing undergraduate research
            </h3>
            <span className="font-mono-tech text-xs text-[var(--muted)]">
              Work in progress · Not submitted
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
            Collaborating with classmates and faculty advisors at East West University on three
            manuscripts currently in progress: FractureFuseNet (bone fracture imaging), PRISM-MI
            (clinical myocardial infarction capstone study), and cross-lingual Parkinson&apos;s
            voice screening.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
