export const navItems = [
  { href: "/", label: "Accueil", key: "accueil" },
  { href: "/qui-sommes-nous", label: "Qui Sommes-Nous", key: "qui-sommes-nous" },
  { href: "/membres", label: "Membres", key: "membres" },
  { href: "/actualites", label: "Actualités", key: "actualites" },
  { href: "/galerie", label: "Galerie", key: "galerie" },
  { href: "/grille-des-tarifs", label: "Grille des tarifs", key: "grille-tarifs" },
  { href: "/adhesion", label: "Adhésion", key: "adhesion" },
  { href: "/contact", label: "Contact", key: "contact" },
];

export function renderPage({ title, description = "AMMSLI - Tous pour un, un pour tous", active = "", content }) {
  const nav = navItems
    .map(
      (item) => `
        <a class="nav-link${item.key === active ? " is-active" : ""}" href="${item.href}"${
          item.key === active ? ' aria-current="page"' : ""
        }>${item.label}</a>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title} - AMMSLI</title>
    <meta name="description" content="${description}" />
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body>
    <a class="skip-link" href="#contenu">Aller au contenu principal</a>

    <header class="site-header">
      <div class="tricolor-bar" aria-hidden="true"></div>
      <div class="container header-inner">
        <a class="logo" href="/" aria-label="AMMSLI - Accueil">
          <span class="logo-mark">AMMSLI</span>
          <span class="logo-slogan">Tous pour un, un pour tous</span>
        </a>

        <button
          class="nav-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="site-nav"
          aria-label="Ouvrir le menu"
        >
          <span></span><span></span><span></span>
        </button>

        <nav id="site-nav" class="nav" aria-label="Navigation principale">
          ${nav}
        </nav>
      </div>
    </header>

    <main id="contenu">
      ${content}
    </main>

    <footer class="site-footer">
      <div class="tricolor-bar" aria-hidden="true"></div>
      <div class="container footer-grid">
        <div class="footer-brand">
          <a class="logo logo-footer" href="/">
            <span class="logo-mark">AMMSLI</span>
            <span class="logo-slogan">Tous pour un, un pour tous</span>
          </a>
          <p>
            Association des supporters, mascottes et animateurs qui portent
            les Lions Indomptables et toutes les équipes sportives camerounaises.
          </p>
        </div>

        <div class="footer-contact">
          <h2>Contact</h2>
          <p>
            Email officiel :
            <a href="mailto:ammsli2016@gmail.com">ammsli2016@gmail.com</a>
          </p>
          <p>Facebook : mascotte du Cameroun</p>
          <p>Siège : Yaoundé - Cameroun</p>
        </div>

        <div class="footer-management">
          <h2>Droits &amp; images</h2>
          <p>
            Représentation exclusive et Gestionnaire des droits d'auteur et
            d'images : <strong>ETOILELOR MANAGEMENT GROUP - EMG</strong>
          </p>
          <p>
            Tel :
            <a href="tel:+237674470205">+237 674470205</a>
          </p>
        </div>
      </div>

      <div class="container footer-bottom">
        <p>© AMMSLI - Tous pour un, un pour tous - Yaoundé, Cameroun</p>
        <p>
          Photos et images : © AMMSLI / ETOILELOR MANAGEMENT GROUP - EMG -
          Tous droits réservés.
        </p>
      </div>
    </footer>

    <script src="/script.js"></script>
  </body>
</html>`;
}
