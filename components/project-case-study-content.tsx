"use client";

import { Info } from "@phosphor-icons/react";
import { CaseStudyHeader } from "@/components/case-study-header";
import { CaseStudyLinkButtons, NextProjectsGrid } from "@/components/case-study-links";
import { useLanguage } from "@/components/language-provider";
import { ProjectGallery } from "@/components/project-gallery";
import { RevealSection } from "@/components/reveal-section";
import { ScrollToTop } from "@/components/scroll-to-top";
import {
  getPortfolioContent,
  getProjectByLang,
  getProjectsContent,
  uiCopy,
} from "@/data/portfolio";

/**
 * Bilingual Case Study view for GreyTest, TechNest, and JobRadar VN.
 */
export function ProjectCaseStudyContent({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].caseStudy;
  const localizedPortfolio = getPortfolioContent(lang);
  const localizedProjects = getProjectsContent(lang);
  const project = getProjectByLang(slug, lang) ?? localizedProjects[0];
  const otherProjects = localizedProjects.filter((item) => item.slug !== project.slug);

  return (
    <>
      <ScrollToTop />
      <CaseStudyHeader title={project.title} />

      <main id="main" className="relative z-20 mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        {/* HERO HEADER */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-baseline gap-4 font-mono text-xs">
            <span className="text-[#2dd4bf]">{project.type}</span>
            <span className="text-[#64748b]">{project.meta}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight text-[#f1f5f9] sm:text-6xl">
              {project.title}
            </h1>
            <p className="text-lg font-medium text-[#cbd5e1] sm:text-xl">
              {project.subtitle}
            </p>
            <p className="max-w-3xl text-base leading-relaxed text-[#94a3b8] sm:text-lg">
              {project.summary}
            </p>
          </div>

          <CaseStudyLinkButtons links={project.links} />

          {project.liveNote && (
            <p className="flex max-w-3xl items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-sm leading-relaxed text-amber-200/90">
              <Info size={16} className="mt-0.5 shrink-0 text-amber-300" aria-hidden="true" />
              <span>{project.liveNote}</span>
            </p>
          )}

          {/* QUICK FACTS 4-CELL STRIP */}
          <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/8 bg-[#11151c] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748b]">
                {copy.role}
              </p>
              <p className="mt-1 text-sm font-medium text-[#f1f5f9]">
                {project.quickFacts.role}
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#11151c] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748b]">
                {copy.timeline}
              </p>
              <p className="mt-1 text-sm font-medium text-[#f1f5f9]">
                {project.quickFacts.timeline}
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#11151c] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748b]">
                {copy.team}
              </p>
              <p className="mt-1 text-sm font-medium text-[#f1f5f9]">
                {project.quickFacts.team}
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#11151c] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748b]">
                {copy.keyEvidence}
              </p>
              <p className="mt-1 text-sm font-medium text-[#cbd5e1]">
                {project.quickFacts.impact}
              </p>
            </div>
          </div>
        </header>

        {/* INTERACTIVE MULTI-SCREEN GALLERY */}
        <RevealSection className="mt-12">
          <ProjectGallery items={project.gallery} />
        </RevealSection>

        {/* TWO-COLUMN CASE STUDY BODY */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-white/8 pt-14 lg:grid-cols-[260px_1fr] lg:gap-16">
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-white/8 bg-[#11151c] p-5">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#94a3b8]">
                {copy.technologyStack}
              </h2>
              <p className="mt-3 font-mono text-xs leading-relaxed text-[#cbd5e1]">
                {project.technologies.join(", ")}
              </p>
            </div>

            <nav aria-label={copy.onThisPage} className="hidden lg:block">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#64748b]">
                {copy.onThisPage}
              </p>
              <ul className="space-y-2 text-sm">
                {project.sections.map((section, index) => {
                  const anchor = `section-${index + 1}`;
                  return (
                    <li key={anchor}>
                      <a
                        href={`#${anchor}`}
                        className="flex items-center gap-2.5 text-[#94a3b8] transition-colors hover:text-[#2dd4bf]"
                      >
                        <span className="font-mono text-xs text-[#64748b]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          <div className="space-y-12">
            {project.sections.map((section, index) => {
              const anchor = `section-${index + 1}`;
              return (
                <RevealSection key={anchor}>
                  <section
                    id={anchor}
                    className="scroll-mt-24 grid grid-cols-1 gap-3 border-b border-white/8 pb-12 last:border-b-0 sm:grid-cols-[48px_1fr] sm:gap-6"
                  >
                    <p className="font-mono text-sm font-medium text-[#64748b]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div className="space-y-4">
                      <h2 className="text-2xl font-semibold tracking-tight text-[#f1f5f9]">
                        {section.title}
                      </h2>
                      {section.body.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="max-w-[65ch] text-base leading-relaxed text-[#94a3b8]"
                        >
                          {paragraph}
                        </p>
                      ))}
                      {section.bullets && (
                        <ul className="space-y-2.5 pt-2 text-sm leading-relaxed text-[#cbd5e1]">
                          {section.bullets.map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#475569]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                </RevealSection>
              );
            })}
          </div>
        </div>

        {/* NEXT PROJECT */}
        {otherProjects.length > 0 && (
          <section
            aria-label={copy.nextCaseStudy}
            className="mt-16 border-t border-white/8 pt-14"
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-[#f1f5f9]">{copy.nextCaseStudy}</h2>
              <span className="font-mono text-xs text-[#64748b]">
                {localizedPortfolio.person.name}
              </span>
            </div>
            <NextProjectsGrid items={otherProjects} />
          </section>
        )}
      </main>
    </>
  );
}
