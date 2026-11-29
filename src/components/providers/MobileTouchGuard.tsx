"use client";

import { useEffect } from "react";

const MOBILE_TOUCH_QUERY = "(hover: none), (pointer: coarse)";

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      'input, textarea, select, [contenteditable="true"], [contenteditable=""]'
    )
  );
}

/**
 * Prevents the default OS press-and-hold flyout / context menu on Android and iOS
 * touch devices while keeping standard desktop mouse right-click and text selection intact.
 */
export default function MobileTouchGuard() {
  useEffect(() => {
    let lastTouchTimestamp = 0;

    const markTouch = () => {
      lastTouchTimestamp = Date.now();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        lastTouchTimestamp = Date.now();
      }
    };

    const isTouchContext = (event: Event): boolean => {
      if (
        "pointerType" in event &&
        typeof (event as PointerEvent).pointerType === "string"
      ) {
        const pt = (event as PointerEvent).pointerType;
        if (pt === "touch") return true;
        if (pt === "mouse") return false;
      }

      const recentTouch = Date.now() - lastTouchTimestamp < 1500;
      const coarseOrNoHover = window.matchMedia(MOBILE_TOUCH_QUERY).matches;
      const hasTouchPoints = navigator.maxTouchPoints > 0;

      return recentTouch || (coarseOrNoHover && hasTouchPoints);
    };

    const handleContextMenu = (event: MouseEvent) => {
      if (isEditableTarget(event.target)) return;
      if (isTouchContext(event)) {
        event.preventDefault();
      }
    };

    const handleSelectStart = (event: Event) => {
      if (isEditableTarget(event.target)) return;
      if (isTouchContext(event)) {
        event.preventDefault();
      }
    };

    const handleDragStart = (event: DragEvent) => {
      if (isTouchContext(event)) {
        event.preventDefault();
      }
    };

    window.addEventListener("touchstart", markTouch, {
      passive: true,
      capture: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
      capture: true,
    });
    document.addEventListener("contextmenu", handleContextMenu, {
      capture: true,
    });
    document.addEventListener("selectstart", handleSelectStart, {
      capture: true,
    });
    document.addEventListener("dragstart", handleDragStart, {
      capture: true,
    });

    return () => {
      window.removeEventListener("touchstart", markTouch, true);
      window.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("contextmenu", handleContextMenu, true);
      document.removeEventListener("selectstart", handleSelectStart, true);
      document.removeEventListener("dragstart", handleDragStart, true);
    };
  }, []);

  return null;
}
