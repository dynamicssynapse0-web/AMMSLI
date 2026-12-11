import { renderPage } from "./layout.js";

export const members = [
  "TCHOUGWA Armand",
  "YOUMBI Rigobert",
  "NGUIDJOL Cyrille Pollen",
  "LEUNKWA Théodore",
  "DOUHO FENGUE Calvin",
  "SIEWE Stéphane Aimé",
  "BOLOMICK Christian",
  "BESSALA Diane",
  "KEMMEUGNE Judith Laure",
  "FEKAM Thérèse",
  "MOUSSA Amat",
  "MOUYEBE Henri",
  "MABU MABU Mathias",
  "TAMULA Ernest",
  "NJONGANG FANKOU Didier",
  "WANDJI Guy Armand",
  "PANKEU NANA Alexis Aimé",
  "TCHOUTA YAO Odile",
  "WADO Jean",
  "DJIOKOU Narcisse Bienvenu",
  "MBESSALA Diane",
  "MBALLA MENGUE Julienne Eve",
  "MBETYANDI ABA Mouhamed",
  "PATCHAGA Clovis",
  "KEPTCHOUANG Mathurin",
  "NJIEUK Romain",
  "NGANDJEU Jules",
  "TCHOUANKEP Olivier William",
  "ATENCHONG Jean Jacques",
  "FABO Beatrice",
  "MBOUOBOUO Yagouba",
  "NGONO NDZIE Bernadette",
  "JUMMIGNE Justin",
  "BOLEHEKEN TOKET Rodrigue",
  "BAKOURI Paul David",
  "PANGOU TCHOKENDJEU Ariel Sila",
  "NZONG Ernest",
  "AYISSI Marie Joseph",
  "NJANTOU William",
  "ATANGA EBOA Simon Pierre",
  "BELLA Lucie Clarice",
  "NDIBA ETOGUE Armel",
  "NKAMJOUOPAM Zakarie",
];

export const bureau = [
  ["Président", "TCHOUGWA Armand (Malitoli)"],
  ["1er Vice-Président", "MOUYEBE Henri (Ngando Pickett)"],
  ["2e Vice-Président", "MOUSSA Amat (Koulibali)"],
  ["3e Vice-Président", "YOUMBI Rigobert (ZOMO)"],
  ["Secrétaire Général", "NGUIDJOL Cyrille Pollen"],
  ["Secrétaire Adjoint", "NGANDJEU Jules"],
  ["Trésorier Général", "TAMULA Ernest (Papa Lions)"],
  ["Trésorier Adjoint", "MBALLA MENGUE Julienne Eve"],
  ["Commissaire aux Comptes", "LEUNKWA Théodore"],
  ["Commissaire Adjoint aux Comptes", "NJONGANG FANKOU Didier"],
  ["Chef d'Animation", "WANDJI Guy Armand"],
  ["Censeur", "DOUHO FENGUE Calvin"],
  ["Intendant", "FOKO NDEUGUE Nelly Edwige"],
  ["Délégué à la Communication", "LINDJECK Fils"],
  ["Conseiller Spécial", "NKOUANDOU MOUNTOUMJOU Eric Moïse"],
  ["Responsable du Transport et de la Logistique", "TSALA MVOMO Désiré"],
];

export const objectives = [
  "Soutenir les équipes sportives camerounaises dans les compétitions nationales et internationales",
  "Renforcer les liens entre les mascottes, les animateurs, les joueurs, les supporters, le public sportif et les pouvoirs publics",
  "Promouvoir le patriotisme, le civisme et l'amour pour le drapeau camerounais",
  "Collaborer avec les sponsors, mécènes, parrains, personnes de bonne volonté, associations sœurs et pouvoirs publics",
  "Promouvoir des partenariats avec les fédérations sportives",
  "Mobiliser, sensibiliser et encourager le public camerounais à supporter ses équipes",
  "Lutter contre les actes de vandalisme dans les aires de jeux et les stades",
];

export function homePage() {
  return renderPage({
    title: "Accueil",
    active: "accueil",
    description:
      "AMMSLI - Association des supporters, mascottes et animateurs des Lions Indomptables et des équipes sportives camerounaises.",
    content: `
      <section class="hero">
        <div class="hero-background" aria-hidden="true"></div>
        <div class="container hero-grid">
          <div class="hero-copy reveal">
            <p class="eyebrow">Site officiel · Cameroun · Partout dans le monde</p>
            <h1>Bienvenue sur le site officiel de l'AMMSLI.</h1>
            <p class="hero-text">
              L'association des supporters, mascottes et animateurs qui portent
              les Lions Indomptables et toutes les équipes sportives camerounaises,
              au Cameroun et partout dans le monde.
            </p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="/adhesion">Devenir Membre</a>
              <a class="btn btn-accent-red" href="/membres#bureau-executif">Voir le Bureau</a>
              <a class="btn btn-accent-yellow" href="/contact">Nous Contacter</a>
            </div>
            <div class="hero-meta">
              <p><strong>Autorisation :</strong> 000487 / RDA / J06 / BAPP du 13 Mai 2016, Yaoundé</p>
              <p><strong>Siège :</strong> Yaoundé - Cameroun</p>
            </div>
          </div>

          <div class="hero-visual reveal" aria-label="Décor Cameroun et mascottes">
            <svg class="cameroon-flag flag-float" viewBox="0 0 120 80" role="img" aria-label="Drapeau du Cameroun">
              <rect width="40" height="80" x="0" y="0" fill="#007a5e"></rect>
              <rect width="40" height="80" x="40" y="0" fill="#ce1126"></rect>
              <rect width="40" height="80" x="80" y="0" fill="#fcd116"></rect>
              <polygon
                points="60 18 64.7 32.3 79.6 32.3 67.6 41.1 72.3 55.5 60 46.7 47.7 55.5 52.4 41.1 40.4 32.3 55.3 32.3"
                fill="#fcd116"
              ></polygon>
            </svg>
            <div class="mascotte-panel">
              <div class="photo-slot photo-slot-large">
                <span class="photo-icon" aria-hidden="true">📸</span>
                <strong>Photos des mascottes</strong>
                <small>Emplacements prêts pour les images AMMSLI / EMG</small>
              </div>
              <p class="mascotte-caption">
                Lions Indomptables · Toutes les équipes sportives camerounaises
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="section accent-section">
        <div class="container">
          <p class="section-kicker">Ensemble</p>
          <h2>Tous pour un, un pour tous</h2>
          <div class="cards-grid cards-3">
            <article class="card reveal">
              <span class="card-icon" aria-hidden="true">🎺</span>
              <h3>Animateurs</h3>
              <p>Mobiliser le public, porter les couleurs et valoriser les équipes camerounaises.</p>
            </article>
            <article class="card reveal">
              <span class="card-icon" aria-hidden="true">🦁</span>
              <h3>Mascottes</h3>
              <p>Animer les matchs, les événements et les moments patriotiques avec énergie.</p>
            </article>
            <article class="card reveal">
              <span class="card-icon" aria-hidden="true">🇨🇲</span>
              <h3>Supporters</h3>
              <p>Soutenir les Lions Indomptables et toutes les équipes sportives, au Cameroun et dans le monde.</p>
            </article>
          </div>
        </div>
      </section>
    `,
  });
}

export function quiSommesNousPage() {
  return renderPage({
    title: "Qui Sommes-Nous ?",
    active: "qui-sommes-nous",
    content: `
      <section class="page-hero">
        <div class="container">
          <p class="section-kicker">Notre association</p>
          <h1>Qui Sommes-Nous ?</h1>
        </div>
      </section>

      <section class="section">
        <div class="container content-narrow reveal">
          <p class="lead">
            L'AMMSLI est une association légalement déclarée à la Préfecture de
            Yaoundé, conformément à la Loi n°90/053 du 19 décembre 1990 sur la
            liberté d'association.
          </p>

          <h2>Nos objectifs</h2>
          <ul class="objective-list">
            ${objectives.map((objective) => `<li>${objective}</li>`).join("")}
          </ul>
        </div>
      </section>
    `,
  });
}

function renderBureauCards() {
  return bureau
    .map(
      ([role, name], index) => `
        <article class="bureau-card reveal${index === 0 ? " bureau-card-president" : ""}">
          <span class="number-badge">${String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>${role}</h3>
            <p>${name}</p>
          </div>
        </article>`
    )
    .join("");
}

export function membresPage() {
  return renderPage({
    title: "Liste des Membres",
    active: "membres",
    content: `
      <section class="page-hero">
        <div class="container">
          <p class="section-kicker">Ensemble</p>
          <h1>Liste des Membres</h1>
          <p>
            Le Bureau Exécutif et la liste complète des membres AMMSLI,
            réunis sur une seule page.
          </p>
        </div>
      </section>

      <section id="bureau-executif" class="section section-alt bureau-section">
        <div class="container">
          <div class="section-heading reveal">
            <p class="section-kicker">Organisation</p>
            <h2>Bureau Exécutif</h2>
            <p>Les responsables qui pilotent l'AMMSLI.</p>
          </div>

          <div class="members-stats reveal" aria-label="Résumé">
            <details class="stat-card">
              <summary>
                <strong>${bureau.length}</strong>
                <span>responsables du Bureau</span>
                <span class="stat-chevron" aria-hidden="true">⌄</span>
              </summary>
              <div class="stat-panel">
                <ul class="stat-panel-list">
                  ${bureau
                    .map(
                      ([role, name]) => `
                        <li>
                          <strong>${role}</strong>
                          <span>${name}</span>
                        </li>`
                    )
                    .join("")}
                </ul>
              </div>
            </details>

            <details class="stat-card">
              <summary>
                <strong>${members.length}</strong>
                <span>membres listés</span>
                <span class="stat-chevron" aria-hidden="true">⌄</span>
              </summary>
              <div class="stat-panel">
                <ol class="stat-panel-list stat-panel-members">
                  ${members.map((member) => `<li><span>${member}</span></li>`).join("")}
                </ol>
              </div>
            </details>
          </div>

          <div class="bureau-list">
            ${renderBureauCards()}
          </div>
        </div>
      </section>

      <section id="liste-membres" class="section">
        <div class="container">
          <div class="section-heading reveal">
            <p class="section-kicker">Annuaire</p>
            <h2>Tous les membres</h2>
            <p>${members.length} membres listés dans le document de conception AMMSLI.</p>
          </div>

          <ol class="members-grid">
            ${members
              .map(
                (member, index) => `
                  <li class="member-card reveal">
                    <span class="member-number">${index + 1}</span>
                    <span class="member-name">${member}</span>
                  </li>`
              )
              .join("")}
          </ol>
        </div>
      </section>
    `,
  });
}

export function actualitesPage() {
  return renderPage({
    title: "Actualités",
    active: "actualites",
    content: `
      <section class="page-hero">
        <div class="container">
          <p class="section-kicker">Vie de l'association</p>
          <h1>Actualités</h1>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="empty-state reveal">
            <span aria-hidden="true">📣</span>
            <h2>Les prochaines actualités seront publiées ici.</h2>
            <p>Aucun contenu détaillé n'a encore été fourni pour cette page.</p>
          </div>
        </div>
      </section>
    `,
  });
}

export function galeriePage() {
  return renderPage({
    title: "Galerie",
    active: "galerie",
    content: `
      <section class="page-hero">
        <div class="container">
          <p class="section-kicker">Photos &amp; vidéos</p>
          <h1>Galerie</h1>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <p class="lead muted">Emplacements prêts pour les photos des mascottes, animateurs, supporters, équipes, événements et drapeaux.</p>
          <div class="gallery-grid">
            ${[
              "Photos des mascottes",
              "Animateurs",
              "Supporters",
              "Lions Indomptables",
              "Équipes sportives camerounaises",
              "Drapeaux",
              "Événements",
              "Partenaires",
            ]
              .map(
                (item) => `
                  <figure class="gallery-item reveal">
                    <div class="photo-slot"><span aria-hidden="true">📷</span></div>
                    <figcaption>${item}</figcaption>
                  </figure>`
              )
              .join("")}
          </div>
          <p class="muted gallery-note">
            Photos et images : © AMMSLI / ETOILELOR MANAGEMENT GROUP - EMG - Tous droits réservés.
          </p>
        </div>
      </section>
    `,
  });
}

export function adhesionPage() {
  return renderPage({
    title: "Adhésion en Ligne",
    active: "adhesion",
    content: `
      <section class="section adhesion-section">
        <div class="container adhesion-two-cards">
          <form id="adhesion-form" class="adhesion-form reveal" novalidate>
            <h1 class="card-title">Adhésion en Ligne</h1>
            <div class="form-grid">
              <label>
                Nom
                <input type="text" name="nom" autocomplete="family-name" required />
              </label>
              <label>
                Prénom
                <input type="text" name="prenom" autocomplete="given-name" required />
              </label>
              <label>
                Ville
                <input type="text" name="ville" autocomplete="address-level2" required />
              </label>
              <label>
                Pays
                <input type="text" name="pays" autocomplete="country-name" required />
              </label>
              <label>
                Téléphone / WhatsApp
                <input type="tel" name="telephone_whatsapp" autocomplete="tel" />
              </label>
              <label>
                Email
                <input type="email" name="email" autocomplete="email" />
              </label>
              <label class="form-full">
                Surnom de supporter
                <input type="text" name="surnom_supporter" />
              </label>
              <label class="form-full">
                Sports préférés
                <input type="text" name="sports_preferes" placeholder="Football, basketball, athlétisme..." />
              </label>
            </div>

            <button class="btn btn-primary" type="submit">Envoyer ma demande</button>
            <p id="adhesion-message" class="form-message" role="status" aria-live="polite"></p>
          </form>

          <aside class="contact-card reveal">
            <h2 class="card-title">Contact</h2>
            <p>
              <strong>Email officiel :</strong>
              <a href="mailto:ammsli2016@gmail.com">ammsli2016@gmail.com</a>
            </p>
            <p><strong>Facebook :</strong> mascotte du Cameroun</p>
            <p><strong>Siège :</strong> Yaoundé - Cameroun</p>

            <div class="card-divider"></div>

            <h3>Droits &amp; images</h3>
            <p>
              <strong>Représentation exclusive et Gestionnaire des droits d'auteur et d'images :</strong>
              ETOILELOR MANAGEMENT GROUP - EMG
            </p>
            <p>
              <strong>Tel :</strong>
              <a href="tel:+237674470205">+237 674470205</a>
            </p>

            <p class="response-time">Nous répondons entre 24h - 48h jours ouvrables</p>
          </aside>
        </div>
      </section>
    `,
  });
}

export function contactPage() {
  return renderPage({
    title: "Contact",
    active: "contact",
    content: `
      <section class="page-hero">
        <div class="container">
          <p class="section-kicker">Parlons ensemble</p>
          <h1>Contact</h1>
        </div>
      </section>

      <section class="section">
        <div class="container contact-grid">
          <article class="contact-card reveal">
            <h2>Coordonnées officielles</h2>
            <p>
              <strong>Email officiel :</strong>
              <a href="mailto:ammsli2016@gmail.com">ammsli2016@gmail.com</a>
            </p>
            <p><strong>Facebook :</strong> mascotte du Cameroun</p>
            <p><strong>Siège :</strong> Yaoundé - Cameroun</p>
            <a class="btn btn-primary" href="mailto:ammsli2016@gmail.com">Écrire un email</a>
          </article>

          <article class="contact-card reveal">
            <h2>Représentation &amp; droits d'images</h2>
            <p>
              <strong>Représentation exclusive et Gestionnaire des droits d'auteur et d'images :</strong>
              ETOILELOR MANAGEMENT GROUP - EMG
            </p>
            <p>
              <strong>Tel :</strong>
              <a href="tel:+237674470205">+237 674470205</a>
            </p>
            <p>
              Photos et images : © AMMSLI / ETOILELOR MANAGEMENT GROUP - EMG -
              Tous droits réservés.
            </p>
          </article>
        </div>
      </section>
    `,
  });
}
