const treatments = [
  {
    eyebrow: "Estetica natural",
    title: "Lentes e facetas",
    text: "Mais harmonia, proporcao e naturalidade.",
    image: "./assets/images/smile-natural-real.png",
    icon: "diamond",
    premium: true,
  },
  {
    eyebrow: "Equilibrio facial",
    title: "Harmonizacao facial",
    text: "Realce natural com equilibrio facial.",
    image: "./assets/images/team-doctor-2-real.png",
    icon: "focus",
  },
  {
    eyebrow: "Reposicao com seguranca",
    title: "Implantes dentarios",
    text: "Funcao, estabilidade e confianca.",
    image: "./assets/images/technology-real.png",
    icon: "shield",
    premium: true,
  },
  {
    eyebrow: "Cuidado e precisao",
    title: "Endodontia",
    text: "Cuidado preciso para preservar o dente.",
    image: "./assets/images/clinic-room-real.png",
    icon: "tooth",
  },
  {
    eyebrow: "Planejamento moderno",
    title: "Ortodontia",
    text: "Alinhamento com previsibilidade.",
    image: "./assets/images/hero-clinic-real.png",
    icon: "spark",
    premium: true,
  },
  {
    eyebrow: "Brilho e leveza",
    title: "Clareamento dental",
    text: "Sorriso mais claro com cuidado.",
    image: "./assets/images/smile-after-real.png",
    icon: "shine",
  },
];

function getIcon(name) {
  const icons = {
    diamond: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 7.5 9 4h6l3 3.5L12 20 6 7.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M9 4 12 7.5 15 4M6 7.5h12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>
    `,
    focus: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 4H5v3M16 4h3v3M20 16v3h-3M4 16v3h3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>
      </svg>
    `,
    shield: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4 18 6.5v4.7c0 3.8-2.4 6.8-6 8.8-3.6-2-6-5-6-8.8V6.5L12 4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="m9.5 12 1.7 1.8 3.3-3.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    tooth: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.2 4.7c1.3 0 2.2.8 3.8.8s2.5-.8 3.8-.8c2.4 0 3.8 2.1 3.8 4.6 0 3.5-1.9 9.9-4.5 9.9-1.1 0-1.4-2.2-2.9-2.2s-1.8 2.2-2.9 2.2c-2.6 0-4.5-6.4-4.5-9.9 0-2.5 1.4-4.6 3.4-4.6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>
    `,
    spark: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3ZM18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>
    `,
    shine: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/>
      </svg>
    `,
  };

  return icons[name] || icons.spark;
}

export function Treatments() {
  const cards = treatments
    .map(
      (item) => `
        <article class="treatment-card${item.premium ? " is-premium" : ""}">
          <div class="treatment-card-intro">
            <p class="treatment-eyebrow">${item.eyebrow}</p>
            <h3>${item.title}</h3>
          </div>
          <div class="treatment-media">
            <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" />
            ${item.premium ? '<span class="treatment-badge">Premium</span>' : ""}
            <span class="treatment-icon">${getIcon(item.icon)}</span>
          </div>
          <div class="treatment-card-body">
            <p>${item.text}</p>
          </div>
        </article>
      `,
    )
    .join("");

  return `
    <section class="section treatments reveal" id="tratamentos" aria-labelledby="treatments-title">
      <div class="section-heading treatments-heading">
        <p class="eyebrow">Tratamentos</p>
        <h2 id="treatments-title">Tratamentos objetivos para cuidar do seu sorriso.</h2>
      </div>

      <div class="treatments-rail" aria-label="Lista de tratamentos">
        <div class="treatment-grid">
          ${cards}
        </div>
      </div>
    </section>
  `;
}

export function initializeTreatmentsCarousel() {
  document.querySelectorAll(".treatment-grid").forEach((track) => {
    track.style.removeProperty("transition");
    track.style.removeProperty("transform");
  });
}
