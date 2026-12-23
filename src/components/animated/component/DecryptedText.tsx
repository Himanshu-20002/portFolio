"use client";

import { useEffect, useRef } from "react";

const PHRASES = [
  "That Inspire & Engage",
  "hello world",
  "Welcome to my DevPortfolio",
  "Building Digital Dreams",
  "React • Next • GSAP • Three.js",
  "Mobile Apps & Web Experiences",
  "Code. Create. Innovate.",
];

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

export default function DecryptionText() {
  const containerRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let isVisible = true;
    let phraseIndex = 0;
    let intervalId: ReturnType<typeof setInterval> | null = null;
    let pauseTimer: ReturnType<typeof setTimeout> | null = null;

    const clearTimers = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
      if (pauseTimer) {
        clearTimeout(pauseTimer);
        pauseTimer = null;
      }
    };

    const runPhrase = () => {
      clearTimers();
      if (!isVisible || document.hidden) return;

      const targetPhrase = PHRASES[phraseIndex];

      if (prefersReducedMotion) {
        textEl.textContent = targetPhrase;
        pauseTimer = setTimeout(() => {
          phraseIndex = (phraseIndex + 1) % PHRASES.length;
          runPhrase();
        }, 3000);
        return;
      }

      const letters = targetPhrase.split("");
      let revealedCount = 0;

      // Direct DOM textContent update — zero React re-renders per tick
      intervalId = setInterval(() => {
        let out = "";
        const revealed = Math.floor(revealedCount);
        for (let i = 0; i < letters.length; i++) {
          const ch = letters[i];
          if (i < revealed || ch === " ") {
            out += ch;
          } else {
            out += CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }
        textEl.textContent = out;
        revealedCount += 0.5;

        if (revealedCount >= letters.length + 1) {
          clearTimers();
          textEl.textContent = targetPhrase;
          pauseTimer = setTimeout(() => {
            phraseIndex = (phraseIndex + 1) % PHRASES.length;
            runPhrase();
          }, 2200);
        }
      }, 45);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !document.hidden) {
          runPhrase();
        } else {
          clearTimers();
        }
      },
      { threshold: 0.1 }
    );

    const onVisibilityChange = () => {
      if (document.hidden) {
        clearTimers();
      } else if (isVisible) {
        runPhrase();
      }
    };

    observer.observe(container);
    document.addEventListener("visibilitychange", onVisibilityChange);
    runPhrase();

    return () => {
      clearTimers();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <span ref={containerRef} className="text-accent-cyan decryption-text">
      <span ref={textRef}>{PHRASES[0]}</span>
      <span className="animate-pulse ml-1">|</span>
    </span>
  );
}
