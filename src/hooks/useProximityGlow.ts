"use client";

import { useEffect } from "react";

export function useProximityGlow(proximity = 64, trigger?: unknown) {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reducedMotion) return;

    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-glow]"));
    if (cards.length === 0) return;

    const angles = new WeakMap<HTMLElement, number>();
    let mx = -9999;
    let my = -9999;
    let rafId = 0;
    let idle = 0;

    const tick = () => {
      let moving = false;

      for (const el of cards) {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;

        const inside =
          mx >= r.left - proximity &&
          mx <= r.right + proximity &&
          my >= r.top - proximity &&
          my <= r.bottom + proximity;

        const dead = Math.hypot(mx - cx, my - cy) < 0.5 * Math.min(r.width, r.height) * 0.01;
        el.style.setProperty("--active", inside && !dead ? "1" : "0");

        if (inside && !dead) {
          const target = (180 * Math.atan2(my - cy, mx - cx)) / Math.PI + 90;
          const cur = angles.get(el) ?? target;
          const diff = ((target - cur + 540) % 360) - 180;
          const next = cur + diff * 0.14;
          angles.set(el, next);
          el.style.setProperty("--start", next.toFixed(2));
          if (Math.abs(diff) > 0.3) moving = true;
        }
      }

      if (moving || ++idle < 4) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      idle = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      schedule();
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [proximity, trigger]);
}
