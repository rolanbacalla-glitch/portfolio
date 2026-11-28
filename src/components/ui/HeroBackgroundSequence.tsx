"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import HeroStippleEntrance from "@/components/ui/HeroStippleEntrance";
import {
  HERO_BACKGROUNDS,
  type HeroBackgroundId,
} from "@/lib/heroBackgrounds";

interface HeroBackgroundSequenceProps {
  activeId: HeroBackgroundId;
  selectionKey: number;
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeTabVisibility(callback: () => void) {
  if (typeof document === "undefined") return () => {};
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getTabVisibleSnapshot() {
  if (typeof document === "undefined") return true;
  return !document.hidden;
}

/**
 * Renders only the single hero background currently selected by the user:
 * - Particle (default on load): Mercury-inspired stipple canvas
 * - Kinetic / Parametric / Architectural: loops smoothly only when chosen from the dropdown
 *
 * Automatically pauses offscreen or when the browser tab is hidden, adapts natively
 * to light and dark themes, and honours prefers-reduced-motion.
 */
export default function HeroBackgroundSequence({
  activeId,
  selectionKey,
}: HeroBackgroundSequenceProps) {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const isTabVisible = useSyncExternalStore(
    subscribeTabVisibility,
    getTabVisibleSnapshot,
    () => true
  );

  const [isInViewport, setIsInViewport] = useState(true);
  const isRunning = isInViewport && isTabVisible && !reducedMotion;

  const activeOption = HERO_BACKGROUNDS.find((item) => item.id === activeId);
  const activeVideoBasePath = activeOption?.videoBasePath;
  const themeSuffix = theme === "dark" ? "dark" : "light";

  // Pause active video when hero section scrolls offscreen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  // Control playback of the selected background video (no auto-advancing)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeVideoBasePath) return;

    if (isRunning) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore AbortError if user switches selection before playback resolves
        });
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [activeId, activeVideoBasePath, themeSuffix, isRunning]);

  const showParticle = activeId === "particle" || reducedMotion;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {showParticle ? (
        <div className="absolute inset-0">
          <HeroStippleEntrance key={selectionKey} />
        </div>
      ) : (
        activeVideoBasePath && (
          <video
            key={`${activeId}-${themeSuffix}`}
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-80 transition-opacity duration-500 ease-out dark:opacity-85"
          >
            <source
              src={`${activeVideoBasePath}-${themeSuffix}.webm`}
              type="video/webm"
            />
            <source
              src={`${activeVideoBasePath}-${themeSuffix}.mp4`}
              type="video/mp4"
            />
          </video>
        )
      )}
    </div>
  );
}
