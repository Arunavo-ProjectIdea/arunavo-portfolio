import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "../data/portfolio";

const TOTAL_FRAMES = 72;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function frameSrc(index: number): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, "0");
  return `./sequence/frame_${num}.webp`;
}

export default function ScrollyHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const currentFrameRef = useRef(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [displayFrame, setDisplayFrame] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  });

  // Synchronized narrative overlay transforms (mapped to our 4 Nano Banana keyframes)
  // Beat 1 (0% -> 24%): Hero headline on left while Arunavo stands full-height on right
  const beat1Opacity = useTransform(scrollYProgress, [0, 0.17, 0.24], [1, 1, 0]);
  const beat1Y = useTransform(scrollYProgress, [0, 0.24], [0, -36]);
  const beat1PointerEvents = useTransform(beat1Opacity, (v) => (v > 0.1 ? "auto" : "none"));

  // Beat 2 (28% -> 52%): Left editorial card as Frame 2 dollies in
  const beat2Opacity = useTransform(scrollYProgress, [0.26, 0.33, 0.47, 0.54], [0, 1, 1, 0]);
  const beat2Y = useTransform(scrollYProgress, [0.26, 0.33, 0.54], [28, 0, -28]);
  const beat2PointerEvents = useTransform(beat2Opacity, (v) => (v > 0.1 ? "auto" : "none"));

  // Beat 3 (58% -> 80%): Right editorial card as Frame 3 close-up shifts left
  const beat3Opacity = useTransform(scrollYProgress, [0.57, 0.64, 0.76, 0.83], [0, 1, 1, 0]);
  const beat3Y = useTransform(scrollYProgress, [0.57, 0.64, 0.83], [28, 0, -28]);
  const beat3PointerEvents = useTransform(beat3Opacity, (v) => (v > 0.1 ? "auto" : "none"));

  // Beat 4 (85% -> 99%): Centered handoff over moody backlit Frame 4
  const beat4Opacity = useTransform(scrollYProgress, [0.84, 0.91, 0.99], [0, 1, 0.3]);
  const beat4Y = useTransform(scrollYProgress, [0.84, 0.92], [24, 0]);
  const beat4PointerEvents = useTransform(beat4Opacity, (v) => (v > 0.1 ? "auto" : "none"));

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const scrubBarScale = useTransform(smoothProgress, [0, 1], [0, 1]);

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Pick requested frame or nearest loaded fallback so canvas never flashes blank
    let img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        const prev = imagesRef.current[frameIndex - d];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[frameIndex + d];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.fillStyle = "#0c0c0e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Cover scaling keeping subject centered-to-right nicely on desktop & centered on narrow mobile
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = canvas.width / canvas.height;
    let drawW: number;
    let drawH: number;
    let offsetX: number;
    let offsetY: number;

    if (canvasRatio > imgRatio) {
      drawW = canvas.width;
      drawH = drawW / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawH) * 0.35;
    } else {
      drawH = canvas.height;
      drawW = drawH * imgRatio;
      const isDesktop = rect.width >= 900;
      const isRightSubject = frameIndex < 40;
      const isLeftSubject = frameIndex >= 40 && frameIndex < 60;
      if (isDesktop) {
        // Keep Arunavo cleanly on the right during Beats 1-2, left during Beat 3, centered during Beat 4
        if (isRightSubject) {
          offsetX = canvas.width - drawW;
        } else if (isLeftSubject) {
          offsetX = 0;
        } else {
          offsetX = (canvas.width - drawW) * 0.5;
        }
      } else {
        const focusX = isRightSubject ? 0.64 : isLeftSubject ? 0.36 : 0.5;
        offsetX = canvas.width * 0.5 - drawW * focusX;
      }
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Progressive frame preloader: load Frame 1 immediately, then stream remaining 71 WebP frames
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;

    const loadIndex = (idx: number) => {
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(idx);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[idx] = img;
        loaded += 1;
        setLoadedCount(loaded);
        if (idx === currentFrameRef.current || idx === 0) {
          drawFrame(currentFrameRef.current);
        }
      };
    };

    // Priority load keyframes first for instant interactivity, then fill every in-between frame
    const priority = [0, 24, 48, 71];
    priority.forEach(loadIndex);
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (!priority.includes(i)) loadIndex(i);
    }

    const onResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(latest * (TOTAL_FRAMES - 1))));
    if (idx !== currentFrameRef.current) {
      currentFrameRef.current = idx;
      setDisplayFrame(idx + 1);
      window.requestAnimationFrame(() => drawFrame(idx));
    }
  });

  return (
    <section
      id="story"
      ref={containerRef}
      aria-label="Interactive scrollytelling introduction"
      className="relative h-[420vh] bg-[#0c0c0e]"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0c0c0e]">
        <canvas
          ref={canvasRef}
          aria-label="Cinematic studio portrait sequence of Arunavo Das"
          className="absolute inset-0 h-full w-full block"
        />

        {/* Soft mobile legibility scrim so text stays crystal clear on narrow screens */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-[#0c0c0e]/80 to-[#0c0c0e]/25 lg:bg-gradient-to-r lg:from-[#0c0c0e]/85 lg:via-transparent lg:to-[#0c0c0e]/30"
          aria-hidden="true"
        />

        {/* BEAT 1: Hero Opening (Left aligned, Arunavo full-height on right) */}
        <motion.div
          style={{ 
            opacity: beat1Opacity, 
            y: beat1Y, 
            pointerEvents: beat1PointerEvents,
            zIndex: useTransform(beat1Opacity, (v) => (v > 0 ? 10 : 0))
          }}
          className="absolute inset-0 flex items-end lg:items-center pb-16 lg:pb-0 pointer-events-none"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="max-w-[460px] pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--ink-secondary)] mb-5"
              >
                <span
                  className="h-2 w-2 rounded-full bg-[var(--positive)] shrink-0"
                  aria-hidden="true"
                />
                <span>{PROFILE.availability}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
                className="text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-[-0.03em] leading-[1.03] text-[var(--ink)]"
              >
                {PROFILE.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
                className="mt-3 text-xl sm:text-2xl font-normal tracking-[-0.015em] text-[var(--ink)]/90 leading-snug"
              >
                AI agents, workflow automation, and full-stack web apps
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
                className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-lg"
              >
                {PROFILE.heroSubhead}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
                className="mt-7 flex flex-wrap items-center gap-3 pointer-events-auto"
              >
                <a
                  href={PROFILE.cvPath}
                  download="Arunavo_Das_CV.pdf"
                  className="h-12 px-5 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)] inline-flex items-center gap-2 text-sm font-medium btn-top-highlight transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  <span>Download CV</span>
                </a>
                <a
                  href="#projects"
                  className="group h-12 px-5 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)]/80 backdrop-blur-sm text-[var(--ink)] inline-flex items-center gap-2 text-sm font-medium transition-[background-color,border-color,transform] duration-150 hover:bg-[var(--surface-raised)] active:scale-[0.98]"
                >
                  <span>Explore projects</span>
                  <ArrowDownRight
                    className="h-4 w-4 text-[var(--muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
                className="mt-8 pt-5 border-t border-[var(--hairline)] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ink-secondary)]"
              >
                <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{PROFILE.location}</span>
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--muted)]" strokeWidth={1.5} />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-[var(--muted)]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-[var(--muted)]" />
                  <span>LinkedIn</span>
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* BEAT 2: Left narrative card as Frame 2 dollies closer on right */}
        <motion.div
          style={{ 
            opacity: beat2Opacity, 
            y: beat2Y, 
            pointerEvents: beat2PointerEvents,
            zIndex: useTransform(beat2Opacity, (v) => (v > 0 ? 10 : 0))
          }}
          className="absolute inset-0 flex items-end lg:items-center pb-24 lg:pb-0 pointer-events-none"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="max-w-md rounded-2xl border border-[var(--hairline-strong)] bg-[#0c0c0e]/75 backdrop-blur-md p-6 sm:p-7 pointer-events-auto">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="keycap">01</span>
                <span className="text-xs font-mono-tech text-[var(--accent)]">
                  Vibe-coding workflow
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] leading-tight text-[var(--ink)]">
                Idea, spec, prompt &amp; testing—directed with AI coding agents
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                I own the product vision, architecture direction, edge cases, and quality bar while
                orchestrating Antigravity and Claude Code to ship real full-stack software fast.
              </p>
            </div>
          </div>
        </motion.div>

        {/* BEAT 3: Right narrative card as Frame 3 close-up shifts left */}
        <motion.div
          style={{ 
            opacity: beat3Opacity, 
            y: beat3Y, 
            pointerEvents: beat3PointerEvents,
            zIndex: useTransform(beat3Opacity, (v) => (v > 0 ? 10 : 0))
          }}
          className="absolute inset-0 flex items-end lg:items-center pb-20 lg:pb-0 pointer-events-none"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="lg:ml-auto max-w-[440px] rounded-2xl border border-[var(--hairline-strong)] bg-[#0c0c0e]/80 backdrop-blur-md p-6 sm:p-7 pointer-events-auto">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="keycap">02</span>
                <span className="text-xs font-mono-tech text-[var(--accent)]">
                  Shipped builds
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] leading-tight text-[var(--ink)]">
                Autonomous scrapers, MCP servers &amp; full-stack web apps
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Built HyperCrawl, Agent Context MCP Server, DN Smart Trade ERP (university CSE412
                team project), and MUNCHO 3D Menu (UI/UX coursework), plus ongoing undergraduate
                research at East West University.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["HyperCrawl", "Agent Context MCP", "DN Smart Trade ERP", "MUNCHO 3D"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-[6px] border border-[var(--hairline)] bg-[var(--surface)]/80 text-xs font-mono-tech text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* BEAT 4: Atmospheric centered transition into below-the-fold sections */}
        <motion.div
          style={{ 
            opacity: beat4Opacity, 
            y: beat4Y, 
            pointerEvents: beat4PointerEvents,
            zIndex: useTransform(beat4Opacity, (v) => (v > 0 ? 10 : 0))
          }}
          className="absolute inset-0 flex items-end justify-center pb-20 pointer-events-none"
        >
          <div className="text-center px-6">
            <p className="font-mono-tech text-xs text-[var(--muted)] mb-2">
              4 shipped builds · 3 ongoing research tracks (WIP)
            </p>
            <p className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
              Explore the workflow &amp; projects below
            </p>
          </div>
        </motion.div>

        {/* Bottom HUD: Scroll Cue (left) + Subtle Live Frame Scrub Indicator (right) */}
        <div className="absolute bottom-5 inset-x-0 z-20 px-6 pointer-events-none">
          <div className="mx-auto max-w-6xl flex items-center justify-between gap-4">
            <motion.div
              style={{ opacity: scrollCueOpacity }}
              className="inline-flex items-center gap-2 text-xs font-mono-tech text-[var(--muted)]"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.5} />
              <span>Scroll to scrub frames</span>
            </motion.div>

            <div className="flex items-center gap-3 text-[11px] font-mono-tech text-[var(--muted)]">
              <div className="hidden sm:block w-24 h-[2px] bg-[var(--hairline)] overflow-hidden rounded-full">
                <motion.div
                  style={{ scaleX: scrubBarScale }}
                  className="h-full bg-[var(--accent)] origin-left"
                />
              </div>
              <span>
                {String(displayFrame).padStart(2, "0")} / {TOTAL_FRAMES}
              </span>
              {loadedCount < TOTAL_FRAMES && (
                <span className="hidden sm:inline text-[var(--muted)]/70">
                  ({Math.round((loadedCount / TOTAL_FRAMES) * 100)}%)
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
