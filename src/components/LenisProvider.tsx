"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Always stays bound to the active Lenis instance, even across re-inits
function LenisScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update();
  });
  return null;
}

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<LenisRef | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;

    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    const handleResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(checkMobile, 150);
    };

    checkMobile();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (resizeTimeout) clearTimeout(resizeTimeout);
    };
  }, []);

  // Drive Lenis from GSAP's single unified ticker (eliminates dual-rAF jitter on 120Hz displays)
  useEffect(() => {
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Keep all ScrollTrigger pin positions accurate if document height shifts (fonts/images/resize)
    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    let lastHeight = document.body.scrollHeight;

    const scheduleRefresh = () => {
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    const resizeObserver = new ResizeObserver(() => {
      const nextHeight = document.body.scrollHeight;
      if (Math.abs(nextHeight - lastHeight) > 4) {
        lastHeight = nextHeight;
        scheduleRefresh();
      }
    });

    resizeObserver.observe(document.body);

    return () => {
      gsap.ticker.remove(update);
      resizeObserver.disconnect();
      if (refreshTimer) clearTimeout(refreshTimer);
    };
  }, []);

  // Velvety, controlled smooth inertia (smooth, not fast/twitchy) across 60Hz & 120Hz+
  const lenisOptions = useMemo(
    () => ({
      autoRaf: false,
      lerp: isMobile ? 0.09 : 0.075,
      smoothWheel: true,
      wheelMultiplier: isMobile ? 0.6 : 0.78,
      touchMultiplier: isMobile ? 1.2 : 1.4,
      syncTouch: false,
      infinite: false,
    }),
    [isMobile]
  );

  return (
    <ReactLenis ref={lenisRef} root options={lenisOptions}>
      <LenisScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
