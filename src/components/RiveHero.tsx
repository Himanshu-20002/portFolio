"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRive } from "@rive-app/react-canvas";
import { useLenis } from "lenis/react";

declare global {
  interface Window {
    __heroRiveReady?: boolean;
  }
}

const notifyReady = () => {
  if (typeof window !== "undefined") {
    window.__heroRiveReady = true;
    window.dispatchEvent(new Event("hero-rive-ready"));
  }
};

function RiveCanvasInner() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInViewRef = useRef(true);
  const isScrollingRef = useRef(false);
  const scrollResumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotionRef = useRef(false);

  const riveOptions = useMemo(() => {
    const isMobile =
      typeof window !== "undefined" ? window.innerWidth < 1024 : false;
    const rawDpr =
      typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    const dpr = Math.min(rawDpr, isMobile ? 1.0 : 1.25);

    return {
      useDevicePixelRatio: true,
      customDevicePixelRatio: dpr,
      // Direct 2D canvas avoids expensive per-frame WebGL->2D offscreen readback blits
      useOffscreenRenderer: false,
      shouldUseIntersectionObserver: true,
    };
  }, []);

  const { rive, RiveComponent } = useRive(
    {
      src: "/parallax_hero.riv",
      autoplay: true,
      stateMachines: "MainStateMachine",
      onLoad: notifyReady,
      onLoadError: notifyReady,
    },
    riveOptions
  );

  const syncPlayback = useRef<() => void>(() => {});

  useEffect(() => {
    syncPlayback.current = () => {
      if (!rive) return;
      if (
        !reducedMotionRef.current &&
        isInViewRef.current &&
        !document.hidden &&
        !isScrollingRef.current
      ) {
        rive.play();
      } else {
        rive.pause();
      }
    };
  }, [rive]);

  // Pause Rive during active scroll bursts so Lenis gets 100% of the 120fps frame budget
  useLenis(() => {
    if (!rive || !isInViewRef.current) return;
    if (!isScrollingRef.current) {
      isScrollingRef.current = true;
      rive.pause();
    }
    if (scrollResumeTimerRef.current) {
      clearTimeout(scrollResumeTimerRef.current);
    }
    scrollResumeTimerRef.current = setTimeout(() => {
      isScrollingRef.current = false;
      syncPlayback.current();
    }, 120);
  });

  // Pause Rive when Hero leaves viewport or tab is hidden
  useEffect(() => {
    const el = wrapperRef.current;
    if (!rive || !el) return;

    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotionRef.current) {
      rive.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        syncPlayback.current();
      },
      { threshold: 0.01, rootMargin: "50px 0px" }
    );

    const onVisibilityChange = () => syncPlayback.current();

    observer.observe(el);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (scrollResumeTimerRef.current) {
        clearTimeout(scrollResumeTimerRef.current);
      }
    };
  }, [rive]);

  return (
    <div
      ref={wrapperRef}
      className="w-full h-full"
      style={{
        contain: "strict",
        transform: "translate3d(0, 0, 0)",
      }}
    >
      <RiveComponent className="w-full h-full object-contain" />
    </div>
  );
}

// Defer Rive WASM boot until after initial hydration/paint so the main thread stays unblocked
const RiveHero = ({ className }: { className?: string }) => {
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const mount = () => {
      if (!cancelled) setShouldMount(true);
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(mount, { timeout: 600 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }

    const timer = setTimeout(mount, 200);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={className}>
      {shouldMount ? <RiveCanvasInner /> : null}
    </div>
  );
};

export default RiveHero;
