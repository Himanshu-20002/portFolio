"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";

const navItems = ["about", "services", "portfolio", "contact"];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lenis = useLenis();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setIsMenuOpen(false);
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.4 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname !== "/") return;
    e.preventDefault();
    setIsMenuOpen(false);
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed z-[100] w-full h-16 transition-all duration-500 top-0 left-0 px-4 sm:px-8"
      style={{ transform: "translate3d(0, 0, 0)", willChange: "transform" }}
    >
      <header className="relative w-full h-full bg-black/50 backdrop-blur-md border-b border-white/10 rounded-2xl mt-2 overflow-hidden group/nav">
        {/* Full Navbar Gradient Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5 pointer-events-none" />
        <div className="absolute -bottom-[2px] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent opacity-0 group-hover/nav:opacity-100 transition-opacity duration-700" />
        <nav className="container mx-auto h-full flex items-center justify-between px-6">
          <div className="flex items-center gap-3 group">
            <Link
              href="/"
              onClick={handleHomeClick}
              aria-label="Home"
              className="flex items-center gap-2 text-white font-bold tracking-tighter text-xl uppercase"
            >
              <div className="relative w-8 h-8 group-hover:scale-110 transition-transform duration-500">
                <div className="absolute inset-0 rounded-full bg-cyan-400/25 blur-sm" />
                <Image
                  src="/img/moon.png"
                  alt="Celestial moon logo"
                  width={32}
                  height={32}
                  className="relative z-10 object-contain animate-slow-spin mix-blend-screen brightness-150"
                />
              </div>
              <span className="group-hover:text-purple-400 transition-colors">
                Himanshu<span className="text-purple-500">.</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10" role="list">
            {navItems.map((item) => (
              <Link
                className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-all duration-300 hover:scale-110"
                key={item}
                href={`#${item}`}
                onClick={(e) => handleNavClick(e, item)}
                aria-label={`Navigate to ${item} section`}
                role="listitem"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-black/95 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col p-8 gap-8 md:hidden animate-in fade-in zoom-in-95 duration-300 z-[101] shadow-2xl">
          {navItems.map((item) => (
            <Link
              className="text-2xl uppercase tracking-[0.3em] text-white font-black italic hover:text-purple-400 transition-colors"
              key={item}
              href={`#${item}`}
              onClick={(e) => handleNavClick(e, item)}
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;
