"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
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

  // Sync Lenis smooth scroll with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    return () => {
      lenis.off("scroll", onScroll);
    };
  }, []);

  const lenisOptions = useMemo(
    () => ({
      duration: isMobile ? 1.2 : 1.1,
      smoothWheel: true,
      wheelMultiplier: isMobile ? 0.6 : 1,
      touchMultiplier: isMobile ? 1.5 : 2,
      infinite: false,
    }),
    [isMobile]
  );

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={lenisOptions}
      className="w-full overflow-x-clip bg-black"
    >
      {children}
    </ReactLenis>
  );
}
