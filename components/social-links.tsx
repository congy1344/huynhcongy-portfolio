"use client";

import {
  EnvelopeSimple,
  FilePdf,
  GithubLogo,
  LinkedinLogo,
  MapPin,
  Phone,
} from "@phosphor-icons/react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { useLanguage } from "@/components/language-provider";
import { getPortfolioContent, uiCopy } from "@/data/portfolio";

/**
 * Bottom icon row in the sticky left rail.
 */
export function RailSocialLinks() {
  const { lang } = useLanguage();
  const localized = getPortfolioContent(lang);
  const copy = uiCopy[lang].actions;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={localized.person.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub (@congy1344)"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#11151c] text-[#94a3b8] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 hover:text-[#f1f5f9] active:scale-[0.96]"
        >
          <GithubLogo size={18} />
        </a>

        <a
          href={localized.person.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn (huynh-cong-y)"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#11151c] text-[#94a3b8] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 hover:text-[#f1f5f9] active:scale-[0.96]"
        >
          <LinkedinLogo size={18} />
        </a>

        <a
          href={`mailto:${localized.person.email}`}
          aria-label={copy.emailMe}
          title={localized.person.email}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#11151c] text-[#94a3b8] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 hover:text-[#f1f5f9] active:scale-[0.96]"
        >
          <EnvelopeSimple size={18} />
        </a>

        <CopyEmailButton email={localized.person.email} variant="icon" />

        <a
          href={localized.person.resume}
          target="_blank"
          rel="noreferrer"
          aria-label={copy.downloadResume}
          title={copy.downloadResume}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#11151c] text-[#94a3b8] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 hover:text-[#f1f5f9] active:scale-[0.96]"
        >
          <FilePdf size={18} />
        </a>
      </div>

      <p className="flex items-center gap-1.5 font-mono text-xs text-[#64748b]">
        <MapPin size={14} className="text-[#94a3b8]" />
        <span>{localized.person.location}</span>
      </p>
    </div>
  );
}

/**
 * Contact CTA cluster with zero duplicate button intents.
 */
export function ContactActionCluster() {
  const { lang } = useLanguage();
  const localized = getPortfolioContent(lang);
  const copy = uiCopy[lang].actions;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <a
          href={`mailto:${localized.person.email}`}
          className="editorial-card flex items-center gap-3 rounded-xl border border-white/8 bg-[#0a0c10] px-4 py-3 text-sm text-[#cbd5e1] hover:text-[#f1f5f9] active:scale-[0.99]"
        >
          <EnvelopeSimple size={18} className="shrink-0 text-[#94a3b8]" />
          <span className="truncate">{localized.person.email}</span>
        </a>

        <a
          href={`tel:${localized.person.phone.replaceAll(" ", "")}`}
          className="editorial-card flex items-center gap-3 rounded-xl border border-white/8 bg-[#0a0c10] px-4 py-3 text-sm text-[#cbd5e1] hover:text-[#f1f5f9] active:scale-[0.99]"
        >
          <Phone size={18} className="shrink-0 text-[#94a3b8]" />
          <span>{localized.person.phone}</span>
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${localized.person.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-[#f1f5f9] px-5 py-2.5 text-sm font-semibold text-[#0a0c10] transition-[background-color,border-color,color,transform] duration-150 hover:bg-white active:scale-[0.97] whitespace-nowrap"
        >
          <EnvelopeSimple size={16} weight="bold" />
          <span>{copy.emailMe}</span>
        </a>

        <CopyEmailButton email={localized.person.email} variant="pill" />

        <a
          href={localized.person.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#11151c] px-4 py-2.5 text-sm font-medium text-[#f1f5f9] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 active:scale-[0.97] whitespace-nowrap"
        >
          <GithubLogo size={16} />
          <span>{copy.github}</span>
        </a>

        <a
          href={localized.person.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#11151c] px-4 py-2.5 text-sm font-medium text-[#f1f5f9] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 active:scale-[0.97] whitespace-nowrap"
        >
          <LinkedinLogo size={16} />
          <span>{copy.linkedin}</span>
        </a>

        <a
          href={localized.person.resume}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#11151c] px-4 py-2.5 text-sm font-medium text-[#cbd5e1] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 hover:text-[#f1f5f9] active:scale-[0.97] whitespace-nowrap"
        >
          <FilePdf size={16} />
          <span>{copy.downloadResume}</span>
        </a>
      </div>
    </div>
  );
}
