# AMMSLI

Site web officiel de l'**AMMSLI** — *Tous pour un, un pour tous*.

Projet **Node.js + Express + Supabase**, responsive, aux couleurs du Cameroun :

- Vert `#007a5e`
- Rouge `#ce1126`
- Jaune `#fcd116`

Site cible : `http://www.ammsli.com`

## Pages

| Route | Page |
|---|---|
| `/` | Accueil |
| `/qui-sommes-nous` | Qui Sommes-Nous ? |
| `/membres` | Bureau Exécutif + Liste des Membres |
| `/actualites` | Actualités |
| `/galerie` | Galerie |
| `/adhesion` | Adhésion en ligne |
| `/contact` | Contact / Pied de page |

L'en-tête (logo AMMSLI, slogan, menu) et le pied de page sont communs à toutes les pages.

## Structure

```text
projetamsi/
  server.js                       # Serveur Express + API Supabase
  lib/layout.js                   # En-tête, pied de page, rendu HTML
  lib/pages.js                    # Contenu des pages
  public/styles.css               # Styles, responsive, animations
  public/script.js                # Menu, animations, formulaire
  supabase/migrations/0001...sql  # Table adhesion_requests + RLS
  .env.example
  README.md
```

## Démarrage local

```powershell
npm install
Copy-Item .env.example .env
```

Renseignez dans `.env` :

```env
PORT=3001
SUPABASE_URL=https://votre-projet.supabase.co
SUPABASE_ANON_KEY=votre-cle-anon
# Recommandé cote serveur, ne JAMAIS exposer cette cle au frontend :
SUPABASE_SERVICE_ROLE_KEY=votre-cle-service-role
```

Lancez :

```powershell
$env:PORT=3001
npm start
```

Site local : **http://localhost:3001**

Le port 3000 peut rester occupé par une autre application ; le port 3001 est utilisé ici.

## Supabase

1. Créer un projet Supabase.
2. Récupérer l'URL et les clés API dans **Project Settings > API**.
3. Appliquer la migration `supabase/migrations/0001_ammsli_adhesion.sql`.
4. Redémarrer Node.js.

### Formulaire d'adhésion

`POST /api/adhesion`

```json
{
  "nom": "Nom",
  "prenom": "Prénom",
  "ville": "Yaoundé",
  "pays": "Cameroun",
  "telephone_whatsapp": "+237...",
  "email": "exemple@example.com",
  "surnom_supporter": "Surnom",
  "sports_preferes": "Football"
}
```

Champs obligatoires : `nom`, `prenom`, `ville`, `pays`.
Champs facultatifs : `telephone_whatsapp`, `email`, `surnom_supporter`, `sports_preferes`.

Succès :

```json
{
  "ok": true,
  "message": "Merci, votre demande a été reçue. Le Bureau vous contactera."
}
```

Les données sont insérées dans `public.adhesion_requests`. Aucune policy `SELECT` publique n'est créée ; les demandes restent privées. Le Bureau peut les consulter depuis Supabase.

`GET /api/health` indique si Supabase est configuré.

## Contenus à ajouter

- Photos réelles des mascottes, animateurs, supporters, équipes, événements, drapeaux et partenaires
- Logo officiel AMMSLI
- Contenus détaillés des pages **Actualités** et **Galerie**
- Éventuels liens Facebook / réseaux sociaux exacts

Attribution prévue :

- Photos et images : © AMMSLI / ETOILELOR MANAGEMENT GROUP - EMG - Tous droits réservés.
- Représentation exclusive et Gestionnaire des droits d'auteur et d'images : ETOILELOR MANAGEMENT GROUP - EMG
- Tel : +237 674470205
