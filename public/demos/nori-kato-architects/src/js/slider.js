/**
 * Pointer-draggable interior study carousel with rubber-band edge damping,
 * velocity flick dismissal, hairline progress indicators, and keyboard arrows.
 */
export function initSlider() {
  const sliders = document.querySelectorAll("[data-slider]");

  sliders.forEach((slider) => {
    const viewport = slider.querySelector(".spaces-slider__viewport");
    const track = slider.querySelector("[data-slider-track]");
    const slides = Array.from(slider.querySelectorAll("[data-slider-slide]"));
    const dots = Array.from(slider.querySelectorAll("[data-slider-dot]"));
    const prevBtn = slider.querySelector("[data-slider-prev]");
    const nextBtn = slider.querySelector("[data-slider-next]");
    const counter = slider.querySelector("[data-slider-counter]");

    if (!viewport || !track || slides.length === 0) return;

    let current = 0;
    let dragging = false;
    let activePointerId = null;
    let startX = 0;
    let dragDelta = 0;
    let startTime = 0;

    const pad = (n) => String(n).padStart(2, "0");

    function updatePosition(extraPx = 0) {
      track.style.transform = `translate3d(calc(-${current * 100}% + ${extraPx}px), 0, 0)`;
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.classList.remove("spaces-slider__track--dragging");
      viewport.classList.remove("spaces-slider__viewport--dragging");
      updatePosition(0);

      slides.forEach((slide, idx) => {
        slide.setAttribute("aria-hidden", String(idx !== current));
      });

      dots.forEach((dot, idx) => {
        dot.setAttribute("aria-current", idx === current ? "true" : "false");
      });

      if (counter) {
        counter.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
      }
    }

    prevBtn?.addEventListener("click", () => goTo(current - 1));
    nextBtn?.addEventListener("click", () => goTo(current + 1));
    dots.forEach((dot, idx) => dot.addEventListener("click", () => goTo(idx)));

    slider.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(current + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(current - 1);
      }
    });

    viewport.addEventListener("pointerdown", (event) => {
      if (dragging || (event.pointerType === "mouse" && event.button !== 0)) return;
      dragging = true;
      activePointerId = event.pointerId;
      startX = event.clientX;
      dragDelta = 0;
      startTime = performance.now();
      viewport.setPointerCapture(event.pointerId);
      track.classList.add("spaces-slider__track--dragging");
      viewport.classList.add("spaces-slider__viewport--dragging");
    });

    viewport.addEventListener("pointermove", (event) => {
      if (!dragging || event.pointerId !== activePointerId) return;
      const raw = event.clientX - startX;
      const atStart = current === 0 && raw > 0;
      const atEnd = current === slides.length - 1 && raw < 0;
      // Rubber-band resistance at boundaries instead of a hard stop
      dragDelta = atStart || atEnd ? raw * 0.28 : raw;
      updatePosition(dragDelta);
    });

    function endDrag(event) {
      if (!dragging || event.pointerId !== activePointerId) return;
      dragging = false;
      const elapsed = Math.max(performance.now() - startTime, 1);
      const velocity = Math.abs(dragDelta) / elapsed;
      const rawDelta = event.clientX - startX;
      const shouldAdvance = Math.abs(rawDelta) > 64 || velocity > 0.25;

      if (shouldAdvance && rawDelta < 0 && current < slides.length - 1) {
        goTo(current + 1);
      } else if (shouldAdvance && rawDelta > 0 && current > 0) {
        goTo(current - 1);
      } else {
        goTo(current);
      }

      if (viewport.hasPointerCapture(event.pointerId)) {
        viewport.releasePointerCapture(event.pointerId);
      }
      activePointerId = null;
    }

    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);

    goTo(0);
  });
}
