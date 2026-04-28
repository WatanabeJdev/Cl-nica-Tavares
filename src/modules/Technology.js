const techItems = [
  {
    title: "Escaneamento intraoral",
    text: "Leitura precisa e mais conforto.",
  },
  {
    title: "Planejamento digital",
    text: "Etapas mais claras e previsiveis.",
  },
  {
    title: "Documentacao fotografica",
    text: "Registro visual da evolucao.",
  },
  {
    title: "Exames integrados",
    text: "Apoio para decisoes seguras.",
  },
];

export function Technology() {
  return `
    <section class="technology reveal" id="tecnologia" aria-labelledby="technology-title">
      <div class="technology-copy">
        <p class="eyebrow">Tecnologia</p>
        <h2 id="technology-title">Tecnologia para planejar melhor.</h2>
        <p class="technology-lead">
          Recursos digitais tornam o cuidado mais claro, preciso e tranquilo.
        </p>
        <div class="technology-metrics" aria-label="Diferenciais da tecnologia utilizada">
          <article>
            <strong>Precisao</strong>
            <span>Mais controle.</span>
          </article>
          <article>
            <strong>Conforto</strong>
            <span>Fluxo leve.</span>
          </article>
          <article>
            <strong>Clareza</strong>
            <span>Decisoes claras.</span>
          </article>
        </div>
        <div class="technology-grid">
          ${techItems
            .map(
              (item) => `
                <article class="technology-card">
                  <span class="technology-card-index"></span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="technology-visual">
        <div class="technology-stage">
          <div class="technology-stage-screen">
            <img
              src="./assets/images/technology-real.png"
              alt="Equipamento odontologico em consultorio moderno"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="technology-float technology-float-top">
            <small>Leitura digital</small>
            <strong>Planejamento visual</strong>
          </div>
          <div class="technology-float technology-float-bottom">
            <small>Atendimento integrado</small>
            <strong>Estrutura completa</strong>
          </div>
          <div class="technology-glow" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  `;
}
