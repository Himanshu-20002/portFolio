"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

import { icon1, icon3, } from '@/public/icon';
import Image from "next/image";


const ICONS = [icon3, icon1, icon1, icon3,];
const TEXTS = [
  "Web Design   ",
  "That stand-Out  ",
  "Timeless  ",
  "EXPERIENCE ",
  "Let's ",
  "get INTO ",
  "real-deal",
];

export default function HeroAbout() {
  const heroHeaderRef = useRef<HTMLDivElement>(null);
  const animatedIconsRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<HTMLDivElement[]>([]);
  const textRefs = useRef<HTMLSpanElement[]>([]);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !heroSectionRef.current) return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= 1000;
      const headerIconSize = isMobile ? 30 : 60;

      // Precompute scale
      const currentIconSize =
        iconRefs.current[0]?.getBoundingClientRect().width || headerIconSize;
      const exactScale = headerIconSize / currentIconSize;

      // Reset animations before building
      gsap.set(textRefs.current, { opacity: 0 });
      gsap.set(animatedIconsRef.current, { scale: 1, opacity: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: "top top",
          end: () =>
            `+=${Math.round(
              window.innerHeight * (window.innerWidth <= 1000 ? 4.3 : 4)
            )}`,
          scrub: true,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 3,
        },
      });

      // 1️⃣ Header moves up & fades
      tl.to(heroHeaderRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.3,
        ease: "power1.out",
        force3D: true,
      });

      // 2️⃣ Icons move and rotate in
      tl.to(
        animatedIconsRef.current,
        {
          y: -window.innerHeight * 0.3,
          duration: 0.3,
          ease: "none",
          force3D: true,
        },
        "<"
      );

      tl.to(
        iconRefs.current,
        {
          rotate: 180,
          stagger: 0.05,
          ease: "none",
          force3D: true,
        },
        "<"
      );

      // 3️⃣ Icons scale toward center
      tl.to(animatedIconsRef.current, {
        scale: exactScale,
        ease: "power2.inOut",
        duration: 0.3,
        force3D: true,
      });

      tl.to(iconRefs.current, {
        opacity: 0,
        ease: "none",
      });

      // 4️⃣ GPU-composited background crossfade (avoids full-viewport backgroundColor repaints)
      tl.to(bgLayerRef.current, {
        opacity: 1,
        duration: 0.2,
      });

      // 5️⃣ Show text segments one by one
      tl.to(textRefs.current, {
        opacity: 1,
        stagger: 0.1,
      });
    }, heroSectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroSectionRef}
      className="h-screen w-full relative isolate z-10 flex flex-col items-center justify-center overflow-hidden bg-black text-white"
      style={{ contain: "layout paint" }}
    >
      {/* GPU-composited background transition layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#e3e3db] opacity-0"
        style={{ willChange: "opacity" }}
      />
      <div ref={heroHeaderRef} className="absolute z-10 top-20 items-center justify-center text-center">
        <h1 className="hero-title">Creative</h1>
        <h1 className="hero-title">Developer</h1>
        <p className="text-xl font-medium text-white">
          Packed with<br />Endless web design
        </p>
      </div>

      <div ref={animatedIconsRef} className="animated-icons flex gap-4">
        {ICONS.map((icon, idx) => (
          <div
            key={idx}
            ref={(el: HTMLDivElement | null) => {
              if (iconRefs.current && el) {
                iconRefs.current[idx] = el;
              }
            }}
            className="animated-icon"
          >
            <Image
              src={icon}
              alt={`Icon ${idx + 1}`}
              width={100}
              height={100}
              loading="lazy"
              decoding="async"
              className="icon-svg"
            />
          </div>
        ))}
      </div>

      <h1 className="animated-text relative z-10 mt-4">
        {TEXTS.map((text, idx) => (
          <span
            key={idx}
            ref={(el: HTMLSpanElement | null) => {
              if (textRefs.current && el) {
                textRefs.current[idx] = el;
              }
            }}
            className={`text-segment ${text.trim() === 'EXPERIENCE' ? 'text-red-400' : 'text-black'}`}
          >
            {text}
          </span>
        ))}
      </h1>
    </section>
  );
}
