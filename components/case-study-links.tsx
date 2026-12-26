"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import type { Project } from "@/data/portfolio";

export function CaseStudyLinkButtons({
  links,
}: {
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {links.map((link, index) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className={
            index === 0
              ? "inline-flex items-center gap-2 rounded-full bg-[#f1f5f9] px-5 py-2.5 text-sm font-semibold text-[#0a0c10] transition-[background-color,border-color,color,transform] duration-150 hover:bg-white active:scale-[0.97] whitespace-nowrap"
              : "inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#11151c] px-4 py-2.5 text-sm font-medium text-[#f1f5f9] transition-[background-color,border-color,color,transform] duration-150 hover:border-white/25 active:scale-[0.97] whitespace-nowrap"
          }
        >
          <span>{link.label}</span>
          <ArrowUpRight size={15} weight="bold" />
        </a>
      ))}
    </div>
  );
}

export function NextProjectsGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.slug}
          href={`/projects/${item.slug}`}
          scroll={true}
          className="editorial-card group rounded-xl border border-white/8 bg-[#11151c] p-5 active:scale-[0.985]"
        >
          <p className="font-mono text-xs text-[#94a3b8]">{item.meta}</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-[#f1f5f9] transition-colors duration-150 group-hover:text-[#2dd4bf]">
              {item.title}
            </h3>
            <ArrowRight
              size={16}
              className="shrink-0 text-[#64748b] transition-[transform,color] duration-150 group-hover:translate-x-1 group-hover:text-[#2dd4bf]"
            />
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#94a3b8]">{item.subtitle}</p>
        </Link>
      ))}
    </div>
  );
}
