"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { sliderData } from "../components/constants/index";
import Image from "next/image";

const COPIES = 1;
const config = {
  LERP_FACTOR: 0.06, // Silky inertial glide tail
  PARALLAX_FACTOR: -0.18, // Smooth editorial parallax with lower GPU texture overhead
  IMAGE_SCALE: 1.35, // Cuts GPU backing texture memory ~50% vs 1.9 while preventing edge clipping
  SCROLL_SLIDE_BUDGET: 3.6, // Sweeps smoothly across ~3-4 slides as you scroll past, then hands off
};

export interface SliderItem {
  title: string;
  img: string;
  url?: string;
}

export default function HeroSlider() {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const isSectionVisible = useRef(false);

  const [isClient, setIsClient] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const stateRef = useRef({
    currentX: 0,
    targetX: 0,
    scrollOffset: 0,
    dragOffset: 0,
    minX: 0,
    slideWidth: 390,
    gap: 32,
    isDragging: false,
    startX: 0,
    lastMouseX: 0,
    startDragOffset: 0,
    dragDistance: 0,
    hasActuallyDragged: false,
  });

  const renderedSlides = useMemo(() => {
    const arr: (SliderItem & { key: string })[] = [];
    for (let c = 0; c < COPIES; c++) {
      for (let i = 0; i < sliderData.length; i++) {
        arr.push({
          title: sliderData[i].title,
          img: sliderData[i].img,
          key: `${c}-${i}`,
        });
      }
    }
    return arr;
  }, []);

  useEffect(() => {
    setIsClient(true);
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => setIsMobile(window.innerWidth <= 1000);
    const debouncedResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(onResize, 150);
    };
    onResize();
    window.addEventListener("resize", debouncedResize);
    return () => {
      window.removeEventListener("resize", debouncedResize);
      if (resizeTimeout) clearTimeout(resizeTimeout);
    };
  }, []);

  const slideWidth = isMobile ? 210 : 390;
  const slideGap = isMobile ? 20 : 36;

  useEffect(() => {
    if (!isClient || !sliderRef.current) return;
    const sliderEl = sliderRef.current;
    const s = stateRef.current;
    s.slideWidth = slideWidth;
    s.gap = slideGap;

    const slideStep = s.slideWidth + s.gap;
    const sidePadding = isMobile ? 24 : 72;
    const totalTrackWidth =
      renderedSlides.length * slideStep - s.gap + sidePadding * 2;

    const recalcBounds = () => {
      s.minX = Math.min(0, window.innerWidth - totalTrackWidth);
    };
    recalcBounds();

    const clampX = (x: number) => Math.max(s.minX, Math.min(0, x));

    // Normalized scroll progress across the viewport pass (0 -> 1)
    const computeScrollOffset = () => {
      const rect = sliderEl.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const totalSpan = viewportH + rect.height;
      const rawProgress = (viewportH - rect.top) / totalSpan;
      const clampedProgress = Math.max(0, Math.min(1, rawProgress));
      const maxScrollTravel = Math.min(
        Math.abs(s.minX),
        slideStep * config.SCROLL_SLIDE_BUDGET
      );
      return -clampedProgress * maxScrollTravel;
    };

    const syncTarget = () => {
      s.targetX = clampX(s.scrollOffset + s.dragOffset);
    };

    // Frame first slides immediately on mount
    s.scrollOffset = computeScrollOffset();
    syncTarget();
    s.currentX = s.targetX;

    const applyTransforms = () => {
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${s.currentX}px, 0, 0)`;
      }

      const viewportCenter = window.innerWidth / 2;
      for (let i = 0; i < renderedSlides.length; i++) {
        const img = imageRefs.current[i];
        if (!img) continue;
        const slideCenter =
          s.currentX + sidePadding + i * slideStep + s.slideWidth / 2;
        const distance = slideCenter - viewportCenter;
        if (Math.abs(distance) > window.innerWidth * 1.2) continue;
        const offset = distance * config.PARALLAX_FACTOR;
        img.style.transform = `translate3d(${offset}px, 0, 0) scale(${config.IMAGE_SCALE})`;
      }
    };

    applyTransforms();

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const animate = () => {
      if (!isSectionVisible.current && !s.isDragging) {
        rafRef.current = null;
        return;
      }

      const diff = s.targetX - s.currentX;
      s.currentX += diff * config.LERP_FACTOR;
      applyTransforms();

      // Let the silky glide tail finish cleanly before pausing RAF
      if (!s.isDragging && Math.abs(diff) < 0.05) {
        s.currentX = s.targetX;
        applyTransforms();
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (
        rafRef.current === null &&
        (isSectionVisible.current || s.isDragging)
      ) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        isSectionVisible.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          s.scrollOffset = computeScrollOffset();
          syncTarget();
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 }
    );
    sectionObserver.observe(sliderEl);

    const handleWindowScroll = () => {
      if (!isSectionVisible.current) return;
      s.scrollOffset = computeScrollOffset();
      syncTarget();
      startLoop();
    };

    const handleWindowResize = () => {
      recalcBounds();
      s.scrollOffset = computeScrollOffset();
      syncTarget();
      applyTransforms();
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      s.dragOffset =
        clampX(s.scrollOffset + s.dragOffset - e.deltaX * 1.5) - s.scrollOffset;
      syncTarget();
      startLoop();
    };

    let dragResetTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleTouchStart = (e: TouchEvent) => {
      s.isDragging = true;
      s.startX = e.touches[0].clientX;
      s.startDragOffset = s.dragOffset;
      s.dragDistance = 0;
      s.hasActuallyDragged = false;
      startLoop();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!s.isDragging) return;
      const dx = (e.touches[0].clientX - s.startX) * 2.2;
      s.dragOffset =
        clampX(s.scrollOffset + s.startDragOffset + dx) - s.scrollOffset;
      s.dragDistance = Math.abs(dx);
      if (s.dragDistance > 5) s.hasActuallyDragged = true;
      syncTarget();
      startLoop();
    };

    const handleTouchEnd = () => {
      s.isDragging = false;
      if (dragResetTimeout) clearTimeout(dragResetTimeout);
      dragResetTimeout = setTimeout(() => (s.hasActuallyDragged = false), 100);
    };

    const handleMouseDown = (e: MouseEvent) => {
      e.preventDefault();
      s.isDragging = true;
      s.startX = e.clientX;
      s.lastMouseX = e.clientX;
      s.dragDistance = 0;
      s.hasActuallyDragged = false;
      startLoop();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!s.isDragging) return;
      const dx = (e.clientX - s.lastMouseX) * 1.8;
      s.lastMouseX = e.clientX;
      s.dragOffset =
        clampX(s.scrollOffset + s.dragOffset + dx) - s.scrollOffset;
      s.dragDistance += Math.abs(dx);
      if (s.dragDistance > 3) s.hasActuallyDragged = true;
      syncTarget();
      startLoop();
    };

    const handleMouseUp = () => {
      if (!s.isDragging) return;
      s.isDragging = false;
      if (dragResetTimeout) clearTimeout(dragResetTimeout);
      dragResetTimeout = setTimeout(() => (s.hasActuallyDragged = false), 100);
    };

    const handleDragStart = (ev: DragEvent) => ev.preventDefault();

    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    window.addEventListener("resize", handleWindowResize, { passive: true });
    sliderEl.addEventListener("wheel", handleWheel, { passive: true });
    sliderEl.addEventListener("touchstart", handleTouchStart, { passive: true });
    sliderEl.addEventListener("touchmove", handleTouchMove, { passive: true });
    sliderEl.addEventListener("touchend", handleTouchEnd, { passive: true });
    sliderEl.addEventListener("mousedown", handleMouseDown);
    sliderEl.addEventListener("mouseleave", handleMouseUp);
    sliderEl.addEventListener("dragstart", handleDragStart);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    return () => {
      stopLoop();
      sectionObserver.disconnect();
      if (dragResetTimeout) clearTimeout(dragResetTimeout);

      window.removeEventListener("scroll", handleWindowScroll);
      window.removeEventListener("resize", handleWindowResize);
      sliderEl.removeEventListener("wheel", handleWheel);
      sliderEl.removeEventListener("touchstart", handleTouchStart);
      sliderEl.removeEventListener("touchmove", handleTouchMove);
      sliderEl.removeEventListener("touchend", handleTouchEnd);
      sliderEl.removeEventListener("mousedown", handleMouseDown);
      sliderEl.removeEventListener("mouseleave", handleMouseUp);
      sliderEl.removeEventListener("dragstart", handleDragStart);

      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isClient, isMobile, slideWidth, slideGap, renderedSlides.length]);

  const onSlideClick = (url?: string) => (e: React.MouseEvent) => {
    const s = stateRef.current;
    if (s.dragDistance < 10 && !s.hasActuallyDragged) {
      if (url) window.location.href = url;
    } else {
      e.preventDefault();
    }
  };

  return (
    <section
      ref={sliderRef}
      aria-label="Visual Showcase"
      className="relative overflow-hidden w-full h-[50dvh] lg:h-screen bg-[#f7f6f3] select-none cursor-grab active:cursor-grabbing flex items-center"
      style={{ touchAction: "pan-y", contain: "layout paint" }}
    >
      <div
        ref={trackRef}
        className="flex items-center px-6 lg:px-[72px]"
        style={{ gap: `${slideGap}px`, willChange: "transform" }}
      >
        {renderedSlides.map((slide, i) => (
          <div
            key={slide.key}
            className="group relative shrink-0 overflow-hidden bg-zinc-950 shadow-[0_24px_60px_-15px_rgba(15,15,20,0.24)] ring-1 ring-black/10"
            onClick={onSlideClick(slide.url)}
            style={{
              width: `${slideWidth}px`,
              height: isMobile ? "300px" : "680px",
            }}
          >
            <div className="relative w-full h-full overflow-hidden">
              <Image
                ref={(img) => {
                  imageRefs.current[i] = img;
                }}
                src={slide.img}
                alt={slide.title}
                fill
                sizes="(max-width: 1000px) 210px, 390px"
                loading="lazy"
                decoding="async"
                style={{
                  objectFit: "cover",
                  transform: `translate3d(0px, 0, 0) scale(${config.IMAGE_SCALE})`,
                }}
                draggable={false}
              />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-5 flex justify-between items-center bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <p className="text-sm font-medium tracking-wide text-white">
                {slide.title}
              </p>
              <div className="w-4 h-4 text-neutral-200">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
