"use client";

import React, { useRef } from "react";
import AnimatedHeaderSection from "./animated/AnimatedHeaderSection";
import { servicesData } from "./constants/index";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const serviceRefs = useRef<Array<HTMLDivElement | null>>([]);
  const text = `I build secure, dynamic full-stack apps
   with interactive, performance-optimized web / mobile apps`;

  useGSAP(
    () => {
      serviceRefs.current.forEach((el) => {
        if (!el) return;

        gsap.from(el, {
          y: 120,
          opacity: 0.4,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          duration: 0.8,
          ease: "circ.out",
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-black relative overflow-clip pb-32"
    >
      <AnimatedHeaderSection
        subTitle={"Behind the scene, Beyond the screen"}
        title={"Skills & Expertise"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      {servicesData.map((service, index) => (
        <div
          ref={(el: HTMLDivElement | null) => {
            serviceRefs.current[index] = el;
          }}
          key={service.title}
          className="sticky px-6 sm:px-10 pt-6 pb-12 text-white bg-black border-t border-white/20"
          style={{
            top: `calc(10vh + ${index * 4.5}em)`,
          }}
        >
          <div className="flex items-center justify-between gap-4 font-light">
            <div className="flex flex-col gap-6">
              <h3 className="text-4xl lg:text-5xl">{service.title}</h3>
              <p className="text-xl leading-relaxed tracking-wide lg:tracking-widest lg:text-2xl text-white/60 text-pretty">
                {service.description}
              </p>
              <div className="flex flex-col gap-2 text-2xl sm:gap-4 lg:text-3xl text-white/80">
                {service.items.map((item, itemIndex) => (
                  <div key={`item-${index}-${itemIndex}`}>
                    <h4 className="flex items-baseline">
                      <span className="mr-6 sm:mr-12 text-lg text-white/30 font-mono">
                        0{itemIndex + 1}
                      </span>
                      <span>{item.title}</span>
                    </h4>
                    {itemIndex < service.items.length - 1 && (
                      <div className="w-full h-[1px] bg-white/10 mt-2" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Services;
