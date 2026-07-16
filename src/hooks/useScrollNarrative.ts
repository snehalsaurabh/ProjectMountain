"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  progressToAltitude,
  progressToAtmosphere,
  progressToCamp,
} from "@/lib/animations/altitude";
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
  const clamped = Math.min(1, Math.max(0, progress));
  currentState = {
    progress: clamped,
    altitude: progressToAltitude(clamped),
    camp: progressToCamp(clamped),
  };
  progressToAtmosphere(clamped);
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

function readScrollProgress(): number {
  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  if (scrollHeight <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / scrollHeight));
}

/** Drives altitude from page scroll. Uses native scroll for reliable updates. */
export function ScrollNarrativeController() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        updateState(readScrollProgress());
      });
    };

    updateState(readScrollProgress());
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Recalculate when layout height changes (images, fonts)
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.documentElement);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
    };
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
