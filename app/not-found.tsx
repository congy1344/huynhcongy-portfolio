"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { uiCopy } from "@/data/portfolio";

export default function NotFound() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];

  return (
    <main
      id="main"
      className="mx-auto flex min-h-[100dvh] max-w-2xl flex-col items-start justify-center px-6"
    >
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#94a3b8]">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#f1f5f9] sm:text-5xl">
        {copy.notFound.title}
      </h1>
      <p className="mt-3 text-base text-[#94a3b8]">{copy.notFound.body}</p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center justify-center rounded-full bg-[#f1f5f9] px-5 py-2.5 text-sm font-semibold text-[#0a0c10] transition-colors hover:bg-white"
      >
        {copy.actions.returnHome}
      </Link>
    </main>
  );
}
