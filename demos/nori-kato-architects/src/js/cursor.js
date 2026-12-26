/**
 * Spring-interpolated editorial cursor label ("View Dossier") for fine-pointer desktops.
 * Uses a self-pausing requestAnimationFrame loop so idle frames consume zero CPU.
 */
export function initCursorPill() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reduced) return;

  const targets = document.querySelectorAll("[data-cursor-label]");
  if (targets.length === 0) return;

  const pill = document.createElement("div");
  pill.className = "cursor-pill";
  pill.setAttribute("aria-hidden", "true");
  document.body.appendChild(pill);

  let targetX = -100;
  let targetY = -100;
  let currentX = -100;
  let currentY = -100;
  let visible = false;
  let rafId = 0;

  function render() {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    const scale = visible ? 1 : 0.92;
    pill.style.transform = `translate3d(${currentX + 16}px, ${currentY + 16}px, 0) scale(${scale})`;

    const settled = Math.abs(targetX - currentX) < 0.25 && Math.abs(targetY - currentY) < 0.25;
    if (!settled) {
      rafId = window.requestAnimationFrame(render);
    } else {
      rafId = 0;
    }
  }

  function schedule() {
    if (!rafId) {
      rafId = window.requestAnimationFrame(render);
    }
  }

  targets.forEach((el) => {
    el.addEventListener("pointerenter", (event) => {
      pill.textContent = el.getAttribute("data-cursor-label") || "View Dossier";
      targetX = event.clientX;
      targetY = event.clientY;
      currentX = targetX;
      currentY = targetY;
      visible = true;
      pill.classList.add("cursor-pill--visible");
      schedule();
    });

    el.addEventListener("pointermove", (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      schedule();
    });

    el.addEventListener("pointerleave", () => {
      visible = false;
      pill.classList.remove("cursor-pill--visible");
      schedule();
    });
  });
}
