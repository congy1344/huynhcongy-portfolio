"use client";

import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "@/components/language-provider";

/**
 * Clean monochrome segmented toggle with sliding indicator for switching between EN and VI.
 */
export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const indicatorId = compact ? "lang-pill-compact" : "lang-pill-full";

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full border border-white/12 bg-[#11151c] p-0.5"
    >
      {(["en", "vi"] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`relative rounded-full font-mono font-medium uppercase transition-[color,transform] duration-150 active:scale-[0.96] ${
              compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1 text-xs"
            } ${
              active
                ? "text-[#0a0c10]"
                : "text-[#94a3b8] hover:text-[#f1f5f9]"
            }`}
          >
            {active && (
              <motion.span
                layoutId={indicatorId}
                aria-hidden="true"
                transition={
                  prefersReducedMotion
                    ? { duration: 0.01 }
                    : { duration: 0.22, ease: [0.23, 1, 0.32, 1] }
                }
                className="absolute inset-0 rounded-full bg-[#f1f5f9]"
              />
            )}
            <span className="relative z-10">{code}</span>
          </button>
        );
      })}
    </div>
  );
}
