"use client";

import Link from "next/link";
import { ArrowLeft, FilePdf, MagnifyingGlass } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { portfolio, uiCopy } from "@/data/portfolio";

/**
 * Minimal sticky navigation bar used on project case study detail pages.
 */
export function CaseStudyHeader({ title }: { title: string }) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];

  return (
    <header className="sticky top-0 z-30 border-b border-white/8 bg-[#0a0c10]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#11151c] px-3.5 py-1.5 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-white/25 hover:text-[#f1f5f9] whitespace-nowrap"
          >
            <ArrowLeft size={14} />
            <span>{copy.actions.backToPortfolio}</span>
          </Link>
          <span className="hidden truncate font-mono text-xs text-[#64748b] sm:inline">
            {title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle compact />

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            aria-label={copy.actions.quickMenu}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-[#11151c] px-3 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-white/25 hover:text-[#f1f5f9] whitespace-nowrap"
          >
            <MagnifyingGlass size={14} />
            <span className="hidden md:inline">{copy.actions.quickMenu}</span>
          </button>

          <a
            href={portfolio.person.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#f1f5f9] px-3.5 text-xs font-semibold text-[#0a0c10] transition-colors hover:bg-white whitespace-nowrap"
          >
            <FilePdf size={14} weight="bold" />
            <span className="hidden sm:inline">{copy.actions.downloadResume}</span>
            <span className="sm:hidden">CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
