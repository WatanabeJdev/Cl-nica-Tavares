const gallery = [
  "./assets/images/clinic-room-real.png",
  "./assets/images/technology-real.png",
  "./assets/images/hero-clinic-real.png",
  "./assets/images/smile-natural-real.png",
];

export function Gallery() {
  return `
    <section class="section gallery reveal" aria-labelledby="gallery-title">
      <div class="section-heading split-heading">
        <div>
          <p class="eyebrow">Ambiente</p>
          <h2 id="gallery-title">Estrutura pensada para receber com calma e seguranca.</h2>
        </div>
        <p>Use esta area para fotos reais da recepcao, consultorios, sala de espera e equipe.</p>
      </div>

      <div class="gallery-grid">
        ${gallery.map((image, index) => `<img src="${image}" alt="Ambiente da clinica ${index + 1}" />`).join("")}
      </div>
    </section>
  `;
}
