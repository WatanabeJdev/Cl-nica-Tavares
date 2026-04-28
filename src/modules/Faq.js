const questions = [
  ["A primeira avaliacao e obrigatoria?", "Sim. Ela ajuda a entender o caso, alinhar expectativas e indicar o melhor caminho."],
  ["O tratamento pode ser planejado digitalmente?", "Sim. As ferramentas digitais entram quando ajudam a trazer mais previsibilidade ao caso."],
  ["Atendem casos de estetica e implantes?", "Sim. A estrutura foi pensada para integrar estetica, funcao e reabilitacao oral."],
  ["Como faco para agendar?", "Use o formulario, o botao de agendamento ou substitua pelo WhatsApp oficial da clinica."],
];

export function Faq() {
  return `
    <section class="section faq reveal" id="duvidas" aria-labelledby="faq-title">
      <div class="section-heading">
        <p class="eyebrow">Duvidas</p>
        <h2 id="faq-title">Respostas rapidas antes da sua consulta.</h2>
      </div>

      <div class="faq-list">
        ${questions
          .map(
            ([question, answer]) => `
              <article class="faq-item">
                <button type="button" aria-expanded="false">
                  <span>${question}</span>
                  <span class="faq-icon" aria-hidden="true"></span>
                </button>
                <p>${answer}</p>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

export function initializeFaq() {
  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item?.classList.toggle("is-open") || false;
      button.setAttribute("aria-expanded", String(open));
    });
  });
}
