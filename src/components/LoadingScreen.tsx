"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const MIN_DISPLAY_MS = 450;
const MAX_WAIT_MS = 4000;
const EXIT_DURATION_MS = 480;

export default function LoadingScreen() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const lenis = useLenis();

  // Pause Lenis while overlay is active, resume & refresh ScrollTrigger on exit
  useEffect(() => {
    if (!lenis) return;
    if (phase === "visible") {
      lenis.stop();
    } else if (phase === "done") {
      lenis.start();
      ScrollTrigger.refresh();
    }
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

      if (counterRef.current) counterRef.current.textContent = "100%";
      if (barRef.current) barRef.current.style.transform = "scaleX(1)";
      if (statusRef.current) statusRef.current.textContent = "Ready";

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

      const elapsed = now - startTime;
      const allReady = pageReady && fontsReady && riveReady;

      // Progress reflects real readiness milestones + smooth interpolation
      const milestone =
        (fontsReady ? 25 : 0) + (pageReady ? 35 : 0) + (riveReady ? 35 : 0);
      const timeEase = Math.min(20, (elapsed / MAX_WAIT_MS) * 20);
      const target = allReady ? 100 : Math.min(92, milestone + timeEase);

      progress += (target - progress) * 0.12;
      const displayVal = Math.min(100, Math.round(progress));

      if (counterRef.current) {
        counterRef.current.textContent = `${String(displayVal).padStart(2, "0")}%`;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(1, progress / 100)})`;
      }
      if (statusRef.current) {
        if (!pageReady) statusRef.current.textContent = "Loading page";
        else if (!riveReady) statusRef.current.textContent = "Loading 3D hero";
        else statusRef.current.textContent = "Almost ready";
      }

      if (allReady && elapsed >= MIN_DISPLAY_MS && progress >= 98) {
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

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black text-white select-none"
      style={{
        transform:
          phase === "exiting"
            ? "translate3d(0, -100%, 0)"
            : "translate3d(0, 0, 0)",
        opacity: phase === "exiting" ? 0.95 : 1,
        transition: `transform ${EXIT_DURATION_MS}ms cubic-bezier(0.76, 0, 0.24, 1), opacity ${EXIT_DURATION_MS}ms ease`,
        willChange: "transform",
      }}
    >
      {/* Subtle static radial backdrop glow (zero CSS filter: blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(168, 85, 247, 0.16) 0%, rgba(0, 0, 0, 0) 55%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 w-full max-w-xs">
        {/* Brand mark */}
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9">
            <Image
              src="/img/moon.png"
              alt=""
              width={36}
              height={36}
              priority
              className="object-contain animate-slow-spin mix-blend-screen brightness-150"
            />
          </div>
          <span className="text-2xl font-bold tracking-tighter uppercase text-white">
            Himanshu<span className="text-purple-500">.</span>
          </span>
        </div>

        {/* GPU-composited progress bar */}
        <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500"
            style={{ transform: "scaleX(0)", willChange: "transform" }}
          />
        </div>

        {/* Monospace status & percentage */}
        <div className="flex items-center justify-between w-full font-mono text-[11px] tracking-[0.25em] uppercase text-neutral-400">
          <span ref={statusRef}>Loading page</span>
          <span ref={counterRef} className="text-purple-400 font-semibold">
            00%
          </span>
        </div>
      </div>
    </div>
  );
}
