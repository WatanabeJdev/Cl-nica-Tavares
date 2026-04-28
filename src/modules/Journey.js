const steps = [
  ["01", "Primeiro contato", "Entendemos sua necessidade e organizamos a avaliacao inicial."],
  ["02", "Diagnostico", "Fotografias, exames e conversa clinica para mapear o caso."],
  ["03", "Plano de tratamento", "Apresentacao do caminho, etapas, prioridades e investimento."],
  ["04", "Execucao", "Consultas planejadas, conforto e acompanhamento proximo."],
];

export function Journey() {
  return `
    <section class="section journey reveal" aria-labelledby="journey-title">
      <div class="section-heading">
        <p class="eyebrow">Processo</p>
        <h2 id="journey-title">Do primeiro contato ao sorriso final, tudo tem uma ordem clara.</h2>
      </div>

      <div class="journey-line">
        ${steps
          .map(
            ([number, title, text]) => `
              <article>
                <span>${number}</span>
                <h3>${title}</h3>
                <p>${text}</p>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}
