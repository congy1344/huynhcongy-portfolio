"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ProjectMedia } from "@/data/portfolio";

/**
 * Interactive multi-screen viewer for project case studies with keyboard navigation
 * and thumbnail switching.
 */
export function ProjectGallery({ items }: { items: ProjectMedia[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  if (items.length === 0) return null;

  const active = items[activeIndex] ?? items[0];
  const isPortrait = active.height > active.width;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (items.length <= 1) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % items.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    }
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Project screenshot gallery"
      className="space-y-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]/70 focus-visible:rounded-xl"
    >
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#11151c] p-2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.src}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.992 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.996 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.2,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            {isPortrait ? (
              <div className="flex justify-center rounded-lg border border-white/8 bg-[#0a0c10] px-4 py-4">
                <div
                  className="relative w-full max-w-[300px] overflow-hidden rounded-xl border border-white/10 bg-[#0a0c10] shadow-2xl"
                  style={{ aspectRatio: `${active.width} / ${active.height}` }}
                >
                  <Image
                    src={active.src}
                    alt={active.alt}
                    fill
                    priority
                    sizes="300px"
                    className="object-contain"
                  />
                </div>
              </div>
            ) : (
              <div
                className="relative w-full overflow-hidden rounded-lg border border-white/8 bg-[#0a0c10]"
                style={{ aspectRatio: `${active.width} / ${active.height}` }}
              >
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  priority
                  sizes="(max-width: 1152px) 100vw, 1120px"
                  className="object-cover object-top"
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-col justify-between gap-2 px-2 pt-3 pb-1 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-[#cbd5e1]">{active.caption}</p>
          <span className="shrink-0 font-mono text-xs tabular-nums text-[#64748b]">
            {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {items.length > 1 && (
        <div
          role="tablist"
          aria-label="Select project screen"
          className={`grid gap-3 ${
            items.length === 2
              ? "grid-cols-2"
              : items.length === 3
                ? "grid-cols-1 sm:grid-cols-3"
                : items.length === 5
                  ? "grid-cols-2 sm:grid-cols-5"
                  : "grid-cols-2 sm:grid-cols-4"
          }`}
        >
          {items.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const thumbPortrait = item.height > item.width;
            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`group rounded-xl border p-2 text-left transition-[border-color,background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] ${
                  isSelected
                    ? "border-[#2dd4bf]/60 bg-[#161b24]"
                    : "border-white/8 bg-[#11151c] hover:border-white/25"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-white/8 bg-[#0a0c10]">
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="(max-width: 640px) 45vw, 240px"
                    className={thumbPortrait ? "object-contain" : "object-cover object-top"}
                  />
                </div>
                <p
                  className={`mt-2 truncate font-mono text-xs ${
                    isSelected ? "text-[#f1f5f9]" : "text-[#94a3b8] group-hover:text-[#cbd5e1]"
                  }`}
                >
                  {item.label}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
