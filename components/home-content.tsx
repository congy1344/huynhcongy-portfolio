"use client";

import { CommandPaletteTrigger } from "@/components/command-palette-trigger";
import { useLanguage } from "@/components/language-provider";
import { LanguageToggle } from "@/components/language-toggle";
import { MobileHeader } from "@/components/mobile-header";
import { ProjectShowcase } from "@/components/project-showcase";
import { RailNav } from "@/components/rail-nav";
import { RevealSection } from "@/components/reveal-section";
import { ContactActionCluster, RailSocialLinks } from "@/components/social-links";
import { getPortfolioContent, uiCopy } from "@/data/portfolio";

/**
 * Bilingual Obsidian Split-Pane homepage content.
 */
export function HomeContent() {
  const { lang } = useLanguage();
  const data = getPortfolioContent(lang);
  const copy = uiCopy[lang];

  return (
    <>
      <MobileHeader />

      <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="lg:flex lg:justify-between lg:gap-16">
          {/* LEFT STICKY IDENTITY & NAVIGATION RAIL */}
          <header className="pt-10 pb-8 lg:sticky lg:top-0 lg:flex lg:h-[100dvh] lg:w-[40%] lg:max-w-[440px] lg:flex-col lg:justify-between lg:py-16">
            <div className="space-y-7">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h1 className="text-4xl font-semibold tracking-tight text-[#f1f5f9] sm:text-5xl">
                    {data.person.name}
                  </h1>
                  <div className="hidden pt-1.5 lg:block">
                    <LanguageToggle />
                  </div>
                </div>
                <p className="text-base font-medium text-[#2dd4bf]">
                  {data.person.role}
                </p>
                <p className="max-w-md text-sm leading-relaxed text-[#94a3b8] sm:text-base">
                  {data.person.subtext}
                </p>
                <p className="font-mono text-xs text-[#64748b]">
                  {data.person.availability}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={data.person.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#f1f5f9] px-5 py-2.5 text-sm font-semibold text-[#0a0c10] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white active:scale-[0.97] whitespace-nowrap"
                >
                  {copy.actions.downloadResume}
                </a>
                <CommandPaletteTrigger />
              </div>

              <div className="pt-3">
                <RailNav />
              </div>
            </div>

            <div className="mt-8 border-t border-white/8 pt-6 lg:mt-0 lg:border-t-0 lg:pt-0">
              <RailSocialLinks />
            </div>
          </header>

          {/* RIGHT SCROLLABLE ENGINEERING COLUMN */}
          <main id="main" className="pb-20 lg:w-[58%] lg:py-16">
            {/* ABOUT & EDUCATION */}
            <section id="about" className="scroll-mt-20 space-y-8 pb-20 lg:pb-24">
              <RevealSection className="space-y-5">
                <h2 className="text-2xl font-semibold tracking-tight text-[#f1f5f9] sm:text-3xl">
                  {data.person.headline}
                </h2>
                <p className="max-w-[65ch] text-base leading-relaxed text-[#94a3b8]">
                  {data.person.profile}
                </p>
              </RevealSection>

              <RevealSection delay={0.05}>
                <div className="grid grid-cols-1 gap-6 border-t border-white/8 pt-6 sm:grid-cols-2">
                  <article className="space-y-1">
                    <p className="font-mono text-xs text-[#64748b]">
                      {copy.sections.education}
                    </p>
                    <h3 className="text-base font-semibold text-[#f1f5f9]">
                      {data.education.school}
                    </h3>
                    <p className="text-sm text-[#cbd5e1]">{data.education.program}</p>
                    <p className="font-mono text-xs text-[#94a3b8]">
                      {data.education.period}, {data.education.status}
                    </p>
                  </article>

                  <article className="space-y-1">
                    <p className="font-mono text-xs text-[#64748b]">
                      {copy.sections.certification}
                    </p>
                    <h3 className="text-base font-semibold text-[#f1f5f9]">
                      {data.certification.name}
                    </h3>
                    <p className="text-sm text-[#cbd5e1]">{data.certification.issuer}</p>
                    <p className="font-mono text-xs text-[#94a3b8]">
                      {data.certification.period}
                    </p>
                  </article>
                </div>
              </RevealSection>
            </section>

            {/* EXPERIENCE */}
            <section
              id="experience"
              className="scroll-mt-20 border-t border-white/8 py-20 lg:py-24"
            >
              <RevealSection className="space-y-8">
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#f1f5f9] sm:text-3xl">
                    {copy.sections.experienceTitle}
                  </h2>
                  <p className="text-sm text-[#94a3b8]">
                    {copy.sections.experienceSubtitle}
                  </p>
                </div>

                <div className="space-y-6">
                  {data.experience.map((job) => (
                    <article
                      key={`${job.company}-${job.period}`}
                      className="editorial-card rounded-xl border border-white/8 bg-[#11151c] p-6"
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                        <div>
                          <h3 className="text-lg font-semibold text-[#f1f5f9]">
                            {job.role}
                          </h3>
                          <p className="text-sm font-medium text-[#cbd5e1]">
                            {job.company}, {job.product}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-[#94a3b8] whitespace-nowrap">
                          {job.period}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">
                        {job.summary}
                      </p>

                      <ul className="mt-4 space-y-2.5 border-t border-white/8 pt-4 text-sm leading-relaxed text-[#cbd5e1]">
                        {job.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#475569]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 font-mono text-xs leading-relaxed text-[#94a3b8]">
                        {job.technologies.join(", ")}
                      </p>
                    </article>
                  ))}
                </div>
              </RevealSection>
            </section>

            {/* PROJECTS */}
            <section
              id="projects"
              className="scroll-mt-20 border-t border-white/8 py-20 lg:py-24"
            >
              <RevealSection className="space-y-8">
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#f1f5f9] sm:text-3xl">
                    {copy.sections.projectsTitle}
                  </h2>
                  <p className="max-w-xl text-sm text-[#94a3b8]">
                    {copy.sections.projectsSubtitle}
                  </p>
                </div>

                <ProjectShowcase />
              </RevealSection>
            </section>

            {/* SKILLS */}
            <section
              id="skills"
              className="scroll-mt-20 border-t border-white/8 py-20 lg:py-24"
            >
              <RevealSection className="space-y-8">
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#f1f5f9] sm:text-3xl">
                    {copy.sections.skillsTitle}
                  </h2>
                  <p className="text-sm text-[#94a3b8]">
                    {copy.sections.skillsSubtitle}
                  </p>
                </div>

                <div className="divide-y divide-white/8 border-y border-white/8">
                  {data.skills.map((group) => (
                    <div
                      key={group.area}
                      className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[180px_1fr] sm:gap-6"
                    >
                      <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[#94a3b8]">
                        {group.area}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#e2e8f0]">
                        {group.items.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </RevealSection>
            </section>

            {/* CONTACT */}
            <section
              id="contact"
              className="scroll-mt-20 border-t border-white/8 pt-20 lg:pt-24"
            >
              <RevealSection>
                <div className="space-y-6 rounded-xl border border-white/10 bg-[#11151c] p-6 sm:p-8">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-semibold tracking-tight text-[#f1f5f9] sm:text-3xl">
                      {copy.sections.contactTitle}
                    </h2>
                    <p className="max-w-lg text-sm leading-relaxed text-[#94a3b8]">
                      {copy.sections.contactBody}
                    </p>
                  </div>

                  <ContactActionCluster />
                </div>
              </RevealSection>
            </section>

            {/* EDITORIAL COLOPHON FOOTER */}
            <footer className="mt-16 border-t border-white/8 pt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3 font-mono text-xs text-[#64748b]">
                <p>
                  {data.person.name}, {data.person.location}
                </p>
                <p>{data.person.availability}</p>
              </div>
              <p
                aria-hidden="true"
                className="mt-6 select-none overflow-hidden text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-white/[0.055]"
              >
                {data.person.name.toUpperCase()}
              </p>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
