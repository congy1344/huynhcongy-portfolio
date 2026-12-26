import { initNav } from "./nav.js";
import { initProjectFilters } from "./projects.js";
import { initSlider } from "./slider.js";
import { initModal } from "./modal.js";
import { initAccordion } from "./accordion.js";
import { initContactForm } from "./contact.js";
import { initCursorPill } from "./cursor.js";
import { initScrollChrome } from "./scroll-chrome.js";

/**
 * Triggers one-time scroll and clip-path curtain reveals via IntersectionObserver.
 */
function initReveals() {
  const targets = document.querySelectorAll("[data-reveal], [data-curtain]");
  if (targets.length === 0) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

initNav();
initProjectFilters();
initSlider();
initModal();
initAccordion();
initContactForm();
initCursorPill();
initScrollChrome();
initReveals();
