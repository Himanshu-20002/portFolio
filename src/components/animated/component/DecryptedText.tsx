"use client";

import { useState, useEffect, useRef } from "react";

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
  const [displayText, setDisplayText] = useState(PHRASES[0]);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const targetPhrase = PHRASES[currentPhraseIndex];
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setDisplayText(targetPhrase);
      const timer = setTimeout(() => {
        setCurrentPhraseIndex((prev) => (prev + 1) % PHRASES.length);
      }, 3000);
      return () => clearTimeout(timer);
    }

    const letters = targetPhrase.split("");
    let revealedCount = 0;
    let pauseTimer: ReturnType<typeof setTimeout> | null = null;

    // 45ms interval (~22fps) instead of 60fps RAF React re-renders
    const interval = setInterval(() => {
      const result = letters
        .map((letter, index) => {
          if (index < Math.floor(revealedCount)) return letter;
          if (letter === " ") return " ";
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplayText(result);
      revealedCount += 0.5;

      if (revealedCount >= letters.length + 1) {
        clearInterval(interval);
        setDisplayText(targetPhrase);
        pauseTimer = setTimeout(() => {
          setCurrentPhraseIndex((prev) => (prev + 1) % PHRASES.length);
        }, 2200);
      }
    }, 45);

    return () => {
      clearInterval(interval);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [currentPhraseIndex, isVisible]);

  return (
    <span ref={containerRef} className="text-accent-cyan decryption-text">
      {displayText}
      <span className="animate-pulse ml-1">|</span>
    </span>
  );
}
