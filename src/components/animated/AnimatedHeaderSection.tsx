"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { AnimatedTextLine } from "./AnimatedTextLines";

interface AnimatedHeaderSectionProps {
  subTitle: string;
  title: string;
  text: string;
  textColor: string;
  withScrollTrigger?: boolean;
}

const AnimatedHeaderSection: React.FC<AnimatedHeaderSectionProps> = ({
  subTitle,
  title,
  text,
  textColor,
  withScrollTrigger = false,
}) => {
  const contextRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: withScrollTrigger
          ? {
              trigger: contextRef.current,
              scrub: true,
              start: "top 95%",
              end: "+=250",
            }
          : undefined,
      });
      tl.from(contextRef.current, {
        y: 80,
        duration: 0.7,
        ease: "circ.out",
      });
      tl.from(
        headerRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 0.9,
          ease: "circ.out",
        },
        "<"
      );
    },
    { scope: contextRef }
  );

  return (
    <div ref={contextRef} className="relative">
      {/* Lightweight static radial ambient glow (replaces animated blur(200px) spheres) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 w-full h-[500px] opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 25% 40%, rgba(124, 58, 237, 0.55), transparent 70%), radial-gradient(ellipse 45% 55% at 75% 30%, rgba(59, 130, 246, 0.4), transparent 70%)",
        }}
      />
      <div style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}>
        <div
          ref={headerRef}
          className="relative z-10 flex flex-col justify-center gap-12 pt-16 sm:gap-16"
        >
          <p
            className={`text-sm font-light tracking-[0.5rem] uppercase px-10 ${textColor}`}
          >
            {subTitle}
          </p>
          <div className="px-10">
            <h2
              className="flex flex-col text-5xl sm:text-6xl font-bold flex-wrap gap-12 uppercase md:block text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(120deg, rgb(235, 223, 250), rgb(176, 0, 211), rgb(226, 202, 43))",
              }}
            >
              {title}
            </h2>
          </div>
        </div>
      </div>
      <div className="relative z-10 px-10">
        <div className="absolute inset-x-10 border-t-2 border-white/50" />
        <div className="py-12 sm:py-16 text-end">
          <AnimatedTextLine
            text={text}
            className="font-light uppercase value-text-responsive text-white"
          />
        </div>
      </div>
    </div>
  );
};

export default AnimatedHeaderSection;
