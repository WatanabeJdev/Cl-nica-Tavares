export function About() {
  return `
    <section class="section about reveal" id="clinica" aria-labelledby="about-title">
      <div class="about-copy">
        <p class="eyebrow">Centro de cuidado odontologico</p>
        <p class="about-kicker">Muito mais que uma clinica.</p>
        <h2 id="about-title">Diversos procedimentos para cada fase do seu tratamento.</h2>
        <p>
          Na Clinica Tavares, reunimos estrutura, planejamento e cuidado para oferecer
          diferentes procedimentos em um so lugar, com mais praticidade e acompanhamento continuo.
        </p>
        <p>
          Aqui, voce encontra desde avaliacao e prevencao ate procedimentos esteticos,
          reabilitadores e funcionais, sempre com orientacao clara e atendimento humanizado.
        </p>

        <div class="about-features" aria-label="Diferenciais da clinica">
          <article>
            <span></span>
            <strong>Diversos procedimentos</strong>
          </article>
          <article>
            <span></span>
            <strong>Planejamento individualizado</strong>
          </article>
          <article>
            <span></span>
            <strong>Estetica e funcao</strong>
          </article>
          <article>
            <span></span>
            <strong>Seguranca em cada etapa</strong>
          </article>
        </div>
      </div>

      <div class="about-image-frame">
        <div class="about-image">
          <img
            src="./assets/images/clinic-room-real.png"
            alt="Consultorio odontologico moderno e iluminado"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  `;
}
