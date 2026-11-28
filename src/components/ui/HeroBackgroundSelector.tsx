"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Compass,
  Layers,
  Sparkles,
  Waves,
} from "lucide-react";
import {
  HERO_BACKGROUNDS,
  type HeroBackgroundId,
} from "@/lib/heroBackgrounds";

interface HeroBackgroundSelectorProps {
  value: HeroBackgroundId;
  onChange: (id: HeroBackgroundId) => void;
}

function BackgroundIcon({
  id,
  className = "h-3.5 w-3.5",
}: {
  id: HeroBackgroundId;
  className?: string;
}) {
  switch (id) {
    case "particle":
      return <Sparkles className={className} strokeWidth={1.8} aria-hidden="true" />;
    case "kinetic":
      return <Waves className={className} strokeWidth={1.8} aria-hidden="true" />;
    case "parametric":
      return <Layers className={className} strokeWidth={1.8} aria-hidden="true" />;
    case "architectural":
      return <Compass className={className} strokeWidth={1.8} aria-hidden="true" />;
  }
}

/**
 * WAI-ARIA Listbox selector for switching the hero section's animated background.
 * Uses the APG aria-activedescendant pattern for full keyboard navigation (Arrow keys,
 * Home/End, Enter/Space, Escape, type-ahead) while matching header pill ergonomics.
 */
export default function HeroBackgroundSelector({
  value,
  onChange,
}: HeroBackgroundSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const selectedIndex = Math.max(
    0,
    HERO_BACKGROUNDS.findIndex((item) => item.id === value)
  );
  const selectedOption = HERO_BACKGROUNDS[selectedIndex];

  const openMenu = (initialIndex = selectedIndex) => {
    setHighlightedIndex(initialIndex);
    setIsOpen(true);
  };

  const closeMenu = (restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  const selectOption = (index: number) => {
    const option = HERO_BACKGROUNDS[index];
    if (!option) return;
    onChange(option.id);
    closeMenu(true);
  };

  // Close when clicking or tapping outside the selector
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const count = HERO_BACKGROUNDS.length;

    switch (e.key) {
      case "Enter":
      case " ":
        e.preventDefault();
        if (!isOpen) {
          openMenu(selectedIndex);
        } else {
          selectOption(highlightedIndex);
        }
        break;
      case "ArrowDown":
        e.preventDefault();
        if (!isOpen) {
          openMenu((selectedIndex + 1) % count);
        } else {
          setHighlightedIndex((prev) => (prev + 1) % count);
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!isOpen) {
          openMenu((selectedIndex - 1 + count) % count);
        } else {
          setHighlightedIndex((prev) => (prev - 1 + count) % count);
        }
        break;
      case "Home":
        if (isOpen) {
          e.preventDefault();
          setHighlightedIndex(0);
        }
        break;
      case "End":
        if (isOpen) {
          e.preventDefault();
          setHighlightedIndex(count - 1);
        }
        break;
      case "Escape":
        if (isOpen) {
          e.preventDefault();
          closeMenu(true);
        }
        break;
      case "Tab":
        if (isOpen) {
          setIsOpen(false);
        }
        break;
      default: {
        // Single-character type-ahead support (e.g. P, K, A)
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const char = e.key.toLowerCase();
          const startFrom = isOpen ? (highlightedIndex + 1) % count : 0;
          for (let offset = 0; offset < count; offset++) {
            const idx = (startFrom + offset) % count;
            if (HERO_BACKGROUNDS[idx].label.toLowerCase().startsWith(char)) {
              e.preventDefault();
              if (!isOpen) {
                openMenu(idx);
              } else {
                setHighlightedIndex(idx);
              }
              break;
            }
          }
        }
        break;
      }
    }
  };

  return (
    <div ref={containerRef} className="relative inline-flex shrink-0">
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={
          isOpen ? `${listboxId}-${highlightedIndex}` : undefined
        }
        aria-label={`Hero background: ${selectedOption.label}. Choose animated background`}
        title={`Background: ${selectedOption.label}`}
        onClick={() => (isOpen ? closeMenu(false) : openMenu(selectedIndex))}
        onKeyDown={handleTriggerKeyDown}
        className={`group inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12.5px] font-medium whitespace-nowrap transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2CA884] dark:focus-visible:outline-[#54D6AE] sm:gap-2 sm:px-3.5 sm:text-[13px] ${
          isOpen
            ? "border-[#10161C] bg-[#0F171E] text-white dark:border-[#54D6AE]/60 dark:bg-[#232D3F] dark:text-white"
            : "border-[#D8D4CB] bg-white text-[#10161C] hover:border-[#10161C] hover:bg-[#0F171E] hover:text-white dark:border-white/15 dark:bg-[#19202D] dark:text-[#F4F6F9] dark:hover:border-[#54D6AE]/60 dark:hover:bg-[#232D3F] dark:hover:text-white"
        }`}
      >
        <BackgroundIcon
          id={selectedOption.id}
          className={`h-3.5 w-3.5 transition-colors duration-200 ${
            isOpen
              ? "text-[#54D6AE]"
              : "text-[#1D7A5E] group-hover:text-[#54D6AE] dark:text-[#54D6AE]"
          }`}
        />
        <span className="hidden min-[520px]:inline">{selectedOption.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            isOpen
              ? "rotate-180 text-white/80"
              : "text-[#6B7280] group-hover:text-white/80 dark:text-[#9CA6B5]"
          }`}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-label="Hero animated background"
            tabIndex={-1}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-full z-50 mt-2 min-w-[188px] origin-top-right rounded-2xl border border-[#D8D4CB]/90 bg-white/95 p-1.5 shadow-[0_16px_38px_-12px_rgba(16,22,28,0.18)] backdrop-blur-md dark:border-white/12 dark:bg-[#161C27]/95 dark:shadow-[0_20px_44px_-12px_rgba(0,0,0,0.6)]"
          >
            {HERO_BACKGROUNDS.map((option, index) => {
              const isSelected = option.id === value;
              const isHighlighted = index === highlightedIndex;

              return (
                <div
                  key={option.id}
                  id={`${listboxId}-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => selectOption(index)}
                  className={`flex min-h-[42px] cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-[13px] transition-colors duration-150 select-none ${
                    isHighlighted
                      ? "bg-[#10161C]/[0.06] text-[#10161C] dark:bg-white/[0.08] dark:text-white"
                      : "text-[#374151] dark:text-[#CBD5E1]"
                  } ${isSelected ? "font-semibold" : "font-medium"}`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <BackgroundIcon
                      id={option.id}
                      className={`h-3.5 w-3.5 ${
                        isSelected
                          ? "text-[#1D7A5E] dark:text-[#54D6AE]"
                          : "text-[#6B7280] dark:text-[#9CA6B5]"
                      }`}
                    />
                    <span>{option.label}</span>
                  </span>

                  <Check
                    className={`h-3.5 w-3.5 shrink-0 text-[#1D7A5E] transition-opacity duration-150 dark:text-[#54D6AE] ${
                      isSelected ? "opacity-100" : "opacity-0"
                    }`}
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
