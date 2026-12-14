import dynamic from "next/dynamic";
import Hero from "@/src/components/Hero";
import React from "react";
import LenisProvider from "@/src/components/LenisProvider";
import LoadingScreen from "@/src/components/LoadingScreen";

// Dynamically import below-the-fold sections for code splitting while preserving SSR & anchor navigation
const AboutMe = dynamic(() =>
  import("@/src/components/AboutMe").then((mod) => mod.AboutMe)
);
const HeroSlider = dynamic(() => import("@/src/components/HeroSlider"));
const Services = dynamic(() => import("@/src/components/Services"));
const Projects = dynamic(() => import("@/src/components/Project"));
const TechStack = dynamic(() => import("@/src/components/TechStack"));
const Contact = dynamic(() => import("@/src/components/Contact"));
const Footer = dynamic(() => import("@/src/components/Footer"));

export default function Home() {
  return (
    <LenisProvider>
      <LoadingScreen />
      <Hero />
      <AboutMe />
      <HeroSlider />
      <Services />
      <Projects />
      <TechStack />
      <Contact />
      <Footer />
    </LenisProvider>
  );
}
