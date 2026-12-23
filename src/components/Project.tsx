"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Smartphone, Globe } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ProjectItem {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  type: string;
  icon: React.ReactNode;
  github: string;
  live: string;
  featured: boolean;
  category: string;
}

const projects: ProjectItem[] = [
  {
    title: "PM_Manager",
    description: "Team Project & Task Management System",
    image: "/img/image.png",
    technologies: ["Next.js", "Tailwind", "Firebase", "GSAP"],
    type: "Web App",
    icon: <Globe className="h-4 w-4" />,
    github: "https://github.com/Himanshu-20002/PM_Manager",
    live: "https://pm-manager-eight.vercel.app/",
    featured: true,
    category: "Apps",
  },
  {
    title: "Habib's Hair & Beauty",
    description:
      "A production-ready salon website built for lead generation with online appointment booking, admin dashboard, SEO optimization, and automated WhatsApp workflows.",
    image: "/img/habibs.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Zapier",
      "GSAP",
      "Vercel",
    ],
    type: "Client Project",
    icon: <Globe className="h-4 w-4" />,
    github: "",
    live: "https://habibs-hair-beauty-salon.vercel.app/",
    featured: true,
    category: "Landing Page",
  },
  {
    title: "EventGo",
    description: "AI-Integrated Event Planner",
    image: "/img/eventgo.png",
    technologies: ["React Native", "Node.js", "Firebase", "Google Gemini API"],
    type: "Mobile App",
    icon: <Smartphone className="h-4 w-4" />,
    github: "https://github.com/Himanshu-20002/eventGo",
    live: "",
    featured: true,
    category: "AI",
  },
  {
    title: "Interactive Game Dashboard",
    description:
      "A full-featured immersive gaming dashboard packed with scroll transitions, leaderboards, and animated data visualizations.",
    image: "/img/projectImg1.png",
    technologies: ["React", "Redux", "Firebase", "GSAP"],
    type: "Web App",
    icon: <Smartphone className="h-4 w-4" />,
    github: "https://github.com/Himanshu-20002/gaming-webapp.git",
    live: "https://next-valorant.vercel.app/",
    featured: true,
    category: "Apps",
  },
  {
    title: "OrthoNow",
    description:
      "Healthcare landing page optimized for conversions with GA4 & GTM event tracking, CRM integration architecture, conversion attribution, and performance optimization.",
    image: "/img/orthonow.png",
    technologies: [
      "Next.js",
      "Google Analytics 4",
      "Google Tag Manager",
      "HubSpot",
      "Node.js",
      "TypeScript",
      "Vercel",
    ],
    type: "Healthcare Platform",
    icon: <Globe className="h-4 w-4" />,
    github: "",
    live: "https://namoza-developer-assignment-wheat.vercel.app/",
    featured: true,
    category: "Landing Page",
  },
  {
    title: "Webberry Digital Agency",
    description:
      "A high-end digital agency website featuring glassmorphic UI, smooth GSAP animations, and a premium aesthetic.",
    image: "/img/webberry.png",
    technologies: ["Next.js", "GSAP", "Tailwind CSS", "Framer Motion"],
    type: "Web App",
    icon: <Globe className="h-4 w-4" />,
    github: "https://github.com/Himanshu-20002/webberry-frontend.git",
    live: "https://webberry-frontend.vercel.app/",
    featured: false,
    category: "Landing Page",
  },
  {
    title: "Grocery Delivery App",
    description:
      "A scalable grocery app with real-time location tracking, admin dashboard, and WebSockets, inspired by Blinkit.",
    image: "/img/mobb1.png",
    technologies: ["React", "Node.js", "Socket.io", "WebRTC", "MongoDB"],
    type: "Mobile App",
    icon: <Smartphone className="h-4 w-4" />,
    github: "",
    live: "",
    featured: false,
    category: "Apps",
  },
  {
    title: "Multi-vendor E-commerce App",
    description:
      "Cross-platform e-commerce app featuring real-time order tracking and instant location updates.",
    image: "/img/mob2.png",
    technologies: ["React Native", "Socket.io", "GraphQL", "PostgreSQL"],
    type: "Mobile App",
    icon: <Smartphone className="h-4 w-4" />,
    github: "",
    live: "",
    featured: false,
    category: "Apps",
  },
  {
    title: "Web Scraper API",
    description:
      "High-performance web scraping API service built with Express and React. Features real-time data visualization.",
    image: "/img/mob3.png",
    technologies: ["React", "D3.js", "GSAP", "WebSocket", "Express"],
    type: "Web App",
    icon: <Globe className="h-4 w-4" />,
    github: "",
    live: "",
    featured: false,
    category: "Apps",
  },
  {
    title: "Nike Website",
    description:
      "A dynamic Nike showcase website featuring interactive 3D product models, fluid animations, and a modern e-commerce experience.",
    image: "/img/nike.png",
    technologies: ["Next.js", "OpenAI", "Prisma", "PostgreSQL", "Tailwind"],
    type: "Web App",
    icon: <Globe className="h-4 w-4" />,
    github: "",
    live: "https://next-nike-mauve.vercel.app/",
    featured: true,
    category: "AI",
  },
  {
    title: "SS Group Web Platform",
    description:
      "A dynamic SS Group website featuring interactive 3D product models, fluid animations, and a modern showcase experience.",
    image: "/img/ssgroup.png",
    technologies: ["Next.js", "Tailwind", "GSAP"],
    type: "Web App",
    icon: <Globe className="h-4 w-4" />,
    github: "https://github.com/Himanshu-20002/ssgroup.git",
    live: "https://ssgroup-chi.vercel.app/",
    featured: true,
    category: "Landing Page",
  },
  {
    title: "Animated Component Library",
    description:
      "An interactive landing page built with GSAP featuring immersive animations and WebGL effects.",
    image: "/img/projectImg3.png",
    technologies: ["Three.js", "React", "GSAP", "WebGL", "Tailwind"],
    type: "Web App",
    icon: <Globe className="h-4 w-4" />,
    github: "",
    live: "https://landing-page-bay-seven-16.vercel.app/",
    featured: true,
    category: "Landing Page",
  },
];

const isValidUrl = (url?: string) => Boolean(url && url !== "#" && url.trim() !== "");

function ProjectCardContent({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const hasGithub = isValidUrl(project.github);
  const hasLive = project.type !== "Mobile App" && isValidUrl(project.live);

  return (
    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11]/95 via-[#0e0e11]/30 to-transparent flex flex-col justify-end p-6 md:p-8 group/content">
      <div className="relative z-10 space-y-3 md:space-y-4 lg:translate-y-6 lg:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]">
        <div className="flex justify-between items-center">
          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-[10px] font-mono tracking-[0.2em] px-3 py-1">
            {project.type}
          </Badge>
          <span className="text-[10px] font-mono text-white/30 tracking-[0.3em] font-bold">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h4 className="text-3xl font-sans tracking-tight text-white leading-tight font-black group-hover:text-purple-400 transition-colors">
          {project.title}
        </h4>

        <p className="text-xs text-neutral-300 font-sans line-clamp-2 max-w-[90%] leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 py-1">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-[9px] px-2.5 py-1 rounded-full bg-white/10 text-purple-300 border border-white/10 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>

        {(hasGithub || hasLive) && (
          <div className="flex gap-4 pt-2">
            {hasGithub && (
              <Button
                size="sm"
                variant="outline"
                className="h-11 rounded-xl text-[10px] font-mono uppercase bg-white/10 border-white/15 text-white hover:border-purple-500/50 hover:bg-purple-500/20 flex-1 transition-all duration-300"
                asChild
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-4 w-4 mr-2" /> REPO
                </a>
              </Button>
            )}
            {hasLive && (
              <Button
                size="sm"
                className="h-11 rounded-xl text-[10px] font-mono uppercase bg-purple-600 hover:bg-purple-500 text-white border-0 flex-1 shadow-[0_10px_20px_rgba(168,85,247,0.3)] transition-all duration-300"
                asChild
              >
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-2" /> LIVE
                </a>
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Default state content - Hidden on mobile, shows on desktop until hover */}
      <div className="hidden lg:flex absolute inset-x-8 bottom-8 flex-col gap-2 group-hover:opacity-0 transition-opacity duration-500">
        <div className="w-12 h-[2px] bg-purple-500 mb-2" />
        <h4 className="text-2xl font-sans text-white leading-tight font-black tracking-tight">
          {project.title}
        </h4>
        <span className="text-[10px] font-mono text-purple-400/70 uppercase tracking-[0.2em]">
          {String(index + 1).padStart(2, "0")} / DISCOVER CASE_STUDY
        </span>
      </div>
    </div>
  );
}

export default function Projects() {
  const rootRef = useRef<HTMLElement>(null);
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const entryContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "AI", "Landing Page", "Apps"];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useGSAP(
    () => {
      const track = trackRef.current;
      const pinContainer = pinContainerRef.current;
      const scrollSection = scrollSectionRef.current;
      const entryContainer = entryContainerRef.current;
      if (
        !track ||
        !pinContainer ||
        !scrollSection ||
        !entryContainer ||
        window.innerWidth < 1024
      )
        return;

      const getScrollAmount = () => track.scrollWidth - window.innerWidth;

      gsap.fromTo(
        entryContainer,
        { x: "45vw", y: "20vh", force3D: true },
        {
          x: 0,
          y: 0,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: scrollSection,
            start: "top bottom",
            end: "top top",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      );

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: scrollSection,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      id="portfolio"
      ref={rootRef}
      className="bg-[#0e0e11] text-[#e0e0d5] relative z-10 overflow-hidden border-t border-white/5"
    >
      {/* Lightweight static radial atmosphere (replaces blur-[150px] blobs & 150vw spinning SVG) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 15% 15%, rgba(147, 51, 234, 0.14), transparent 70%), radial-gradient(ellipse 50% 45% at 85% 85%, rgba(168, 85, 247, 0.12), transparent 70%), radial-gradient(ellipse 40% 35% at 50% 45%, rgba(236, 72, 153, 0.08), transparent 70%)",
        }}
      />

      {/* Intro Block */}
      <div className="relative w-full min-h-[50vh] lg:min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10 lg:py-20 z-20">
        <div className="max-w-6xl mx-auto text-center pointer-events-none">
          <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95] font-sans font-black tracking-tighter text-white uppercase">
            FEATURED{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-purple-500">
              PROJECTS
            </span>
            <br />
            CRAFTED WITH{" "}
            <span className="fiery-text">PRECISION</span>
            <br />
            AND <span className="text-white">PURPOSE</span>.
          </h2>
          <p className="mt-6 lg:mt-12 text-base md:text-xl text-neutral-400 font-sans max-w-2xl mx-auto font-medium tracking-wide">
            A curated selection of digital experiences ranging from immersive
            web apps to scalable mobile solutions.
          </p>
        </div>
      </div>

      {/* HORIZONTAL SCROLL SECTION FOR DESKTOP */}
      <div ref={scrollSectionRef} className="relative w-full z-20">
        <div
          ref={pinContainerRef}
          className="hidden lg:flex w-full h-screen items-center relative overflow-hidden"
        >
          <div
            ref={entryContainerRef}
            className="w-max h-full flex items-center"
          >
            <div
              ref={trackRef}
              className="flex flex-nowrap shrink-0 gap-32 px-28 w-max h-full items-center will-change-transform"
            >
              {/* Cluster 1 - Single Wide */}
              <div className="relative w-[42rem] h-[28rem] shrink-0 flex items-center justify-center group">
                <div className="w-full h-full relative overflow-hidden rounded-3xl shadow-2xl transition-colors duration-500 bg-neutral-900/40 border border-purple-500/20 group-hover:border-purple-500/50">
                  <Image
                    src={projects[0].image}
                    alt={projects[0].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <ProjectCardContent project={projects[0]} index={0} />
                </div>
              </div>

              {/* Cluster 2 - Double Vertical */}
              <div className="relative w-[34rem] h-[52rem] shrink-0 flex flex-col justify-between">
                <div className="relative w-full h-[24rem] overflow-hidden rounded-3xl shadow-2xl bg-neutral-900/40 border border-cyan-500/20 group-hover:border-cyan-500/50 group transition-colors duration-500">
                  <Image
                    src={projects[1].image}
                    alt={projects[1].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 34rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <ProjectCardContent project={projects[1]} index={1} />
                </div>
                <div className="relative w-[34rem] h-[24rem] overflow-hidden rounded-3xl shadow-2xl bg-neutral-900/40 border border-pink-500/20 group-hover:border-pink-500/50 group self-start transition-colors duration-500">
                  <Image
                    src={projects[2].image}
                    alt={projects[2].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 34rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <ProjectCardContent project={projects[2]} index={2} />
                </div>
              </div>

              {/* Quote Block */}
              <div className="w-[36rem] shrink-0 px-8 relative">
                <div className="absolute -top-20 -left-10 text-[10rem] font-serif text-white/5 pointer-events-none leading-none">
                  &quot;
                </div>
                <h3 className="font-sans font-black tracking-tighter text-5xl sm:text-6xl bg-gradient-to-br from-white via-purple-300 to-purple-600 bg-clip-text text-transparent mb-10 leading-[1.02]">
                  &quot;Code is where the imagination meets reality.&quot;
                </h3>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500" />
                  <p className="font-mono text-sm tracking-[0.4em] text-neutral-400 uppercase">
                    HIMANSHU . 2026
                  </p>
                </div>
              </div>

              {/* Cluster 3 - Massive Hero */}
              <div className="relative w-[64rem] h-[28rem] shrink-0 group">
                <div className="w-full h-full relative overflow-hidden rounded-3xl shadow-2xl bg-neutral-900/40 border border-white/10 group-hover:border-purple-400/40 transition-colors duration-500">
                  <Image
                    src={projects[3].image}
                    alt={projects[3].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 64rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <ProjectCardContent project={projects[3]} index={3} />
                </div>
              </div>

              {/* Cluster 4 - Asymmetric Double (Fixed: projects[4] OrthoNow + projects[5] Webberry) */}
              <div className="relative w-[34rem] h-[52rem] shrink-0 flex flex-col justify-between">
                <div className="relative w-full h-[24rem] overflow-hidden rounded-3xl shadow-2xl bg-neutral-900/40 border border-cyan-500/20 group-hover:border-cyan-500/50 group transition-colors duration-500">
                  <Image
                    src={projects[4].image}
                    alt={projects[4].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 34rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <ProjectCardContent project={projects[4]} index={4} />
                </div>
                <div className="relative w-[34rem] h-[24rem] overflow-hidden rounded-3xl shadow-2xl bg-neutral-900/40 border border-pink-500/20 group-hover:border-pink-500/50 group self-start transition-colors duration-500">
                  <Image
                    src={projects[5].image}
                    alt={projects[5].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 34rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <ProjectCardContent project={projects[5]} index={5} />
                </div>
              </div>

              {/* Cluster 5 */}
              <div className="relative w-[42rem] h-[28rem] shrink-0 flex items-center justify-center group">
                <div className="w-full h-full relative overflow-hidden rounded-3xl shadow-2xl transition-colors duration-500 bg-neutral-900/40 border border-purple-500/20 group-hover:border-purple-500/50">
                  <Image
                    src={projects[6].image}
                    alt={projects[6].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42rem"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <ProjectCardContent project={projects[6]} index={6} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HORIZONTAL CAROUSEL SECTION FOR MOBILE */}
        <div className="lg:hidden flex flex-col gap-10 py-24 z-20 relative">
          <div className="px-8 flex flex-col gap-2">
            <Badge className="w-fit bg-purple-500/20 text-purple-400 border-purple-500/30 text-[10px] uppercase tracking-widest px-3 py-1">
              Selected Works
            </Badge>
            <div className="flex justify-between items-end">
              <h3 className="text-5xl font-sans font-black tracking-tighter uppercase text-white leading-none">
                Portfolio
              </h3>
              <div className="flex gap-2 items-center text-cyan-400">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em]">
                  Swipe
                </span>
                <Smartphone className="w-3 h-3" />
              </div>
            </div>
          </div>

          {/* Category Tabs - Mobile Only */}
          <div className="flex flex-wrap gap-2 px-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${activeCategory === category
                  ? "bg-purple-600 text-white shadow-[0_4px_12px_rgba(168,85,247,0.3)]"
                  : "bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex overflow-x-auto gap-8 px-8 pb-16 snap-x snap-mandatory no-scrollbar scroll-smooth">
            {filteredProjects.map((project, idx) => {
              const hasGithub = isValidUrl(project.github);
              const hasLive =
                project.type !== "Mobile App" && isValidUrl(project.live);

              return (
                <div
                  key={project.title}
                  className="min-w-[88vw] snap-center flex flex-col rounded-[2rem] overflow-hidden bg-neutral-900/80 border border-white/10 shadow-xl"
                >
                  {/* Image top container (16:9 aspect ratio) */}
                  <div className="relative w-full aspect-video overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="88vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Content area below image */}
                  <div className="flex flex-col p-6 gap-4 bg-[#0e0e11]/90">
                    <div className="flex justify-between items-center">
                      <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-[10px] font-mono tracking-[0.2em] px-3 py-1">
                        {project.type}
                      </Badge>
                      <span className="text-[10px] font-mono text-white/30 tracking-[0.3em] font-bold">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h4 className="text-2xl font-sans tracking-tight text-white font-black leading-tight">
                      {project.title}
                    </h4>

                    <p className="text-xs text-neutral-400 font-sans line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 py-1">
                      {project.technologies.slice(0, 4).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[9px] px-2.5 py-1 rounded-full bg-white/5 text-purple-300 border border-white/10 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="text-[9px] px-2.5 py-1 rounded-full bg-white/5 text-purple-300 border border-white/10 font-mono">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>

                    {(hasGithub || hasLive) && (
                      <div className="flex gap-4 pt-2">
                        {hasGithub && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-10 rounded-xl text-[10px] font-mono uppercase bg-white/5 border-white/10 text-white hover:border-purple-500/50 hover:bg-purple-500/20 flex-1 transition-all duration-300"
                            asChild
                          >
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github className="h-4 w-4 mr-2" /> REPO
                            </a>
                          </Button>
                        )}
                        {hasLive && (
                          <Button
                            size="sm"
                            className="h-10 rounded-xl text-[10px] font-mono uppercase bg-purple-600 hover:bg-purple-500 text-white border-0 flex-1 shadow-[0_10px_20px_rgba(168,85,247,0.3)] transition-all duration-300"
                            asChild
                          >
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-4 w-4 mr-2" /> LIVE
                            </a>
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
