const testimonials = [
  "Me senti seguro desde a primeira avaliação e entendi exatamente o que seria feito.",
  "O resultado ficou natural e o acompanhamento fez muita diferença durante o tratamento.",
  "Atendimento pontual, tecnologia no planejamento e uma equipe muito cuidadosa.",
];

export function Testimonials() {
  return `
    <section class="testimonials reveal" aria-labelledby="testimonials-title">
      <div class="section testimonials-inner">
        <div>
          <p class="eyebrow">Depoimentos</p>
          <h2 id="testimonials-title">Histórias que começam com escuta e terminam em confiança.</h2>
        </div>
        <div class="testimonial-list">
          ${testimonials
            .map(
              (text) => `
                <blockquote>
                  <p>${text}</p>
                  <cite>Paciente da clínica</cite>
                </blockquote>
              `,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}
