export function Location() {
  return `
    <section class="location reveal" id="localizacao" aria-labelledby="location-title">
      <div class="location-header">
        <span class="location-badge">Clinica Tavares</span>
      </div>

      <div class="location-copy">
        <div class="location-map-frame">
          <iframe
            class="location-map"
            title="Mapa da Clinica Tavares"
            src="https://www.google.com/maps?q=https%3A%2F%2Fmaps.app.goo.gl%2FdGXyFjLanh8Xr8RN9&z=17&output=embed"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        <a
          class="button location-map-button"
          href="https://maps.app.goo.gl/dGXyFjLanh8Xr8RN9"
          target="_blank"
          rel="noreferrer"
        >
          Ver localizacao
        </a>
      </div>

      <div class="location-visual">
        <div class="location-photo-frame">
          <img
            class="location-photo"
            src="./public/clinica/fachada-clinica.png"
            alt="Fachada da Clinica Tavares"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div class="location-note">
        <p>
          Uma localizacao pensada para facilitar sua rotina, com acesso simples e estrutura
          preparada para receber voce com seguranca e tranquilidade.
        </p>
      </div>
    </section>
  `;
}
