const menuLinks = [
  ["#inicio", "Inicio"],
  ["#tratamentos", "Servicos"],
  ["#antes-depois", "Resultados"],
  ["#contato", "Contato"],
];

const highlights = [
  "Odontologia especializada",
  "Medicina e odontologia",
  "Atendimento humanizado",
  "Tecnologia e precisao",
  "Estetica do sorriso",
  "Planejamento individualizado",
  "Conforto em cada etapa",
  "Clinica integrada",
  "Resultados naturais",
  "Cuidado com precisao",
];

export function Header() {
  return `
    <header class="site-header">
      <nav class="nav-shell nav-shell-main" aria-label="Navegacao principal">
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
            <small>Medicina e Odontologia</small>
          </span>
        </a>

        <div class="header-contact-strip" aria-label="Acoes do cabecalho">
          <a class="button button-primary button-small" href="#contato">Agendar consulta</a>
          <div class="top-social" aria-label="Redes e busca">
            <a
              href="https://www.instagram.com/clinica_tavares_/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram da Clinica Tavares"
              class="top-icon-link top-instagram-link"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm5.25-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25Z"/>
              </svg>
            </a>
          </div>
        </div>

        <button class="menu-button" type="button" aria-label="Abrir menu" data-menu-open>Menu</button>
      </nav>

      <div class="header-topline">
        <div class="header-topline-inner">
          <nav class="top-nav" aria-label="Navegacao rapida">
            ${menuLinks.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}
          </nav>
        </div>
      </div>

      <div class="feature-strip" aria-label="Diferenciais da clinica">
        <div class="feature-track">
          ${[...highlights, ...highlights].map((item) => `<span>${item}</span>`).join("")}
        </div>
      </div>
    </header>

    <aside class="menu-drawer" aria-hidden="true" data-menu-drawer>
      <button class="drawer-close" type="button" aria-label="Fechar menu" data-menu-close>Fechar</button>
      <nav aria-label="Menu completo">
        <a href="#inicio">Inicio</a>
        <a href="#experiencia">Servicos</a>
        <a href="#tratamentos">Tratamentos</a>
        <a href="#especialidades">Especialidades</a>
        <a href="#tecnologia">Tecnologia</a>
        <a href="#antes-depois">Antes e depois</a>
        <a href="#duvidas">Duvidas</a>
        <a href="#localizacao">Localizacao</a>
        <a href="#contato">Agendamento</a>
      </nav>
      <p>Atendimento com planejamento, precisao e cuidado em cada etapa.</p>
    </aside>
    <div class="drawer-backdrop" data-menu-close></div>
  `;
}

export function initializeHeader() {
  const drawer = document.querySelector("[data-menu-drawer]");
  const openButton = document.querySelector("[data-menu-open]");
  const closeButtons = document.querySelectorAll("[data-menu-close]");
  const header = document.querySelector(".site-header");
  const hero = document.querySelector("#inicio");
  const getScrollY = () => window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
  let lastScrollY = getScrollY();
  let hasLeftHero = false;
  let ticking = false;

  function setMenu(open) {
    document.body.classList.toggle("menu-is-open", open);
    drawer?.setAttribute("aria-hidden", String(!open));
  }

  function syncHeaderState() {
    const currentScrollY = getScrollY();
    const isScrolled = currentScrollY > 24;
    const heroTop = hero?.getBoundingClientRect().top ?? 0;
    const isScrollingDown = currentScrollY > lastScrollY;
    const isScrollingUp = currentScrollY < lastScrollY;
    const hasReturnedToHero = hasLeftHero && heroTop >= -24;
    let headerHidden = header?.classList.contains("is-hidden") ?? false;

    if (currentScrollY <= 24) {
      headerHidden = false;
    } else if (isScrollingDown) {
      hasLeftHero = true;
      headerHidden = true;
    } else if (isScrollingUp) {
      headerHidden = false;
    }

    header?.classList.toggle("is-scrolled", isScrolled);
    header?.classList.toggle("is-hidden", headerHidden);
    header?.classList.toggle("is-feature-visible", hasReturnedToHero);

    lastScrollY = currentScrollY;
    ticking = false;
  }

  function requestHeaderSync() {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(syncHeaderState);
  }

  openButton?.addEventListener("click", () => setMenu(true));
  closeButtons.forEach((button) => button.addEventListener("click", () => setMenu(false)));
  drawer?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

  syncHeaderState();
  window.addEventListener("scroll", requestHeaderSync, { passive: true });
  window.addEventListener("touchmove", requestHeaderSync, { passive: true });
  window.addEventListener("wheel", requestHeaderSync, { passive: true });
}
