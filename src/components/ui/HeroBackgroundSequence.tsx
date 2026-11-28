"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import HeroStippleEntrance from "@/components/ui/HeroStippleEntrance";
import { HERO_BACKGROUNDS } from "@/lib/heroBackgrounds";

interface HeroBackgroundSequenceProps {
  activeIndex: number;
  isLocked: boolean;
  cycleKey: number;
  onAdvance: () => void;
}

const VIDEO_FALLBACK_BUFFER_MS = 1500;
const TOTAL_SCENES = HERO_BACKGROUNDS.length;
const VIDEO_SCENES = HERO_BACKGROUNDS.slice(1);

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
 * Renders the 4 hero section backgrounds:
 * 0. Particle (Mercury-inspired stipple particle entrance canvas)
 * 1. Kinetic (6s flowing glass ribbons video)
 * 2. Parametric (6s contour topography video)
 * 3. Architectural (6s daylight caustics & orbital arcs video)
 *
 * When unlocked (default on page load), plays all 4 in strict sequence with progressive
 * preloading. When the user manually picks a background from the header selector, locks
 * and loops that chosen background seamlessly until another is selected.
 */
export default function HeroBackgroundSequence({
  activeIndex,
  isLocked,
  cycleKey,
  onAdvance,
}: HeroBackgroundSequenceProps) {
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

  const [isInViewport, setIsInViewport] = useState(true);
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

  // Auto-advance from Particle (index 0) to Kinetic (index 1) when not manually locked
  useEffect(() => {
    if (!isRunning || isLocked || activeIndex !== 0) return;

    const timer = setTimeout(() => {
      onAdvance();
    }, HERO_BACKGROUNDS[0].durationMs);

    return () => clearTimeout(timer);
  }, [activeIndex, isLocked, isRunning, onAdvance]);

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
            // If autoplay is blocked, fallback timer still advances cleanly when unlocked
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

    if (activeIndex >= 1 && isRunning && !isLocked) {
      const scene = HERO_BACKGROUNDS[activeIndex];
      fallbackTimer = setTimeout(() => {
        onAdvance();
      }, scene.durationMs + VIDEO_FALLBACK_BUFFER_MS);
    }

    return () => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [activeIndex, isLocked, isRunning, reducedMotion, theme, onAdvance]);

  // Progressive sequential loading: mount the active video and preload the immediate next video
  const nextIndex = (activeIndex + 1) % TOTAL_SCENES;
  const themeSuffix = theme === "dark" ? "dark" : "light";
  const showStipple = activeIndex === 0 || reducedMotion;
  const mountStipple = showStipple || (!isLocked && activeIndex === 1);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Scene 1: Particle (Mercury-inspired stipple particle choreography) */}
      {mountStipple && (
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            showStipple ? "opacity-100" : "opacity-0"
          }`}
        >
          <HeroStippleEntrance key={cycleKey} />
        </div>
      )}

      {/* Scenes 2–4: Kinetic, Parametric, Architectural short videos */}
      {!reducedMotion &&
        VIDEO_SCENES.map((scene, idx) => {
          const sceneIndex = idx + 1;
          const isActive = activeIndex === sceneIndex;
          const isNext = !isLocked && nextIndex === sceneIndex;
          const shouldMount = isActive || isNext;

          if (!shouldMount || !scene.videoBasePath) return null;

          const webmSrc = `${scene.videoBasePath}-${themeSuffix}.webm`;
          const mp4Src = `${scene.videoBasePath}-${themeSuffix}.mp4`;

          return (
            <video
              key={`${scene.id}-${themeSuffix}`}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              muted
              loop={isLocked}
              playsInline
              preload="auto"
              tabIndex={-1}
              onEnded={() => {
                if (!isLocked && activeIndex === sceneIndex) {
                  onAdvance();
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
