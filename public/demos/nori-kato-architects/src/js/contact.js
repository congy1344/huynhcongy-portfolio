/**
 * Live architectural budget & timeline estimator paired with inline-validated inquiry form.
 */
const RATES = {
  residence: { label: "Private residence", perSqmLow: 2900, perSqmHigh: 3500, baseMonths: 14 },
  apartment: { label: "Apartment renovation", perSqmLow: 1700, perSqmHigh: 2200, baseMonths: 7 },
  workspace: { label: "Studio / workspace", perSqmLow: 1900, perSqmHigh: 2500, baseMonths: 8 },
};

const TIER_FACTOR = {
  refined: 1.0,
  bespoke: 1.25,
  monograph: 1.5,
};

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const typeInput = form.querySelector("#est-type");
  const areaInput = form.querySelector("#est-area");
  const nameInput = form.querySelector("#est-name");
  const emailInput = form.querySelector("#est-email");
  const cityInput = form.querySelector("#est-city");
  const briefInput = form.querySelector("#est-brief");
  const feedbackEl = form.querySelector("[data-contact-feedback]");

  const rangeEl = document.querySelector("[data-est-range]");
  const timelineEl = document.querySelector("[data-est-timeline]");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastRangeText = rangeEl?.textContent?.trim() || "";
  let morphTimer = 0;

  function setError(input, message) {
    const errorEl = form.querySelector(`[data-error-for="${input.id}"]`);
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (errorEl) errorEl.textContent = message;
  }

  function updateEstimate() {
    const spec = RATES[typeInput.value] || RATES.residence;
    const tierVal = form.querySelector('input[name="tier"]:checked')?.value || "refined";
    const factor = TIER_FACTOR[tierVal] || 1;
    const rawArea = Number.parseInt(areaInput.value, 10);
    const area = Number.isFinite(rawArea) && rawArea >= 40 ? rawArea : 120;

    const roundK = (val) => Math.round((val * factor) / 5000) * 5000;
    const low = roundK(area * spec.perSqmLow);
    const high = roundK(area * spec.perSqmHigh);
    const extraMonths = area > 200 ? 3 : area > 140 ? 1 : 0;
    const monthsLow = spec.baseMonths + extraMonths;
    const monthsHigh = monthsLow + 3;

    const nextRangeText = `${usd.format(low)} – ${usd.format(high)}`;
    if (rangeEl) {
      if (nextRangeText !== lastRangeText && !prefersReduced) {
        rangeEl.classList.add("is-updating");
        window.clearTimeout(morphTimer);
        morphTimer = window.setTimeout(() => {
          rangeEl.classList.remove("is-updating");
        }, 130);
      }
      rangeEl.textContent = nextRangeText;
      lastRangeText = nextRangeText;
    }
    if (timelineEl) {
      timelineEl.textContent = `Typical delivery: ${monthsLow}–${monthsHigh} months (${area} m², ${spec.label})`;
    }
  }

  function validateField(input) {
    if (input === areaInput) {
      const val = Number.parseInt(areaInput.value, 10);
      if (!Number.isFinite(val) || val < 40 || val > 2000) {
        setError(areaInput, "Enter an estimated area between 40 and 2,000 m².");
        return false;
      }
      setError(areaInput, "");
      return true;
    }

    if (input === nameInput) {
      if (nameInput.value.trim().length < 2) {
        setError(nameInput, "Please enter your name (at least 2 characters).");
        return false;
      }
      setError(nameInput, "");
      return true;
    }

    if (input === emailInput) {
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
      if (!valid) {
        setError(emailInput, "Please enter a valid email address.");
        return false;
      }
      setError(emailInput, "");
      return true;
    }

    return true;
  }

  form.addEventListener("input", (event) => {
    updateEstimate();
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      target.getAttribute("aria-invalid") === "true" &&
      (target === areaInput || target === nameInput || target === emailInput)
    ) {
      validateField(target);
    }
  });

  form.addEventListener("change", updateEstimate);

  [areaInput, nameInput, emailInput].forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (feedbackEl) feedbackEl.hidden = true;

    const valid = [
      validateField(areaInput),
      validateField(nameInput),
      validateField(emailInput),
    ];

    if (valid.includes(false)) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    updateEstimate();
    const cityText = cityInput.value.trim() ? ` (${cityInput.value.trim()})` : "";
    if (feedbackEl) {
      feedbackEl.textContent = `Demo inquiry prepared for ${nameInput.value.trim()}${cityText}. Reference budget: ${rangeEl?.textContent || ""}. (Client-side preview only; no data is transmitted.)`;
      feedbackEl.hidden = false;
    }

    if (briefInput) briefInput.value = "";
  });

  updateEstimate();
}
