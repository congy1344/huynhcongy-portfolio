"use client";

import { useLanguage } from "@/components/language-provider";
import { uiCopy } from "@/data/portfolio";

/**
 * Localized keyboard skip-to-content link aligned with the active EN/VI language.
 */
export function SkipLink() {
  const { lang } = useLanguage();

  return (
    <a className="skip-link" href="#main">
      {uiCopy[lang].skipToContent}
    </a>
  );
}
