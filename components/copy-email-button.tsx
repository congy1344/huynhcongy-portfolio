"use client";

import { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { uiCopy } from "@/data/portfolio";

/**
 * Tactile copy-email button with localized feedback.
 */
export function CopyEmailButton({
  email,
  variant = "pill",
}: {
  email: string;
  variant?: "pill" | "icon";
}) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].actions;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? copy.copiedEmail : `${copy.copyEmail} ${email}`}
        title={copied ? copy.copiedEmail : `${copy.copyEmail}: ${email}`}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#11151c] text-[#94a3b8] transition-colors duration-200 hover:border-white/25 hover:text-[#f1f5f9] active:scale-[0.96]"
      >
        {copied ? <Check size={17} weight="bold" className="text-[#2dd4bf]" /> : <Copy size={17} />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#11151c] px-4 py-2.5 text-sm font-medium text-[#f1f5f9] transition-colors duration-200 hover:border-white/25 active:scale-[0.98] whitespace-nowrap"
    >
      {copied ? (
        <>
          <Check size={16} weight="bold" className="text-[#2dd4bf]" />
          <span>{copy.copiedEmail}</span>
        </>
      ) : (
        <>
          <Copy size={16} />
          <span>{copy.copyEmail}</span>
        </>
      )}
    </button>
  );
}
