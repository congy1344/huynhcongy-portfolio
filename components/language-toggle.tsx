"use client";

import { useLanguage } from "@/components/language-provider";

/**
 * Clean monochrome segmented toggle for switching between English (EN) and Vietnamese (VI).
 */
export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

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
            className={`rounded-full font-mono font-medium uppercase transition-colors ${
              compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1 text-xs"
            } ${
              active
                ? "bg-[#f1f5f9] text-[#0a0c10]"
                : "text-[#94a3b8] hover:text-[#f1f5f9]"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
