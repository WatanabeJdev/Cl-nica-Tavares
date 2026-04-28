export function initializeReveal() {
  const elements = document.querySelectorAll(".reveal");

  elements.forEach((element, index) => {
    element.style.setProperty("--reveal-delay", `${Math.min(index * 32, 180)}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
  );

  elements.forEach((element) => observer.observe(element));
}
