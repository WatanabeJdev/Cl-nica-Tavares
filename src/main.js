import { Header, initializeHeader } from "./modules/Header.js";
import { Hero, initializeHeroInteractions } from "./modules/Hero.js";
import { Signature } from "./modules/Signature.js";
import { Experience } from "./modules/Experience.js";
import { Treatments, initializeTreatmentsCarousel } from "./modules/Treatments.js";
import { Specialties } from "./modules/Specialties.js";
import { Technology } from "./modules/Technology.js";
import { BeforeAfter, initializeBeforeAfter } from "./modules/BeforeAfter.js";
import { Testimonials } from "./modules/Testimonials.js";
import { Faq, initializeFaq } from "./modules/Faq.js";
import { Location } from "./modules/Location.js";
import { Contact } from "./modules/Contact.js";
import { Footer } from "./modules/Footer.js";
import { FloatingActions } from "./modules/FloatingActions.js";
import { initializeReveal } from "./modules/reveal.js";

const app = document.querySelector("#app");

app.innerHTML = `
  ${Header()}
  <main>
    ${Hero()}
    ${Signature()}
    ${Experience()}
    ${Treatments()}
    ${Specialties()}
    ${Technology()}
    ${BeforeAfter()}
    ${Testimonials()}
    ${Faq()}
    ${Location()}
    ${Contact()}
  </main>
  ${Footer()}
  ${FloatingActions()}
`;

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
});

window.addEventListener("pageshow", () => {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
});

initializeHeader();
initializeHeroInteractions();
initializeFaq();
initializeBeforeAfter();
initializeTreatmentsCarousel();
initializeReveal();

const floatingActions = document.querySelector("[data-floating-actions]");
const treatmentsSection = document.querySelector("#tratamentos");

if (floatingActions && treatmentsSection) {
  let hasShownFloatingActions = false;

  const syncFloatingActions = () => {
    if (hasShownFloatingActions) {
      return;
    }

    const rect = treatmentsSection.getBoundingClientRect();
    const halfSectionVisible = rect.top <= window.innerHeight * 0.5;

    if (halfSectionVisible) {
      hasShownFloatingActions = true;
      floatingActions.classList.add("is-visible");
      window.removeEventListener("scroll", syncFloatingActions);
      window.removeEventListener("resize", syncFloatingActions);
    }
  };

  syncFloatingActions();
  window.addEventListener("scroll", syncFloatingActions, { passive: true });
  window.addEventListener("resize", syncFloatingActions);
}
