"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import HeroStippleEntrance from "@/components/ui/HeroStippleEntrance";

interface HeroVideoScene {
  id: string;
  basePath: string;
  durationMs: number;
}

const STIPPLE_DURATION_MS = 10800;
const VIDEO_FALLBACK_BUFFER_MS = 1500;
const TOTAL_SCENES = 4;

const HERO_VIDEO_SCENES: HeroVideoScene[] = [
  {
    id: "ribbons",
    basePath: "/videos/hero-bg-ribbons",
    durationMs: 6000,
  },
  {
    id: "topography",
    basePath: "/videos/hero-bg-topography",
    durationMs: 6000,
  },
  {
    id: "prism",
    basePath: "/videos/hero-bg-prism",
    durationMs: 6000,
  },
];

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
 * Orchestrates all 4 hero section backgrounds in strict sequence on every page load:
 * 1. Mercury-inspired stipple particle entrance (canvas)
 * 2. Kinetic Architectural Ribbons (6s short video)
 * 3. Parametric Contour Topography (6s short video)
 * 4. Architectural Daylight & Orbital Arcs (6s short video)
 *
 * Each video loads progressively just ahead of its turn in sequence, adapts natively
 * to light/dark themes, pauses when offscreen or hidden, and honours reduced motion.
 */
export default function HeroBackgroundSequence() {
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([null, null, null]);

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

  const [sequence, setSequence] = useState({ index: 0, cycle: 0 });
  const [isInViewport, setIsInViewport] = useState(true);

  const activeIndex = sequence.index;
  const isRunning = isInViewport && isTabVisible && !reducedMotion;

  // Pause sequence when hero section scrolls offscreen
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

  const advanceSequence = useCallback(() => {
    setSequence((prev) => {
      const nextIndex = (prev.index + 1) % TOTAL_SCENES;
      return {
        index: nextIndex,
        cycle: nextIndex === 0 ? prev.cycle + 1 : prev.cycle,
      };
    });
  }, []);

  // Advance from Scene 1 (Stipple canvas) to Scene 2 (first short video)
  useEffect(() => {
    if (!isRunning || activeIndex !== 0) return;

    const timer = setTimeout(() => {
      advanceSequence();
    }, STIPPLE_DURATION_MS);

    return () => clearTimeout(timer);
  }, [activeIndex, isRunning, advanceSequence]);

  // Control playback of the active video scene (indices 1, 2, 3) and pause inactive ones
  useEffect(() => {
    if (reducedMotion) return;

    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      const sceneIndex = i + 1;

      if (sceneIndex === activeIndex && isRunning) {
        try {
          if (video.ended || video.currentTime >= (video.duration || 6) - 0.1) {
            video.currentTime = 0;
          }
        } catch {
          // Ignore seek errors before metadata is ready
        }

        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // If autoplay is blocked, fallback timer still advances cleanly
          });
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
        if (sceneIndex !== activeIndex) {
          try {
            if (video.readyState >= 1 && video.currentTime !== 0) {
              video.currentTime = 0;
            }
          } catch {
            // Ignore seek errors before metadata is ready
          }
        }
      }
    });

    if (activeIndex >= 1 && isRunning) {
      const scene = HERO_VIDEO_SCENES[activeIndex - 1];
      fallbackTimer = setTimeout(() => {
        advanceSequence();
      }, scene.durationMs + VIDEO_FALLBACK_BUFFER_MS);
    }

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [activeIndex, isRunning, reducedMotion, theme, advanceSequence]);

  // Progressive sequential loading: mount the active video and preload the immediate next video
  const nextIndex = (activeIndex + 1) % TOTAL_SCENES;
  const themeSuffix = theme === "dark" ? "dark" : "light";
  const showStipple = activeIndex === 0 || reducedMotion;
  const mountStipple = showStipple || activeIndex === 1;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Scene 1: Existing Mercury-inspired stipple particle choreography */}
      {mountStipple && (
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            showStipple ? "opacity-100" : "opacity-0"
          }`}
        >
          <HeroStippleEntrance key={sequence.cycle} />
        </div>
      )}

      {/* Scenes 2–4: Bespoke short background videos loaded & played in sequence */}
      {!reducedMotion &&
        HERO_VIDEO_SCENES.map((scene, idx) => {
          const sceneIndex = idx + 1;
          const isActive = activeIndex === sceneIndex;
          const isNext = nextIndex === sceneIndex;
          const shouldMount = isActive || isNext;

          if (!shouldMount) return null;

          const webmSrc = `${scene.basePath}-${themeSuffix}.webm`;
          const mp4Src = `${scene.basePath}-${themeSuffix}.mp4`;

          return (
            <video
              key={`${scene.id}-${themeSuffix}`}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              muted
              playsInline
              preload="auto"
              tabIndex={-1}
              onEnded={() => {
                if (activeIndex === sceneIndex) {
                  advanceSequence();
                }
              }}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-out ${
                isActive ? "opacity-80 dark:opacity-85" : "opacity-0"
              }`}
            >
              <source src={webmSrc} type="video/webm" />
              <source src={mp4Src} type="video/mp4" />
            </video>
          );
        })}
    </div>
  );
}
