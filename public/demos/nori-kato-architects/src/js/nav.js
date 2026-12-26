/**
 * Mobile navigation drawer controller with Escape, backdrop, and resize handling.
 */
export function initNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const drawer = document.querySelector("[data-nav-drawer]");
  if (!toggle || !drawer) return;

  const closers = drawer.querySelectorAll("[data-nav-close]");
  const links = drawer.querySelectorAll(".mobile-drawer__link, [data-nav-close-link]");

  function setOpen(open) {
    drawer.classList.toggle("mobile-drawer--open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("is-locked", open);

    if (open) {
      drawer.querySelector("[data-nav-close]")?.focus();
    } else if (document.activeElement && drawer.contains(document.activeElement)) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("mobile-drawer--open"));
  });

  closers.forEach((btn) => btn.addEventListener("click", () => setOpen(false)));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("mobile-drawer--open")) {
      setOpen(false);
    }
  });

  window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
    if (event.matches && drawer.classList.contains("mobile-drawer--open")) {
      setOpen(false);
    }
  });
}
