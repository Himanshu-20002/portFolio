"use client";

import { useRive } from "@rive-app/react-canvas";
import React from "react";

declare global {
  interface Window {
    __heroRiveReady?: boolean;
  }
}

const notifyReady = () => {
  if (typeof window !== "undefined") {
    window.__heroRiveReady = true;
    window.dispatchEvent(new Event("hero-rive-ready"));
  }
};

const RiveHero = ({ className }: { className?: string }) => {
  const { RiveComponent } = useRive({
    src: "/parallax_hero.riv",
    autoplay: true,
    stateMachines: "MainStateMachine",
    onLoad: notifyReady,
    onLoadError: notifyReady,
  });

  return <RiveComponent className={className} />;
};

export default RiveHero;
