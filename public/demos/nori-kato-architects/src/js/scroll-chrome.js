/**
 * Updates the sticky header scroll progress hairline (GPU transform only)
 * and the desktop section index indicator (01 / 06) via IntersectionObserver.
 */
export function initScrollChrome() {
  const progressEl = document.querySelector("[data-scroll-progress]");
  const indexEl = document.querySelector("[data-section-index]");
  const sections = Array.from(document.querySelectorAll("[data-section-num]"));

  if (progressEl) {
    let ticking = false;

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateProgress();
  }

  if (indexEl && sections.length > 0 && "IntersectionObserver" in window) {
    const total = String(sections.length).padStart(2, "0");

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const num = visible[0].target.getAttribute("data-section-num") || "01";
          indexEl.textContent = `${num} / ${total}`;
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }
}
