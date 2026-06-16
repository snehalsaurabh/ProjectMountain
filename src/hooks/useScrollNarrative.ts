"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  progressToAltitude,
  progressToAtmosphere,
  progressToCamp,
} from "@/lib/animations/altitude";
import { gsap, registerGsapPlugins } from "@/lib/animations/gsap";
import { useReducedMotion } from "./useReducedMotion";

export interface ScrollNarrativeState {
  progress: number;
  altitude: number;
  camp: string;
}

let currentState: ScrollNarrativeState = {
  progress: 0,
  altitude: 0,
  camp: "Base Camp",
};

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function updateState(progress: number) {
  currentState = {
    progress,
    altitude: progressToAltitude(progress),
    camp: progressToCamp(progress),
  };
  progressToAtmosphere(progress);
  notifyListeners();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return currentState;
}

function getServerSnapshot(): ScrollNarrativeState {
  return { progress: 0, altitude: 0, camp: "Base Camp" };
}

export function useScrollNarrativeState(): ScrollNarrativeState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function ScrollNarrativeController() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    registerGsapPlugins();

    const handleScroll = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollHeight <= 0
          ? 0
          : Math.min(1, Math.max(0, window.scrollY / scrollHeight));
      updateState(progress);
    };

    if (reducedMotion) {
      handleScroll();
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }

    const ctx = gsap.context(() => {
      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
            onUpdate: (self) => updateState(self.progress),
          },
        }
      );
    });

    handleScroll();

    return () => ctx.revert();
  }, [reducedMotion]);

  return null;
}

export function useScrollNarrative(): ScrollNarrativeState {
  const [mounted, setMounted] = useState(false);
  const state = useScrollNarrativeState();

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? state : getServerSnapshot();
}
