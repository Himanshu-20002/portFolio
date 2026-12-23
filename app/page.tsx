import dynamic from "next/dynamic";
import React from "react";
import LoadingScreen from "@/src/components/LoadingScreen";
import Hero from "@/src/components/Hero";
import HeroAbout from "@/src/components/heroabout";
import { AboutMe } from "@/src/components/AboutMe";
import HeroSlider from "@/src/components/HeroSlider";
import Services from "@/src/components/Services";
import Cards from "@/src/components/cards";
import Projects from "@/src/components/Project";

// Dynamically import non-pinned bottom sections
const TechStack = dynamic(() => import("@/src/components/TechStack"));
const Contact = dynamic(() => import("@/src/components/Contact"));
const Footer = dynamic(() => import("@/src/components/Footer"));

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-black">
      <LoadingScreen />
      <Hero />
      <HeroAbout />
      <AboutMe />
      <HeroSlider />
      <Services />
      <Cards />
      <Projects />
      <TechStack />
      <Contact />
      <Footer />
    </main>
  );
}
