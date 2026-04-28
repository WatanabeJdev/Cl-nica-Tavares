const comparisons = [
  {
    title: "Estetica dental",
    procedure: "Lentes de contato em porcelana",
    before: "./assets/images/smile-before-real.png",
    after: "./assets/images/smile-after-real.png",
  },
  {
    title: "Reabilitacao oral",
    procedure: "Reabilitacao estetica do sorriso",
    before: "./assets/images/smile-before-real.png",
    after: "./assets/images/smile-after-real.png",
  },
];

export function BeforeAfter() {
  return `
    <section class="section before-after reveal" id="antes-depois" aria-labelledby="before-after-title">
      <div class="before-after-intro">
        <span class="before-after-badge">Excelencia clinica</span>
        <h2 id="before-after-title">
          A arte de revelar a sua
          <span>melhor versao</span>
        </h2>
        <p>
          Resultados que unem planejamento, sensibilidade estetica e cuidado individualizado
          para transformar o sorriso com naturalidade.
        </p>
      </div>

      <div class="comparison-grid">
        ${comparisons
          .map(
            (item) => `
              <article class="comparison-card" data-comparison style="--position: 50%;">
                <div class="comparison-media">
                  <img
                    class="comparison-image"
                    src="${item.after}"
                    alt="${item.title} depois"
                    loading="lazy"
                    decoding="async"
                  />
                  <div class="comparison-before">
                    <img
                      class="comparison-image"
                      src="${item.before}"
                      alt="${item.title} antes"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span class="comparison-label comparison-label-before">Antes</span>
                  <span class="comparison-label comparison-label-after">Depois</span>
                  <span class="comparison-procedure">${item.procedure}</span>
                  <button class="comparison-handle" type="button" aria-label="Arrastar comparacao de ${item.title}">
                    <span></span>
                  </button>
                </div>
                <div class="comparison-copy">
                  <h3>${item.title}</h3>
                  <p>Arraste para visualizar a transicao do planejamento ao resultado.</p>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

export function initializeBeforeAfter() {
  document.querySelectorAll("[data-comparison]").forEach((comparison) => {
    const media = comparison.querySelector(".comparison-media");
    let isDragging = false;

    function updatePosition(clientX) {
      const rect = media.getBoundingClientRect();
      const percent = Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 0), 100);
      comparison.style.setProperty("--position", `${percent}%`);
    }

    media.addEventListener("pointerdown", (event) => {
      media.setPointerCapture(event.pointerId);
      comparison.classList.add("is-dragging");
      isDragging = true;
      updatePosition(event.clientX);
    });

    media.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      updatePosition(event.clientX);
    });

    media.addEventListener("pointerup", () => {
      comparison.classList.remove("is-dragging");
      isDragging = false;
    });

    media.addEventListener("pointercancel", () => {
      comparison.classList.remove("is-dragging");
      isDragging = false;
    });

    media.addEventListener("click", (event) => {
      if (isDragging) return;
      updatePosition(event.clientX);
    });
  });
}
