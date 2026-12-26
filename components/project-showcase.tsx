"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { getProjectsContent, uiCopy } from "@/data/portfolio";

/**
 * Clean localized project list displaying GreyTest, TechNest, and JobRadar VN.
 */
export function ProjectShowcase() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang];
  const localizedProjects = getProjectsContent(lang);

  return (
    <div className="space-y-6">
      {localizedProjects.map((project, index) => {
        const githubLink = project.links.find(({ href }) =>
          href.includes("github.com")
        );

        return (
          <article
            key={project.slug}
            className="editorial-card rounded-xl border border-white/8 bg-[#11151c] p-4 sm:p-5"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-[240px_1fr] md:items-start">
              <Link
                href={`/projects/${project.slug}`}
                scroll={true}
                aria-label={`${copy.actions.readCaseStudy}: ${project.title}`}
                className="block overflow-hidden rounded-lg border border-white/10 bg-[#0a0c10]"
              >
                <div
                  className="relative w-full overflow-hidden"
                  style={{ aspectRatio: `${project.imageWidth} / ${project.imageHeight}` }}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 240px"
                    priority={index === 0}
                    className="editorial-media-zoom object-cover object-top"
                  />
                </div>
              </Link>

              <div className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="inline-flex items-baseline gap-2.5 font-mono text-xs text-[#64748b]">
                    <span className="tabular-nums text-[#2dd4bf]/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{project.type}</span>
                  </span>
                  <span className="font-mono text-xs text-[#94a3b8]">{project.meta}</span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#f1f5f9]">
                    <Link
                      href={`/projects/${project.slug}`}
                      scroll={true}
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2dd4bf]"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight
                        size={16}
                        className="editorial-arrow-glide text-[#64748b]"
                      />
                    </Link>
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#cbd5e1]">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#94a3b8]">{project.summary}</p>

                <p className="border-l-2 border-white/15 pl-3 text-xs leading-relaxed text-[#cbd5e1]">
                  <span className="font-semibold text-[#f1f5f9]">
                    {copy.sections.keyDecisionLabel}
                  </span>
                  {project.decision}
                </p>

                <p className="font-mono text-xs leading-relaxed text-[#94a3b8]">
                  {project.technologies.join(", ")}
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-medium">
                  <Link
                    href={`/projects/${project.slug}`}
                    scroll={true}
                    className="inline-flex items-center gap-1.5 text-[#f1f5f9] transition-[color,transform] duration-150 hover:text-[#2dd4bf] active:scale-[0.98]"
                  >
                    <span>{copy.actions.readCaseStudy}</span>
                    <ArrowRight size={15} />
                  </Link>

                  {project.links[0] && (
                    <a
                      href={project.links[0].href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#2dd4bf] transition-[color,transform] duration-150 hover:underline active:scale-[0.98]"
                    >
                      <span>{project.links[0].label}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}

                  {githubLink && (
                    <a
                      href={githubLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#94a3b8] transition-[color,transform] duration-150 hover:text-[#f1f5f9] active:scale-[0.98]"
                    >
                      <span>{copy.actions.repository}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>

                {project.liveNote && (
                  <p className="flex items-start gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs leading-relaxed text-amber-200/90">
                    <Info size={14} className="mt-0.5 shrink-0 text-amber-300" aria-hidden="true" />
                    <span>{project.liveNote}</span>
                  </p>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
