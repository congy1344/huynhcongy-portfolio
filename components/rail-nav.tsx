"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { uiCopy } from "@/data/portfolio";

const SECTION_IDS = ["about", "experience", "projects", "skills", "contact"] as const;

/**
 * Sticky left-rail section spy navigation with localized labels.
 */
export function RailNav() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].nav;
  const [activeId, setActiveId] = useState<string>("about");

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Section navigation" className="hidden lg:block">
      <ul className="space-y-1.5">
        {SECTION_IDS.map((id, index) => {
          const isActive = activeId === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setActiveId(id)}
                className={`editorial-rail-link group flex items-center gap-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                  isActive ? "text-[#f1f5f9]" : "text-[#64748b] hover:text-[#cbd5e1]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`editorial-rail-bar h-px transition-[width,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isActive ? "w-14 bg-[#2dd4bf]" : "w-7 bg-[#334155]"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`font-mono text-[10px] font-normal tabular-nums transition-colors duration-200 ${
                    isActive ? "text-[#2dd4bf]" : "text-[#475569]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{copy[id]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
