/**
 * WAI-ARIA category filter tabs with a Framer-style sliding active indicator.
 * Animates smoothly on pointer click and switches instantaneously on keyboard navigation.
 */
export function initProjectFilters() {
  const root = document.querySelector("[data-projects]");
  if (!root) return;

  const filterBar = root.querySelector(".projects__filters");
  const indicator = root.querySelector("[data-tab-indicator]");
  const grid = root.querySelector(".projects__grid");
  const indexEl = root.querySelector("[data-projects-index]");
  const viewButtons = Array.from(root.querySelectorAll("[data-view-btn]"));
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const gridItems = Array.from(root.querySelectorAll(".projects__grid [data-project-category]"));
  const indexItems = Array.from(root.querySelectorAll("[data-projects-index] [data-project-category]"));
  const countEl = root.querySelector("[data-project-count]");

  function moveIndicator(activeTab, instant = false) {
    if (!indicator || !filterBar || !activeTab) return;

    indicator.classList.toggle("projects__indicator--instant", instant);
    const barRect = filterBar.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    const offsetX = tabRect.left - barRect.left + filterBar.scrollLeft - filterBar.clientLeft;
    const offsetY = tabRect.top - barRect.top + filterBar.scrollTop - filterBar.clientTop;

    indicator.style.width = `${tabRect.width}px`;
    indicator.style.height = `${tabRect.height}px`;
    indicator.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
  }

  function applyFilter(nextTab, { moveFocus = false, instant = false } = {}) {
    const filter = nextTab.getAttribute("data-filter") || "all";
    let visibleCount = 0;

    tabs.forEach((tab) => {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });

    grid?.classList.toggle("projects__grid--filtered", filter !== "all");

    gridItems.forEach((item) => {
      const category = item.getAttribute("data-project-category");
      const show = filter === "all" || category === filter;
      item.hidden = !show;
      if (show) visibleCount += 1;
    });

    indexItems.forEach((item) => {
      const category = item.getAttribute("data-project-category");
      const show = filter === "all" || category === filter;
      item.hidden = !show;
    });

    if (countEl) {
      const noun = visibleCount === 1 ? "project" : "projects";
      countEl.textContent = `Showing ${visibleCount} ${noun}`;
    }

    moveIndicator(nextTab, instant);

    if (moveFocus) {
      nextTab.focus();
    }
  }

  function setView(mode) {
    const isIndex = mode === "index";
    if (grid) grid.hidden = isIndex;
    if (indexEl) indexEl.hidden = !isIndex;

    viewButtons.forEach((btn) => {
      const active = btn.getAttribute("data-view-btn") === mode;
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-view-btn") || "grid";
      setView(mode);
    });
  });

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => applyFilter(tab, { moveFocus: false, instant: false }));

    tab.addEventListener("keydown", (event) => {
      let nextIndex = -1;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== -1) {
        event.preventDefault();
        applyFilter(tabs[nextIndex], { moveFocus: true, instant: true });
      }
    });
  });

  const initialTab = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
  moveIndicator(initialTab, true);

  window.addEventListener("resize", () => {
    const active = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
    moveIndicator(active, true);
  });
}
