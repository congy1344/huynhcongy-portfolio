/**
 * Accessible dossier modal displaying project specifications or studio overview.
 * Features focus trapping, Escape/backdrop dismissal, and focus restoration.
 */
const DOSSIERS = {
  studio: {
    title: "Nori & Kato Architects — Studio Dossier",
    image: "./assets/images/work-studio.jpg",
    alt: "Quiet minimalist architectural studio workspace with concrete desk and daylight",
    desc: "Founded between Zurich and Kyoto, Nori & Kato designs calm residential houses, apartment renovations, and creative workspaces shaped by natural light, raw concrete, lime plaster, and restrained landscaping.",
    facts: [
      ["Offices", "Zurich & Kyoto"],
      ["Team Size", "14 architects"],
      ["Typical Scope", "Concept to site handover"],
      ["Active Commissions", "6 projects per year"],
    ],
    cta: "Start a project",
  },
  courtyard: {
    title: "Higashiyama Courtyard House",
    image: "./assets/images/hero-house.jpg",
    alt: "Minimalist pale concrete courtyard house in morning sunlight",
    desc: "A single-family concrete and white plaster residence organized around a deep moss courtyard, letting morning daylight move across every room without exposing interiors to the street.",
    facts: [
      ["Location", "Kyoto, Japan"],
      ["Floor Area", "240 m²"],
      ["Completion", "2026"],
      ["Materials", "Board-formed concrete, steel"],
    ],
    cta: "Discuss a similar residence",
  },
  terrace: {
    title: "Aoyama Concrete Residence",
    image: "./assets/images/work-residence.jpg",
    alt: "Double-height living room with pale concrete floor and timber ceiling beam",
    desc: "Double-height urban living volume pairing gallery-white plaster walls, exposed dark timber structure, and tall slim steel glazing directly facing a planted inner garden.",
    facts: [
      ["Location", "Tokyo, Japan"],
      ["Floor Area", "185 m²"],
      ["Completion", "2025"],
      ["Materials", "Lime plaster, charred timber"],
    ],
    cta: "Discuss a similar residence",
  },
  loft: {
    title: "Seefeld Monolith Apartment",
    image: "./assets/images/work-apartment.jpg",
    alt: "Minimalist apartment kitchen with dark grey stone island and oak shelf",
    desc: "Complete interior reconfiguration of a 1960s flat around one monolithic grey stone island, flush matte millwork, and crisp diagonal morning light across seamless poured flooring.",
    facts: [
      ["Location", "Zurich, Switzerland"],
      ["Floor Area", "118 m²"],
      ["Completion", "2025"],
      ["Materials", "Brushed granite, pale oak"],
    ],
    cta: "Discuss a similar renovation",
  },
  atelier: {
    title: "Kamo River Design Atelier",
    image: "./assets/images/work-studio.jpg",
    alt: "Minimalist design atelier with long pale concrete table and tall windows",
    desc: "North-lit creative workspace built for an independent publishing practice, replacing partition walls with a continuous concrete worktable and floor-to-ceiling acoustic glazing.",
    facts: [
      ["Location", "Kyoto, Japan"],
      ["Floor Area", "162 m²"],
      ["Completion", "2024"],
      ["Materials", "Cast concrete, blackened steel"],
    ],
    cta: "Discuss a workspace",
  },
};

export function initModal() {
  const modal = document.querySelector("[data-modal]");
  if (!modal) return;

  const dialog = modal.querySelector(".modal__dialog");
  const titleEl = modal.querySelector("[data-modal-title]");
  const mediaEl = modal.querySelector("[data-modal-media]");
  const imgEl = modal.querySelector("[data-modal-img]");
  const descEl = modal.querySelector("[data-modal-desc]");
  const factsEl = modal.querySelector("[data-modal-facts]");
  const actionEl = modal.querySelector("[data-modal-action]");

  const triggers = document.querySelectorAll("[data-dossier]");
  const closers = modal.querySelectorAll("[data-modal-close]");

  let lastTrigger = null;

  function getFocusable() {
    return Array.from(
      dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function render(key) {
    const data = DOSSIERS[key] || DOSSIERS.studio;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (actionEl) actionEl.textContent = data.cta;

    if (mediaEl && imgEl) {
      imgEl.src = data.image;
      imgEl.alt = data.alt;
      mediaEl.hidden = false;
    }

    if (factsEl) {
      factsEl.replaceChildren(
        ...data.facts.map(([label, value]) => {
          const wrap = document.createElement("div");

          const k = document.createElement("p");
          k.className = "modal__fact-key";
          k.textContent = label;

          const v = document.createElement("p");
          v.className = "modal__fact-val mono";
          v.textContent = value;

          wrap.append(k, v);
          return wrap;
        })
      );
    }
  }

  function open(key, opener) {
    lastTrigger = opener;
    render(key);
    modal.classList.add("modal--open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    getFocusable()[0]?.focus();
  }

  function close() {
    modal.classList.remove("modal--open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");

    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      open(btn.getAttribute("data-dossier") || "studio", btn);
    });
  });

  closers.forEach((btn) => btn.addEventListener("click", close));
  actionEl?.addEventListener("click", close);

  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("modal--open")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "Tab") {
      const list = getFocusable();
      if (list.length === 0) return;

      const first = list[0];
      const last = list[list.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}
