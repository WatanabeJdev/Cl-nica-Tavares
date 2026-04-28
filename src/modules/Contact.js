export function Contact() {
  return `
    <section class="contact-showcase reveal" id="contato" aria-labelledby="contact-title">
      <div class="contact-showcase-inner">
        <div class="contact-brand-column">
          <a class="brand brand-clinic" href="#inicio" aria-label="Clinica Tavares">
            <img
              class="brand-logo-image"
              src="./public/logo/logo-clinica.png"
              alt="Logo da Clinica Tavares"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';"
            />
            <span class="brand-mark">CT</span>
            <span>
              <strong>Clinica Tavares</strong>
              <small>Medicina & odontologia</small>
            </span>
          </a>

          <div class="contact-address">
            <h2 id="contact-title">Contato</h2>
            <p>Clinica Tavares</p>
            <p>Atendimento em medicina e odontologia</p>
          </div>
        </div>

        <div class="contact-info-column">
          <p class="eyebrow">Fale conosco</p>
          <div class="contact-info-item">
            <strong>(64) 99331-4397</strong>
            <span>WhatsApp</span>
          </div>
          <div class="contact-info-item">
            <strong>Segunda a Sexta</strong>
            <span>Das 08:00 as 18:00</span>
          </div>
        </div>

        <div class="contact-cards-column">
          <a
            class="contact-side-card contact-side-card-primary"
            href="https://www.instagram.com/clinica_tavares_/"
            target="_blank"
            rel="noreferrer"
          >
            <span class="contact-card-icon">◎</span>
            <div>
              <small>Nos siga no</small>
              <strong>Instagram</strong>
              <span class="contact-handle">@clinica_tavares_</span>
            </div>
          </a>

          <div class="contact-side-card">
            <span class="contact-card-icon">★</span>
            <div>
              <strong>Google Reviews</strong>
              <span>Avaliacoes da clinica</span>
            </div>
            <b>4.9</b>
          </div>

          <div class="contact-side-card">
            <span class="contact-card-icon">✓</span>
            <div>
              <strong>Site seguro</strong>
              <span>Navegacao protegida</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
