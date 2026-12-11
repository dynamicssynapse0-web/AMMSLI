import { renderPage } from "./layout.js";

function renderChoiceHeading() {
  return `<h3 class="pricing-choice-heading">Choisissez votre formule</h3>`;
}

function renderOffers(offers, className = "") {
  return `
    <ul class="pricing-list${className ? ` ${className}` : ""}">
      ${offers
        .map(
          ([label, value]) => `
            <li><span>${label}</span><strong>${value}</strong></li>`
        )
        .join("")}
    </ul>`;
}

export function grilleTarifsPageFinal() {
  const content = `
    <section id="partie-4" class="section section-alt pricing-summary" aria-labelledby="partie-4-title">
      <div class="container">
        <div class="section-heading">
          <p class="section-kicker">Synthèse</p>
          <h1 id="partie-4-title">PARTIE 4 : TARIF</h1>
        </div>

        <div class="pricing-summary-grid">
          <article class="card pricing-card pricing-card-photos">
            <span class="pricing-badge">Photos</span>
            ${renderChoiceHeading()}
            ${renderOffers(
              [
                ["1 photo", "5 000 FCFA"],
                ["Pack 5", "20 000 FCFA"],
                ["Pack 10", "35 000 FCFA"],
                ["Poster", "20 000 FCFA"],
                ["Presse", "25 000 FCFA"],
              ],
              "pricing-list-photos"
            )}
            <p class="pricing-choice-note">
              Pour souscrire, indiquez votre formule choisie :
              <strong>1 photo, Pack 5, Pack 10, Poster ou Presse.</strong>
            </p>
          </article>

          <article class="card pricing-card">
            <span class="pricing-badge">Vidéos</span>
            ${renderChoiceHeading()}
            ${renderOffers([
              ["Simple", "10 000 FCFA"],
              ["Premium", "25 000 FCFA"],
              ["Groupe", "50 000 FCFA"],
              ["Entreprise à partir de", "100 000 FCFA"],
            ])}
          </article>

          <article class="card pricing-card">
            <span class="pricing-badge">Club</span>
            ${renderChoiceHeading()}
            ${renderOffers([
              ["Supporter", "2 000 FCFA"],
              ["12e Homme", "5 000 FCFA"],
              ["Légende", "20 000 FCFA"],
              ["Entreprise à partir de", "100 000 FCFA"],
            ])}
          </article>

          <article class="card pricing-card">
            <span class="pricing-badge">Boutique</span>
            ${renderChoiceHeading()}
            ${renderOffers([
              ["T-shirt", "10 000 FCFA"],
              ["Casquette", "7 500 FCFA"],
              ["Écharpe", "5 000 FCFA"],
              ["Vuvuzela", "5 000 FCFA"],
              ["Bracelet", "2 000 FCFA"],
            ])}
          </article>

          <article class="card pricing-card">
            <span class="pricing-badge">Prestations</span>
            ${renderChoiceHeading()}
            ${renderOffers([
              ["Animation", "100 000 à 600 000 FCFA"],
              ["Exploitation image", "5 000 à 1 500 000 FCFA"],
              ["Affiche", "500 000 à 5 000 000 FCFA +"],
              ["Spot", "300 000 à 15 000 000 FCFA +"],
              ["Licences", "1 000 000 à 5 000 000 FCFA"],
            ])}
          </article>

          <article class="card pricing-card pricing-card-featured">
            <span class="pricing-badge pricing-badge-red">Répartition</span>
            ${renderChoiceHeading()}
            ${renderOffers([
              ["Mascotte", "50%"],
              ["EMG", "30%"],
              ["Autres administrateurs", "15%"],
              ["Caisse AMMSLI", "5%"],
            ])}
            <p class="pricing-small pricing-breakdown">
              Animation journée <strong class="price-chip">200 000 FCFA</strong> :
              Mascotte <strong class="price-chip">100 000 FCFA</strong> /
              EMG <strong class="price-chip">60 000 FCFA</strong> /
              Autres <strong class="price-chip">30 000 FCFA</strong> /
              Caisse <strong class="price-chip">10 000 FCFA</strong>
            </p>
          </article>

          <article class="card pricing-card">
            <span class="pricing-badge">Licences</span>
            ${renderChoiceHeading()}
            ${renderOffers([
              ["Marque", "2-5 M FCFA / an"],
              ["Film à partir de", "1 Million FCFA"],
            ])}
            <p class="pricing-small">
              <a href="tel:+237674470205">+237 674470205</a><br>
              <a href="mailto:ammsli2016@gmail.com">ammsli2016@gmail.com</a>
            </p>
          </article>
        </div>
      </div>
    </section>
  `;

  return renderPage({
    title: "Grille des tarifs",
    description: "AMMSLI - Synthèse tarifaire.",
    active: "grille-tarifs",
    content,
  });
}
