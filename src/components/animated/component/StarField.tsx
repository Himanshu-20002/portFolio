"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  direction: number;
  color: string;
}

const TARGET_FPS = 30;
const FRAME_INTERVAL_MS = 1000 / TARGET_FPS;

export const StarField = ({ className = "" }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId: number | null = null;
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
    let isVisible = true;
    let lastFrameTime = 0;
    let stars: Star[] = [];

    const initStars = () => {
      stars = [];
      const starCount = Math.min(
        80,
        Math.max(20, Math.floor((canvas.width * canvas.height) / 6000))
      );
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5,
          speed: Math.random() * 0.2 + 0.05,
          opacity: Math.random() * 0.7 + 0.1,
          direction: Math.random() > 0.5 ? 1 : -1,
          color: i % 2 === 0 ? "168, 85, 247" : "236, 72, 153",
        });
      }
    };

    const drawFrame = (dtScale: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        if (!prefersReducedMotion) {
          star.opacity += 0.005 * star.direction * dtScale;
          if (star.opacity > 0.8 || star.opacity < 0.1) {
            star.direction *= -1;
            star.opacity = Math.max(0.1, Math.min(0.8, star.opacity));
          }
          star.y -= star.speed * dtScale;
          if (star.y < 0) star.y = canvas.height;
        }

        // Soft outer halo (no per-frame createRadialGradient allocation)
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${star.opacity * 0.25})`;
        ctx.fill();

        // Bright star core
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (!isVisible || document.hidden) {
        animationFrameId = null;
        return;
      }

      if (lastFrameTime === 0) {
        lastFrameTime = now;
        drawFrame(1);
      } else {
        const elapsed = now - lastFrameTime;
        if (elapsed >= FRAME_INTERVAL_MS) {
          // Normalize motion relative to 60fps baseline so visual drift speed stays identical
          const dtScale = Math.min(elapsed / 16.667, 4);
          lastFrameTime = now - (elapsed % FRAME_INTERVAL_MS);
          drawFrame(dtScale);
        }
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (animationFrameId === null && isVisible && !document.hidden) {
        lastFrameTime = 0;
        animationFrameId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initStars();
      if (prefersReducedMotion) drawFrame(0);
    };

    const handleResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 150);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    resizeCanvas();
    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (resizeTimeout) clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full pointer-events-none ${className}`}
      style={{
        contain: "strict",
        transform: "translate3d(0, 0, 0)",
      }}
    />
  );
};
