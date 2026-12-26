"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Code,
  Copy,
  EnvelopeSimple,
  FilePdf,
  FolderOpen,
  GithubLogo,
  LinkedinLogo,
  MagnifyingGlass,
  User,
  X,
} from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLanguage } from "@/components/language-provider";
import { getPortfolioContent, getProjectsContent, uiCopy } from "@/data/portfolio";

type CommandAction = {
  id: string;
  group: "Navigate" | "Projects" | "Connect & Assets";
  label: string;
  hint: string;
  keywords: string;
  icon: "user" | "briefcase" | "code" | "folder" | "pdf" | "github" | "linkedin" | "copy" | "mail";
  perform: () => void;
};

/**
 * Global Quick Menu dialog for fast navigation across sections, projects, and actions.
 */
export function CommandPalette({ initialOpen = false }: { initialOpen?: boolean }) {
  const router = useRouter();
  const { lang } = useLanguage();
  const copy = uiCopy[lang];
  const localizedPortfolio = getPortfolioContent(lang);
  const localizedProjects = getProjectsContent(lang);
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(initialOpen);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const closeAndNavigate = (href: string) => {
      setOpen(false);
      router.push(href);
    };

    const sectionActions: CommandAction[] = [
      {
        id: "nav-about",
        group: "Navigate",
        label: `${copy.nav.about} & ${copy.sections.education}`,
        hint: copy.quickMenu.sectionHint,
        keywords: "about profile education iuh certification gioi thieu hoc van",
        icon: "user",
        perform: () => closeAndNavigate("/#about"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: `${copy.nav.experience} (F5 Software Engineering Intern)`,
        hint: copy.quickMenu.sectionHint,
        keywords: "experience internship f5 idi nestjs booking ikm kinh nghiem thuc tap",
        icon: "briefcase",
        perform: () => closeAndNavigate("/#experience"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: copy.sections.projectsTitle,
        hint: copy.quickMenu.sectionHint,
        keywords: "projects portfolio work greytest technest jobradar du an",
        icon: "folder",
        perform: () => closeAndNavigate("/#projects"),
      },
      {
        id: "nav-skills",
        group: "Navigate",
        label: copy.sections.skillsTitle,
        hint: copy.quickMenu.sectionHint,
        keywords: "skills stack java spring react nextjs postgres ky nang cong nghe",
        icon: "code",
        perform: () => closeAndNavigate("/#skills"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: copy.nav.contact,
        hint: copy.quickMenu.sectionHint,
        keywords: "contact email phone hire lien he",
        icon: "mail",
        perform: () => closeAndNavigate("/#contact"),
      },
    ];

    const projectActions: CommandAction[] = localizedProjects.map((project) => ({
      id: `proj-${project.slug}`,
      group: "Projects",
      label: `${project.title}: ${project.subtitle}`,
      hint: copy.quickMenu.caseStudyHint,
      keywords: `${project.title} ${project.subtitle} ${project.technologies.join(" ")}`,
      icon: "folder",
      perform: () => closeAndNavigate(`/projects/${project.slug}`),
    }));

    const utilityActions: CommandAction[] = [
      {
        id: "asset-resume",
        group: "Connect & Assets",
        label: copy.quickMenu.resumeLabel,
        hint: copy.quickMenu.resumeHint,
        keywords: "resume cv pdf download tai cv",
        icon: "pdf",
        perform: () => {
          setOpen(false);
          window.open(localizedPortfolio.person.resume, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "copy-email",
        group: "Connect & Assets",
        label: `${copy.quickMenu.copyEmailLabel} (${localizedPortfolio.person.email})`,
        hint: "Clipboard",
        keywords: "copy email clipboard sao chep",
        icon: "copy",
        perform: async () => {
          try {
            await navigator.clipboard.writeText(localizedPortfolio.person.email);
            setCopiedNotice(true);
            setTimeout(() => {
              setCopiedNotice(false);
              setOpen(false);
            }, 900);
          } catch {
            setOpen(false);
            window.location.href = `mailto:${localizedPortfolio.person.email}`;
          }
        },
      },
      {
        id: "open-github",
        group: "Connect & Assets",
        label: copy.quickMenu.githubLabel,
        hint: "@congy1344",
        keywords: "github repos code",
        icon: "github",
        perform: () => {
          setOpen(false);
          window.open(localizedPortfolio.person.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-linkedin",
        group: "Connect & Assets",
        label: copy.quickMenu.linkedinLabel,
        hint: "in/huynh-cong-y",
        keywords: "linkedin profile connect network mang luoi",
        icon: "linkedin",
        perform: () => {
          setOpen(false);
          window.open(localizedPortfolio.person.linkedin, "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...projectActions, ...sectionActions, ...utilityActions];
  }, [copy, localizedPortfolio, localizedProjects, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handleCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const handleListKeyDown = (event: React.KeyboardEvent) => {
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[selectedIndex]?.perform();
    }
  };

  const renderIcon = (kind: CommandAction["icon"]) => {
    switch (kind) {
      case "user":
        return <User size={16} />;
      case "briefcase":
        return <Briefcase size={16} />;
      case "code":
        return <Code size={16} />;
      case "folder":
        return <FolderOpen size={16} />;
      case "pdf":
        return <FilePdf size={16} />;
      case "github":
        return <GithubLogo size={16} />;
      case "linkedin":
        return <LinkedinLogo size={16} />;
      case "copy":
        return copiedNotice ? <Check size={16} className="text-[#2dd4bf]" /> : <Copy size={16} />;
      case "mail":
        return <EnvelopeSimple size={16} />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.quickMenu.dialogLabel}
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.975, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -4 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.16,
              ease: [0.23, 1, 0.32, 1],
            }}
            onKeyDown={handleListKeyDown}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/14 bg-[#11151c] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/8 px-4 py-3.5">
              <MagnifyingGlass size={18} className="shrink-0 text-[#64748b]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.quickMenu.placeholder}
                aria-label={copy.quickMenu.dialogLabel}
                className="w-full bg-transparent text-sm text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={copy.actions.closeMenu}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-[#94a3b8] hover:text-[#f1f5f9]"
              >
                <X size={14} />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[#64748b]">
                  {copy.quickMenu.emptyPrefix} &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul role="listbox" aria-label={copy.quickMenu.dialogLabel} className="space-y-1">
                  {filtered.map((item, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={item.perform}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.99] ${
                            active
                              ? "bg-white/[0.08] text-[#f1f5f9]"
                              : "text-[#cbd5e1] hover:bg-white/[0.04]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              className={`shrink-0 ${
                                active ? "text-[#2dd4bf]" : "text-[#64748b]"
                              }`}
                            >
                              {renderIcon(item.icon)}
                            </span>
                            <span className="truncate font-medium">
                              {item.id === "copy-email" && copiedNotice
                                ? copy.quickMenu.copiedNotice
                                : item.label}
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-[#64748b]">
                            <span className="hidden sm:inline">{item.hint}</span>
                            {item.group === "Connect & Assets" && item.icon !== "copy" ? (
                              <ArrowUpRight size={14} />
                            ) : (
                              <ArrowRight size={14} />
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/8 bg-[#0a0c10]/70 px-4 py-2 font-mono text-[11px] text-[#64748b]">
              <span>{copy.quickMenu.footerLeft}</span>
              <span>{copy.quickMenu.footerRight}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
