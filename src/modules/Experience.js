const items = [
  {
    title: "Odontologia especializada",
    text: "Cuidado planejado com conforto e estetica.",
  },
  {
    title: "Check-up e prevencao",
    text: "Diagnostico para prevenir e acompanhar.",
  },
  {
    title: "Estetica do sorriso",
    text: "Resultados naturais com precisao.",
  },
];

export function Experience() {
  return `
    <section class="experience-band reveal" id="experiencia" aria-labelledby="experience-title">
      <h2 class="sr-only" id="experience-title">Servicos em destaque</h2>
      <div class="experience-band-grid">
        ${items
          .map(
            (item) => `
              <article class="experience-band-item">
                <span class="experience-icon"></span>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}
