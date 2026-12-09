"use client";

import { MagnifyingGlass } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { uiCopy } from "@/data/portfolio";

/**
 * Trigger button that dispatches the global event to open the Quick Menu dialog.
 */
export function CommandPaletteTrigger({
  className = "",
}: {
  className?: string;
}) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
      className={`inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#11151c] px-4 py-2.5 text-sm font-medium text-[#cbd5e1] transition-colors duration-200 hover:border-white/25 hover:text-[#f1f5f9] active:scale-[0.98] whitespace-nowrap ${className}`}
    >
      <MagnifyingGlass size={15} />
      <span>{copy.actions.quickMenu}</span>
    </button>
  );
}
