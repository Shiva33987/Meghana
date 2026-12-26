/**
 * Centers of Excellence ("center") — Interactive & Reveal Script
 * Dependency-free vanilla JS; safe to include in any website.
 */
(function () {
  "use strict";

  function initCenterSection(root) {
    const section = root || document.getElementById("centers-of-excellence");
    if (!section) return;

    const cards = Array.from(section.querySelectorAll(".center-card"));

    // Smooth staggered reveal on scroll
    if ("IntersectionObserver" in window) {
      cards.forEach((card, index) => {
        card.classList.add("center-reveal");
        card.style.transitionDelay = `${Math.min(index * 55, 330)}ms`;
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              // Clear delay after entrance so hover remains instant
              setTimeout(() => {
                entry.target.style.transitionDelay = "0ms";
              }, 450);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
      );

      cards.forEach((card) => observer.observe(card));
    }

    // Make whole card clickable if it contains a link, while preserving native link clicks
    cards.forEach((card) => {
      card.setAttribute("tabindex", "0");
      const link = card.querySelector(".center-card-link");

      card.addEventListener("click", (event) => {
        if (event.target.closest("a")) return;
        const specialty = card.getAttribute("data-specialty");
        section.dispatchEvent(
          new CustomEvent("center:select", {
            bubbles: true,
            detail: { specialty, card },
          })
        );
        if (link) {
          link.click();
        }
      });

      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          card.click();
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initCenterSection());
  } else {
    initCenterSection();
  }

  window.CenterSection = { init: initCenterSection };
})();

