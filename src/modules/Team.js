const team = [
  {
    name: "Dra. Denize Tavares",
    role: "Odontologia",
    image: "./public/equipe/dra-denize-tavares.png",
  },
  {
    name: "Dra. Nome Sobrenome",
    role: "Estetica e odontologia digital",
    image: "./assets/images/team-doctor-2-real.png",
  },
  {
    name: "Dr. Nome Sobrenome",
    role: "Ortodontia e harmonizacao do sorriso",
    image: "./assets/images/team-doctor-3-real.png",
  },
];

export function Team() {
  return `
    <section class="section team reveal" id="equipe" aria-labelledby="team-title">
      <div class="section-heading">
        <p class="eyebrow">Equipe</p>
        <h2 id="team-title">Profissionais que unem tecnica, arte e acolhimento.</h2>
      </div>

      <div class="team-grid">
        ${team
          .map(
            (person) => `
              <article class="team-card">
                <img src="${person.image}" alt="${person.name}" loading="lazy" decoding="async" />
                <div>
                  <h3>${person.name}</h3>
                  <p>${person.role}</p>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}
