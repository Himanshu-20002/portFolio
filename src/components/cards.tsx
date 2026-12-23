"use client";
import React, { useCallback, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const cardArray = [
  { id: 1, src: "/img/1.png", alt: "Step 01 showcase", fit: "contain" as const },
  { id: 2, src: "/img/2.png", alt: "Step 02 showcase", fit: "cover" as const },
  { id: 3, src: "/img/3.png", alt: "Step 03 showcase", fit: "contain" as const },
  { id: 4, src: "/img/4.png", alt: "Step 04 showcase", fit: "cover" as const },
];

const ARC_ANGLE = Math.PI * 0.3;
const START_ARC = Math.PI / 2 - ARC_ANGLE / 3;
const RAD_TO_DEG = 180 / Math.PI;
const HALF_PI = Math.PI / 2;

const Cards = () => {
  const activeIndexRef = useRef(0);
  const numberRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const stepsRef = useRef<HTMLElement>(null);
  const cardRef = useRef<(HTMLDivElement | null)[]>([]);
  const radiusRef = useRef(1200);
  const totalCards = cardArray.length;

  const updateRadius = useCallback(() => {
    if (typeof window === "undefined") return;
    radiusRef.current =
      window.innerWidth < 900
        ? window.innerWidth * 7.5
        : window.innerWidth * 2.5;
  }, []);

  const transitionStepNumber = useCallback((prevIdx: number, nextIdx: number) => {
    const prevEl = numberRefs.current[prevIdx];
    const nextEl = numberRefs.current[nextIdx];

    if (prevEl) {
      gsap.to(prevEl, {
        opacity: 0,
        y: 40,
        duration: 0.3,
        ease: "power3.in",
        overwrite: "auto",
        force3D: true,
      });
    }
    if (nextEl) {
      gsap.to(nextEl, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
        force3D: true,
      });
    }
  }, []);

  // Zero React state updates, zero gsap.set() allocations, zero layout reads per frame
  const positionCards = useCallback(
    (progress: number) => {
      const radius = radiusRef.current;
      const totalTravel = 2 + totalCards / 7.5;
      const adjustedProgress = (progress * totalTravel - 1) * 0.75;

      let closestIdx = 0;
      let minAngleDist = Infinity;

      for (let i = 0; i < totalCards; i++) {
        const el = cardRef.current[i];
        if (!el) continue;

        const normalizedProgress = (totalCards - 1 - i) / totalCards;
        const cardProgress = normalizedProgress + adjustedProgress;
        const angle = START_ARC + ARC_ANGLE * cardProgress;
        const x = Math.cos(angle) * radius;
        const y = -Math.sin(angle) * radius + radius;
        const rotation = -(angle - HALF_PI) * RAD_TO_DEG;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotation.toFixed(2)}deg)`;

        const angleDist = Math.abs(angle - HALF_PI);
        if (angleDist < minAngleDist) {
          minAngleDist = angleDist;
          closestIdx = i;
        }
      }

      if (closestIdx !== activeIndexRef.current) {
        const prev = activeIndexRef.current;
        activeIndexRef.current = closestIdx;
        transitionStepNumber(prev, closestIdx);
      }
    },
    [totalCards, transitionStepNumber]
  );

  useGSAP(
    () => {
      if (!stepsRef.current) return;
      updateRadius();
      positionCards(0);

      ScrollTrigger.create({
        trigger: stepsRef.current,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * 2.7)}`,
        scrub: 1.2,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 2,
        onRefreshInit: updateRadius,
        onUpdate: (self) => {
          positionCards(self.progress);
        },
      });
    },
    { scope: stepsRef }
  );

  return (
    <section
      id="steps"
      ref={stepsRef}
      className="relative isolate z-10 w-full h-screen overflow-hidden bg-black"
      style={{ contain: "layout paint" }}
    >
      <div className="relative w-full h-full">
        <div className="step-counter">
          <div className="counter-title">
            <h1 className="text-white special-font max-lg:text-3xl tracking-widest">
              <b>S T E P S</b>
            </h1>
          </div>
          <div className="count">
            <div className="count-container special-font">
              {cardArray.map((item, idx) => (
                <h1
                  key={item.id}
                  ref={(el: HTMLHeadingElement | null) => {
                    numberRefs.current[idx] = el;
                  }}
                  style={{
                    opacity: idx === 0 ? 1 : 0,
                    transform:
                      idx === 0
                        ? "translate3d(0, 0, 0)"
                        : "translate3d(0, 40px, 0)",
                    position: "absolute",
                    left: 0,
                    top: -40,
                    width: "100%",
                    textAlign: "left",
                    pointerEvents: "none",
                  }}
                >
                  <b>{`0 ${item.id}`}</b>
                </h1>
              ))}
            </div>
          </div>
        </div>

        <div className="cards max-lg:scale-60">
          {cardArray.map((item, index) => (
            <div
              key={item.id}
              className="card transform-gpu w-72 h-96 bg-white rounded-xl shadow-lg overflow-hidden"
              style={{ willChange: "transform" }}
              ref={(el: HTMLDivElement | null) => {
                cardRef.current[index] = el;
              }}
            >
              <div className="card-image contain-content w-full h-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={600}
                  height={600}
                  sizes="(max-width: 1024px) 288px, 600px"
                  quality={80}
                  loading="lazy"
                  decoding="async"
                  style={{ objectFit: item.fit }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cards;
