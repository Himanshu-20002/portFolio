"use client";

import { Button } from "@/components/ui/button";
import { useLenis } from "lenis/react";

export function AboutMe() {
  const lenis = useLenis();
  return (
    <section
      id="about"
      className="relative min-h-[85vh] w-full flex flex-col items-center justify-center px-4 py-24 md:py-32 bg-[#f7f6f3] text-zinc-950 overflow-hidden"
    >
      {/* Subtle static editorial ambient wash */}
      <div
        aria-hidden="true"
        className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[80vw] max-w-[900px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(124, 58, 237, 0.09) 0%, rgba(59, 130, 246, 0.05) 45%, transparent 72%)",
        }}
      />

      <div className="max-w-5xl mx-auto w-full flex flex-col items-center text-center z-10 mt-6 md:mt-0">
        {/* Eyebrow */}
        <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-purple-600/90 mb-5">
          01 / Introduction
        </span>

        {/* Title */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 text-zinc-950 tracking-tight">
          About{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600">
            Me
          </span>
        </h2>

        {/* Description */}
        <p className="text-base md:text-lg text-zinc-600 leading-relaxed max-w-3xl mb-12">
          Hello, I&apos;m{" "}
          <strong className="text-zinc-950 font-semibold">Himanshu</strong>,
          passionate about building clean, scalable, and modern web
          applications. I enjoy working across the full stack, constantly
          learning new technologies, and refining my problem-solving skills to
          build real-world solutions.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            asChild
            className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-xl px-8 h-12 transition-all shadow-md hover:shadow-lg font-medium text-sm cursor-pointer"
          >
            <a
              href="/himanshu_resume.pdf?v=1"
              download="Himanshu_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View CV
            </a>
          </Button>
          <Button
            onClick={() => {
              const target = document.getElementById("portfolio");
              if (!target) return;
              if (lenis) {
                lenis.scrollTo(target, { duration: 1.4 });
              } else {
                target.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-white hover:bg-zinc-100 border border-zinc-200/90 text-zinc-900 rounded-xl px-8 h-12 transition-all shadow-sm hover:shadow font-medium text-sm cursor-pointer"
          >
            View Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
