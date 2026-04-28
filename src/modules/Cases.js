const cases = [
  {
    title: "Naturalidade",
    text: "Proporcao, cor e textura para um resultado elegante.",
    image: "./assets/images/smile-natural-real.png",
  },
  {
    title: "Funcao",
    text: "Mastigacao, estabilidade e conforto no dia a dia.",
    image: "./assets/images/clinic-room-real.png",
  },
  {
    title: "Confianca",
    text: "Tratamentos planejados para valorizar sua expressao.",
    image: "./assets/images/smile-after-real.png",
  },
];

export function Cases() {
  return `
    <section class="section cases reveal" id="resultados" aria-labelledby="cases-title">
      <div class="section-heading">
        <p class="eyebrow">Resultados</p>
        <h2 id="cases-title">Sorrisos com identidade, equilibrio e presenca.</h2>
      </div>

      <div class="case-grid">
        ${cases
          .map(
            (item) => `
              <article class="case-card">
                <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" />
                <div>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}
