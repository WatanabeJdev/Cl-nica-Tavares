export function Hero() {
  return `
    <section class="hero reveal" id="inicio" aria-labelledby="hero-title">
      <img class="hero-clinic-bg" src="./public/clinica/recep%C3%A7%C3%A3o.png" alt="" aria-hidden="true" loading="eager" decoding="async" />
      <div class="hero-overlay"></div>
      <div class="hero-glow hero-glow-left" aria-hidden="true"></div>
      <div class="hero-glow hero-glow-right" aria-hidden="true"></div>
      <div class="hero-tooth hero-tooth-6" data-tooth-id="1" aria-hidden="true">
        <img src="./public/logo/dente1.png" alt="" loading="eager" decoding="async" />
      </div>
      <div class="hero-tooth hero-tooth-2" data-tooth-id="2" aria-hidden="true">
        <img src="./public/logo/dente2.png" alt="" loading="eager" decoding="async" />
      </div>
      <div class="hero-tooth hero-tooth-3" data-tooth-id="3" aria-hidden="true">
        <img src="./public/logo/dente3.png" alt="" loading="eager" decoding="async" />
      </div>
      <div class="hero-tooth hero-tooth-4" data-tooth-id="4" aria-hidden="true">
        <img src="./public/logo/dente4.png" alt="" loading="eager" decoding="async" />
      </div>
      <div class="hero-tooth hero-tooth-5" data-tooth-id="5" aria-hidden="true">
        <img src="./public/logo/dente5.png" alt="" loading="eager" decoding="async" />
      </div>
      <div class="hero-tooth hero-tooth-1" data-tooth-id="6" aria-hidden="true">
        <img src="./public/logo/dente6.png" alt="" loading="eager" decoding="async" />
      </div>
      <div class="hero-shell">
        <div class="hero-content">
          <div class="hero-brand mobile-hero-brand" aria-label="Clinica Tavares" data-hero-brand>
            <img
              class="hero-logo-image"
              src="./public/logo/logo-clinica.png"
              alt="Logo da Clinica Tavares"
              loading="eager"
              decoding="async"
            />
            <span class="mobile-hero-brand-copy">
              <strong>Clinica Tavares</strong>
              <small>Medicina e Odontologia</small>
            </span>
          </div>

          <div class="hero-text-wrapper">
            <h1 id="hero-title" class="hero-title hero-seq hero-seq-2">
              <span class="hero-title-line" data-hero-line="intro">
                <span class="hero-type hero-type-line-1" data-hero-type data-text="A arte de"></span>
              </span>
              <span class="hero-title-line" data-hero-line="focus">
                <span class="hero-title-shine" data-hero-focus>transformar</span>
              </span>
              <span class="hero-title-line" data-hero-line="outro">
                <span class="hero-type hero-type-line-2" data-hero-type data-text="sorrisos com precisão"></span>
              </span>
            </h1>
          </div>

          <div class="hero-actions hero-seq hero-seq-3" aria-label="Acoes principais" data-hero-actions>
            <a class="button hero-cta-primary" href="#contato">
              <span>Agendar avaliacao</span>
              <span class="hero-cta-arrow" aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <p class="hero-proof" data-hero-proof>&#11088; 5.0 no Google &bull; +1.000 pacientes atendidos</p>
        </div>

        <div class="hero-photo-wrap hero-seq hero-seq-4" data-hero-photo-wrap>
          <img
            class="hero-photo"
            src="./public/equipe/dra-denize-tavares-recorte.png"
            alt="Dra. Denize Tavares"
            loading="eager"
            decoding="async"
            fetchpriority="high"
          />
        </div>
      </div>
    </section>
  `;
}

export function initializeHeroInteractions() {
  const hero = document.querySelector(".hero");
  const teeth = Array.from(document.querySelectorAll(".hero-tooth"));
  const storageKey = "hero-tooth-layout-mobile-v4";
  const introLine = hero?.querySelector('[data-hero-line="intro"]');
  const focusLine = hero?.querySelector('[data-hero-line="focus"]');
  const outroLine = hero?.querySelector('[data-hero-line="outro"]');
  const introType = hero?.querySelector(".hero-type-line-1");
  const outroType = hero?.querySelector(".hero-type-line-2");
  const focusWord = hero?.querySelector("[data-hero-focus]");
  const heroBrand = hero?.querySelector("[data-hero-brand]");
  const heroActions = hero?.querySelector("[data-hero-actions]");
  const heroProof = hero?.querySelector("[data-hero-proof]");

  if (!hero || teeth.length === 0) {
    return;
  }

  localStorage.removeItem("hero-tooth-layout-v2");
  const editableStates = new Map();

  const getRotationFromMatrix = (transformValue) => {
    if (!transformValue || transformValue === "none") {
      return 0;
    }

    const matrix = new DOMMatrixReadOnly(transformValue);
    return Math.round(Math.atan2(matrix.b, matrix.a) * (180 / Math.PI) * 10) / 10;
  };

  const applyToothState = (tooth, state) => {
    tooth.style.left = `${state.leftPct}%`;
    tooth.style.top = `${state.topPct}%`;
    tooth.style.right = "auto";
    tooth.style.bottom = "auto";
    tooth.style.width = `${state.widthPx}px`;
    tooth.style.transform = `rotate(${state.rotationDeg}deg)`;
    editableStates.set(tooth, { ...state });
  };

  const captureEditableBaseline = () => {
    const heroRect = hero.getBoundingClientRect();

    teeth.forEach((tooth) => {
      const rect = tooth.getBoundingClientRect();
      const computedStyle = window.getComputedStyle(tooth);
      const state = {
        leftPct: ((rect.left - heroRect.left) / heroRect.width) * 100,
        topPct: ((rect.top - heroRect.top) / heroRect.height) * 100,
        widthPx: rect.width,
        rotationDeg: getRotationFromMatrix(computedStyle.transform),
      };

      applyToothState(tooth, state);

      if (!tooth.dataset.toothOriginal) {
        tooth.dataset.toothOriginal = JSON.stringify(state);
      }
    });
  };

  captureEditableBaseline();

  const restoreSavedLayout = () => {
    if (!window.matchMedia("(max-width: 640px)").matches) {
      return;
    }

    let savedLayout = null;

    try {
      savedLayout = JSON.parse(localStorage.getItem(storageKey) || "null");
    } catch {
      savedLayout = null;
    }

    if (!savedLayout) {
      return;
    }

    teeth.forEach((tooth) => {
      const id = tooth.dataset.toothId;
      const savedState = id ? savedLayout[id] : null;

      if (savedState) {
        applyToothState(tooth, savedState);
      }
    });
  };

  restoreSavedLayout();

  if (!introLine || !focusLine || !outroLine || !introType || !outroType || !focusWord || !heroActions || !heroProof) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  const typeText = async (element, text, speedRange, showCursor = false) => {
    element.textContent = "";
    element.parentElement?.classList.add("is-visible");

    if (showCursor) {
      element.classList.add("is-typing");
    }

    for (const character of text) {
      element.textContent += character;
      const step = Math.floor(Math.random() * (speedRange.max - speedRange.min + 1)) + speedRange.min;
      await wait(step);
    }

    if (showCursor) {
      element.classList.remove("is-typing");
      element.classList.add("has-finished");
    }
  };

  const playHeroTitleSequence = async () => {
    if (hero.dataset.heroAnimated === "true") {
      return;
    }

    hero.dataset.heroAnimated = "true";

    const introText = introType.dataset.text || "A arte de";
    const outroText = outroType.dataset.text || "sorrisos com precisão";

    heroBrand?.classList.remove("is-visible");
    heroActions.classList.remove("is-visible");
    heroProof.classList.remove("is-visible");
    introType.textContent = "";
    outroType.textContent = "";
    introLine.classList.remove("is-visible");
    focusLine.classList.remove("is-visible");
    outroLine.classList.remove("is-visible");
    focusWord.classList.remove("is-visible");
    introType.classList.remove("is-typing", "has-finished");
    outroType.classList.remove("is-typing", "has-finished");

    if (prefersReducedMotion) {
      heroBrand?.classList.add("is-visible");
      introLine.classList.add("is-visible");
      focusLine.classList.add("is-visible");
      outroLine.classList.add("is-visible");
      focusWord.classList.add("is-visible");
      introType.textContent = introText;
      outroType.textContent = outroText;
      heroActions.classList.add("is-visible");
      heroProof.classList.add("is-visible");
      return;
    }

    heroBrand?.classList.add("is-visible");
    await wait(220);
    await typeText(introType, introText, { min: 55, max: 90 }, true);
    await wait(420);

    focusLine.classList.add("is-visible");
    focusWord.classList.add("is-visible");
    await wait(520);

    await typeText(outroType, outroText, { min: 48, max: 84 }, true);
    await wait(160);
    heroActions.classList.add("is-visible");
    heroProof.classList.add("is-visible");
  };

  playHeroTitleSequence();
}
