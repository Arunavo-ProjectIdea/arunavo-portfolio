import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import TopNav from "./components/TopNav";
import ScrollyHero from "./components/ScrollyHero";
import WorkflowSection from "./components/WorkflowSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import EducationSection from "./components/EducationSection";
import ContactSection from "./components/ContactSection";
import CommandPalette from "./components/CommandPalette";
import { PROFILE } from "./data/portfolio";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Lenis buttery-smooth inertial scroll (respects reduced-motion preference)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const copyText = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${label} copied`);
      } catch {
        showToast(`${label}: ${value}`);
      }
    },
    [showToast]
  );

  const handleCopyEmail = useCallback(
    () => void copyText(PROFILE.email, "Email"),
    [copyText]
  );

  const handleCopyPhone = useCallback(
    () => void copyText(PROFILE.phone, "Phone"),
    [copyText]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }

      if (isInput) return;

      if (e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Scroll-linked reading progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--accent)] origin-left z-50 pointer-events-none"
        aria-hidden="true"
      />

      <TopNav onOpenPalette={() => setPaletteOpen(true)} />

      <main>
        {/* Full-viewport 420vh HTML5 Canvas WebP Scrollytelling Hero */}
        <ScrollyHero />

        {/* Seamless dark obsidian below-the-fold sections */}
        <div className="relative z-10 bg-[#0c0c0e] mx-auto max-w-6xl px-6">
          <WorkflowSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection
            onCopyEmail={handleCopyEmail}
            onCopyPhone={handleCopyPhone}
          />
        </div>
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={handleCopyEmail}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: EASE }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] text-sm text-[var(--ink)]"
            style={{ boxShadow: "var(--shadow-float)" }}
          >
            <Check className="h-4 w-4 text-[var(--positive)]" strokeWidth={1.5} />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
