"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SkillChapter {
  id: string;
  label: string;
  sub: string;
  accent: string;
  glow: string;
}

const SKILLS: SkillChapter[] = [
  {
    id: "01",
    label: "UI / UX Design",
    sub: "Interfaces · Design Systems",
    accent: "#818cf8",
    glow: "rgba(129, 140, 248, 0.18)",
  },
  {
    id: "02",
    label: "Full-Stack Code",
    sub: "Next.js · TypeScript · APIs",
    accent: "#a855f7",
    glow: "rgba(168, 85, 247, 0.20)",
  },
  {
    id: "03",
    label: "3D & Motion",
    sub: "GSAP · WebGL · Interactive",
    accent: "#e879f9",
    glow: "rgba(232, 121, 249, 0.18)",
  },
  {
    id: "04",
    label: "Mobile & Cloud",
    sub: "Apps · Scale · Analytics",
    accent: "#c084fc",
    glow: "rgba(192, 132, 252, 0.18)",
  },
  {
    id: "05",
    label: "AI Reels",
    sub: "Generative · Visuals · Edits",
    accent: "#f472b6",
    glow: "rgba(244, 114, 182, 0.18)",
  },
  {
    id: "06",
    label: "Automation",
    sub: "AI Workflows · Agents · CRM",
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.18)",
  },
];

const MIN_DISPLAY_MS = 3000;
const MAX_WAIT_MS = 5000;
const EXIT_DURATION_MS = 640;

function SkillEmblem({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28">
      {/* Outer precision orbital ring */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full animate-slow-spin"
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="url(#loaderRingGrad)"
          strokeWidth="1.5"
          strokeDasharray="68 272"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="loaderRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#e879f9" />
          </linearGradient>
        </defs>
      </svg>

      {/* Inner static aperture ring + crosshair ticks */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r="42"
          fill="rgba(255,255,255,0.02)"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="1"
        />
        <line x1="60" y1="12" x2="60" y2="18" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <line x1="60" y1="102" x2="60" y2="108" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <line x1="12" y1="60" x2="18" y2="60" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <line x1="102" y1="60" x2="108" y2="60" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      </svg>

      {/* Morphing craft glyphs — stacked & GPU-composited */}
      <div className="relative w-11 h-11">
        {/* 01: UI / UX Design — Artboard + Bezier guides */}
        <svg
          viewBox="0 0 48 48"
          className="absolute inset-0 w-full h-full transition-all duration-400 ease-out"
          style={{
            opacity: activeIndex === 0 ? 1 : 0,
            transform:
              activeIndex === 0
                ? "scale(1) rotate(0deg)"
                : "scale(0.72) rotate(-18deg)",
          }}
          aria-hidden="true"
        >
          <rect
            x="9"
            y="9"
            width="30"
            height="30"
            rx="5"
            fill="none"
            stroke="#818cf8"
            strokeWidth="1.75"
          />
          <line x1="9" y1="18" x2="39" y2="18" stroke="rgba(255,255,255,0.45)" strokeWidth="1.25" />
          <circle cx="15" cy="13.5" r="1.4" fill="#e879f9" />
          <circle cx="20" cy="13.5" r="1.4" fill="rgba(255,255,255,0.4)" />
          <path
            d="M15 32 C19 22, 29 22, 33 32"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="15" cy="32" r="2" fill="#818cf8" />
          <circle cx="33" cy="32" r="2" fill="#e879f9" />
        </svg>

        {/* 02: Full-Stack Code — Geometric brackets + slash */}
        <svg
          viewBox="0 0 48 48"
          className="absolute inset-0 w-full h-full transition-all duration-400 ease-out"
          style={{
            opacity: activeIndex === 1 ? 1 : 0,
            transform:
              activeIndex === 1
                ? "scale(1) rotate(0deg)"
                : activeIndex < 1
                ? "scale(0.72) rotate(18deg)"
                : "scale(0.72) rotate(-18deg)",
          }}
          aria-hidden="true"
        >
          <path
            d="M17 15 L8 24 L17 33"
            fill="none"
            stroke="#a855f7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M31 15 L40 24 L31 33"
            fill="none"
            stroke="#a855f7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="27"
            y1="12"
            x2="21"
            y2="36"
            stroke="#ffffff"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
        </svg>

        {/* 03: 3D & Motion — Isometric wireframe cube */}
        <svg
          viewBox="0 0 48 48"
          className="absolute inset-0 w-full h-full transition-all duration-400 ease-out"
          style={{
            opacity: activeIndex === 2 ? 1 : 0,
            transform:
              activeIndex === 2
                ? "scale(1) rotate(0deg)"
                : activeIndex < 2
                ? "scale(0.72) rotate(18deg)"
                : "scale(0.72) rotate(-18deg)",
          }}
          aria-hidden="true"
        >
          <polygon
            points="24,7 39,15.5 39,32.5 24,41 9,32.5 9,15.5"
            fill="none"
            stroke="#e879f9"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <polyline
            points="9,15.5 24,24 39,15.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line
            x1="24"
            y1="24"
            x2="24"
            y2="41"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="2.2" fill="#e879f9" />
        </svg>

        {/* 04: Mobile & Cloud — Sleek device + connected orbital nodes */}
        <svg
          viewBox="0 0 48 48"
          className="absolute inset-0 w-full h-full transition-all duration-400 ease-out"
          style={{
            opacity: activeIndex === 3 ? 1 : 0,
            transform:
              activeIndex === 3
                ? "scale(1) rotate(0deg)"
                : activeIndex < 3
                ? "scale(0.72) rotate(18deg)"
                : "scale(0.72) rotate(-18deg)",
          }}
          aria-hidden="true"
        >
          <rect
            x="16"
            y="8"
            width="16"
            height="32"
            rx="4"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.75"
          />
          <line
            x1="22"
            y1="35"
            x2="26"
            y2="35"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M11 20 C6 22, 6 26, 11 28"
            fill="none"
            stroke="#c084fc"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M37 20 C42 22, 42 26, 37 28"
            fill="none"
            stroke="#c084fc"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="24" cy="21" r="2.5" fill="#c084fc" />
        </svg>

        {/* 05: AI Reels — Cinema reel frame + play prism + AI spark */}
        <svg
          viewBox="0 0 48 48"
          className="absolute inset-0 w-full h-full transition-all duration-400 ease-out"
          style={{
            opacity: activeIndex === 4 ? 1 : 0,
            transform:
              activeIndex === 4
                ? "scale(1) rotate(0deg)"
                : activeIndex < 4
                ? "scale(0.72) rotate(18deg)"
                : "scale(0.72) rotate(-18deg)",
          }}
          aria-hidden="true"
        >
          <rect
            x="10"
            y="8"
            width="28"
            height="32"
            rx="6"
            fill="none"
            stroke="#f472b6"
            strokeWidth="1.75"
          />
          <polygon
            points="21,18 31,24 21,30"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M36 9 L37.3 12.2 L40.5 13.5 L37.3 14.8 L36 18 L34.7 14.8 L31.5 13.5 L34.7 12.2 Z"
            fill="#f472b6"
          />
        </svg>

        {/* 06: Automation — Connected workflow nodes + pulse line */}
        <svg
          viewBox="0 0 48 48"
          className="absolute inset-0 w-full h-full transition-all duration-400 ease-out"
          style={{
            opacity: activeIndex === 5 ? 1 : 0,
            transform:
              activeIndex === 5
                ? "scale(1) rotate(0deg)"
                : "scale(0.72) rotate(18deg)",
          }}
          aria-hidden="true"
        >
          <path
            d="M14 14 H24 C27 14, 27 24, 24 24 H24 C21 24, 21 34, 24 34 H34"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="12" cy="14" r="3.5" fill="none" stroke="#38bdf8" strokeWidth="1.75" />
          <circle cx="24" cy="24" r="3.2" fill="#38bdf8" />
          <circle cx="36" cy="34" r="3.5" fill="none" stroke="#38bdf8" strokeWidth="1.75" />
          <circle cx="36" cy="14" r="2" fill="rgba(255,255,255,0.45)" />
          <circle cx="12" cy="34" r="2" fill="rgba(255,255,255,0.45)" />
        </svg>
      </div>
    </div>
  );
}

export default function LoadingScreen() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");
  const [activeSkill, setActiveSkill] = useState(0);
  const [prevSkill, setPrevSkill] = useState<number | null>(null);

  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const activeSkillRef = useRef(0);
  const lenis = useLenis();

  // Hard-lock scroll (native overflow, wheel, touch, keys + Lenis) until loader is done
  useEffect(() => {
    if (phase === "done") {
      lenis?.start();
      ScrollTrigger.refresh();
      return;
    }

    lenis?.stop();

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevTouchAction = body.style.touchAction;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.touchAction = "none";

    const preventScroll = (e: Event) => {
      e.preventDefault();
    };

    const preventScrollKeys = (e: KeyboardEvent) => {
      if (
        [
          "Space",
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
        ].includes(e.code)
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKeys, { passive: false });

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.touchAction = prevTouchAction;
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKeys);
    };
  }, [lenis, phase]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const startTime = performance.now();
    let pageReady = document.readyState === "complete";
    let fontsReady = false;
    let riveReady = Boolean(window.__heroRiveReady);
    let finished = false;
    let progress = 0;
    let rafId: number | null = null;
    let exitTimer: ReturnType<typeof setTimeout> | null = null;

    const triggerExit = () => {
      if (finished) return;
      finished = true;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }

      if (counterRef.current) counterRef.current.textContent = "100";
      if (barRef.current) barRef.current.style.transform = "scaleX(1)";
      if (statusRef.current) statusRef.current.textContent = "Ready";
      if (activeSkillRef.current !== SKILLS.length - 1) {
        setPrevSkill(activeSkillRef.current);
        activeSkillRef.current = SKILLS.length - 1;
        setActiveSkill(SKILLS.length - 1);
      }

      if (prefersReducedMotion) {
        setPhase("done");
        return;
      }

      setPhase("exiting");
      exitTimer = setTimeout(() => {
        setPhase("done");
      }, EXIT_DURATION_MS);
    };

    const onWindowLoad = () => {
      pageReady = true;
    };

    const onRiveReady = () => {
      riveReady = true;
    };

    if (!pageReady) {
      window.addEventListener("load", onWindowLoad, { once: true });
    }
    if (!riveReady) {
      window.addEventListener("hero-rive-ready", onRiveReady, { once: true });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    } else {
      fontsReady = true;
    }

    const safetyTimeout = setTimeout(triggerExit, MAX_WAIT_MS);

    const tick = (now: number) => {
      if (finished) return;

      const elapsed = Math.max(0, now - startTime);
      // Do not stall exit on heavy Rive WASM compilation on low-end / mobile CPUs
      const allReady = pageReady && fontsReady;

      // Blend real readiness milestones with smooth pacing so all skill chapters breathe cleanly
      const milestone =
        (fontsReady ? 35 : 0) + (pageReady ? 55 : 0) + (riveReady ? 10 : 0);
      const pacedCeiling = Math.min(99, (elapsed / MIN_DISPLAY_MS) * 100);
      const readinessTarget = allReady ? 100 : Math.min(92, milestone + 10);
      const target = Math.max(0, Math.min(readinessTarget, pacedCeiling));

      progress = Math.max(0, Math.min(100, progress + (target - progress) * 0.14));
      const displayVal = Math.min(100, Math.round(progress));

      if (counterRef.current) {
        counterRef.current.textContent = String(displayVal).padStart(2, "0");
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(1, progress / 100)})`;
      }

      // Keep skill chapters on a rock-steady cadence (~525ms each across 2.1s)
      const beatDuration = MIN_DISPLAY_MS / SKILLS.length;
      const nextSkill = Math.max(
        0,
        Math.min(SKILLS.length - 1, Math.floor(elapsed / beatDuration))
      );
      if (nextSkill !== activeSkillRef.current) {
        setPrevSkill(activeSkillRef.current);
        activeSkillRef.current = nextSkill;
        setActiveSkill(nextSkill);
      }

      if (statusRef.current) {
        if (!pageReady) statusRef.current.textContent = "Initializing";
        else if (!riveReady) statusRef.current.textContent = "Loading 3D scene";
        else if (displayVal < 95) statusRef.current.textContent = "Preparing experience";
        else statusRef.current.textContent = "Ready";
      }

      if (allReady && elapsed >= MIN_DISPLAY_MS && progress >= 97.5) {
        triggerExit();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("load", onWindowLoad);
      window.removeEventListener("hero-rive-ready", onRiveReady);
      clearTimeout(safetyTimeout);
      if (exitTimer) clearTimeout(exitTimer);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";
  const current = SKILLS[activeSkill] ?? SKILLS[0];
  const previous = prevSkill !== null ? SKILLS[prevSkill] ?? null : null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[200] pointer-events-auto select-none overflow-hidden"
    >
      {/* Top & Bottom split-shutter curtains */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 bg-black"
        style={{
          transform: isExiting
            ? "translate3d(0, -100%, 0)"
            : "translate3d(0, 0, 0)",
          transition: `transform ${EXIT_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
          willChange: "transform",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-black"
        style={{
          transform: isExiting
            ? "translate3d(0, 100%, 0)"
            : "translate3d(0, 0, 0)",
          transition: `transform ${EXIT_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
          willChange: "transform",
        }}
      />

      {/* Razor-thin glowing seam line that flashes as curtains split */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #818cf8 25%, #a855f7 50%, #e879f9 75%, transparent 100%)",
          opacity: isExiting ? 0 : 0.15,
          transform: isExiting ? "scaleX(1.15)" : "scaleX(0.35)",
          transition: `opacity 320ms ease, transform ${EXIT_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
        }}
      />

      {/* Interactive content layer — fades & scales softly into the split */}
      <div
        className="relative z-10 flex flex-col justify-between w-full h-full px-6 py-7 sm:px-10 sm:py-9 text-white"
        style={{
          opacity: isExiting ? 0 : 1,
          transform: isExiting ? "scale(0.96)" : "scale(1)",
          transition: "opacity 280ms ease, transform 360ms cubic-bezier(0.76, 0, 0.24, 1)",
          willChange: "opacity, transform",
        }}
      >
        {/* Ambient radial glow that shifts subtly with each craft */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 48%, ${current.glow} 0%, rgba(0, 0, 0, 0) 52%)`,
          }}
        />

        {/* Top bar telemetry */}
        <div className="relative z-10 flex items-start justify-between">
          <div className="flex items-center gap-2.5 pt-1 font-mono text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-neutral-400">
            <span
              className="inline-block w-2 h-2 rounded-full transition-colors duration-300"
              style={{ backgroundColor: current.accent }}
            />
            <span>
              CRAFT <span className="text-white">{current.id}</span>{" "}
              <span className="text-neutral-600">/ 0{SKILLS.length}</span>
            </span>
          </div>

          <div className="flex items-start gap-1 tabular-nums leading-none">
            <span
              ref={counterRef}
              className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60"
            >
              00
            </span>
            <span
              className="text-xl sm:text-3xl font-black tracking-tighter pt-1 transition-colors duration-300"
              style={{ color: current.accent }}
            >
              %
            </span>
          </div>
        </div>

        {/* Centerpiece: Morphing craft emblem + masked kinetic discipline reel */}
        <div className="relative z-10 flex flex-col items-center justify-center gap-6 text-center">
          <SkillEmblem activeIndex={activeSkill} />

          {/* Tightly-masked kinetic character-wave slot for skill title */}
          <div className="flex flex-col items-center gap-3 w-full">
            <div className="relative h-10 sm:h-14 md:h-16 w-full max-w-[92vw] overflow-hidden">
              {/* Outgoing title — clears upward quickly before incoming wave lands */}
              {previous && (
                <div
                  key={`out-${previous.id}-${activeSkill}`}
                  aria-hidden="true"
                  className="loader-line-out pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <span className="text-3xl sm:text-5xl md:text-6xl leading-none font-black tracking-tighter uppercase text-white/90 whitespace-nowrap">
                    {previous.label}
                  </span>
                </div>
              )}

              {/* Incoming title — razor-sharp per-character wave with zero overlap */}
              <div
                key={`in-${current.id}`}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="text-3xl sm:text-5xl md:text-6xl leading-none font-black tracking-tighter uppercase text-white whitespace-nowrap">
                  {Array.from(current.label).map((char, i) => (
                    <span
                      key={i}
                      className="loader-char-in"
                      style={{
                        animationDelay: `${(previous ? 45 : 0) + i * 12}ms`,
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </span>
              </div>
            </div>

            {/* Subtle mono sub-caption with tight clip mask & delayed beat */}
            <div className="relative h-5 w-[280px] sm:w-[380px] overflow-hidden">
              {previous && (
                <div
                  key={`sub-out-${previous.id}-${activeSkill}`}
                  aria-hidden="true"
                  className="loader-sub-out pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <span className="font-mono text-[11px] sm:text-xs font-medium leading-none tracking-[0.24em] uppercase text-neutral-400 whitespace-nowrap">
                    {previous.sub}
                  </span>
                </div>
              )}

              <div
                key={`sub-in-${current.id}`}
                className="loader-sub-in absolute inset-0 flex items-center justify-center"
                style={{
                  animationDelay: `${previous ? 95 : 55}ms`,
                }}
              >
                <span className="font-mono text-[11px] sm:text-xs font-medium leading-none tracking-[0.24em] uppercase text-neutral-400 whitespace-nowrap">
                  {current.sub}
                </span>
              </div>
            </div>
          </div>

          {/* Minimal segmented craft indicator + thin progress hairline */}
          <div className="flex flex-col items-center gap-3 w-full max-w-[240px] sm:max-w-[280px] mt-1">
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
              <div
                ref={barRef}
                className="h-full w-full origin-left bg-gradient-to-r from-indigo-400 via-purple-500 to-fuchsia-400"
                style={{ transform: "scaleX(0)", willChange: "transform" }}
              />
            </div>

            <div className="flex items-center gap-2">
              {SKILLS.map((skill, idx) => (
                <span
                  key={skill.id}
                  className="h-[3px] rounded-full transition-all duration-300"
                  style={{
                    width: idx === activeSkill ? "22px" : "6px",
                    backgroundColor:
                      idx <= activeSkill
                        ? skill.accent
                        : "rgba(255,255,255,0.16)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar telemetry */}
        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.24em] uppercase text-neutral-500">
          <span ref={statusRef}>Initializing</span>
          <span className="text-neutral-600">DESIGN · BUILD · SHIP</span>
        </div>
      </div>
    </div>
  );
}
