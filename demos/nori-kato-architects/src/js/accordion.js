/**
 * Accessible FAQ accordion controller paired with CSS grid-template-rows animation.
 */
export function initAccordion() {
  const accordions = document.querySelectorAll("[data-accordion]");

  accordions.forEach((accordion) => {
    const triggers = Array.from(accordion.querySelectorAll(".faq__trigger"));

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        triggers.forEach((other) => other.setAttribute("aria-expanded", "false"));
        trigger.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  });
}
