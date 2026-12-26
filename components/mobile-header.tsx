"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { portfolio, uiCopy } from "@/data/portfolio";

/**
 * Single-line responsive header for mobile and tablet viewports (< lg).
 */
export function MobileHeader() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const mobileLinks = [
    { label: copy.nav.about, href: "/#about" },
    { label: copy.nav.experience, href: "/#experience" },
    { label: copy.nav.projects, href: "/#projects" },
    { label: copy.nav.skills, href: "/#skills" },
    { label: copy.nav.contact, href: "/#contact" },
  ];

  const openQuickMenu = () => {
    setOpen(false);
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/8 bg-[#0a0c10]/90 backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-2 px-4 sm:px-5">
        <Link
          href="/"
          className="truncate text-sm font-semibold tracking-tight text-[#f1f5f9] whitespace-nowrap"
        >
          {portfolio.person.name}
        </Link>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageToggle compact />

          <button
            type="button"
            onClick={openQuickMenu}
            aria-label={copy.actions.quickMenu}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-[#11151c] px-2.5 text-xs font-medium text-[#cbd5e1] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 hover:text-[#f1f5f9] active:scale-[0.97] sm:px-3 whitespace-nowrap"
          >
            <MagnifyingGlass size={14} />
            <span className="hidden sm:inline">{copy.actions.quickMenu}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? copy.actions.closeMenu : copy.actions.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#11151c] text-[#f1f5f9] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 active:scale-[0.97]"
          >
            {open ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-white/8 bg-[#0a0c10] px-5 py-4"
        >
          <div className="flex flex-col gap-1">
            {mobileLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#cbd5e1] transition-[background-color,color,transform] duration-150 hover:bg-[#161b24] hover:text-[#f1f5f9] active:scale-[0.99]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={portfolio.person.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#f1f5f9] px-4 py-2.5 text-sm font-semibold text-[#0a0c10] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.97]"
            >
              {copy.actions.downloadResume}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
