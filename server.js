import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

import { renderPage } from "./lib/layout.js";
import { grilleTarifsPageFinal } from "./lib/grilleTarifsPageFinal.js";
import {
  homePage,
  quiSommesNousPage,
  membresPage,
  actualitesPage,
  galeriePage,
  adhesionPage,
  contactPage,
} from "./lib/pages.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "100kb" }));

// --- Supabase ---------------------------------------------------------------
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

if (!supabase) {
  console.warn(
    "[supabase] SUPABASE_URL + SUPABASE_ANON_KEY (ou SUPABASE_SERVICE_ROLE_KEY) non definis : client non initialise."
  );
}

// --- API --------------------------------------------------------------------
app.get("/api/health", (req, res) => {
  res.json({ ok: true, supabaseConfigured: Boolean(supabase) });
});

const adhesionSuccessMessage =
  "Merci, votre demande a été reçue. Le Bureau vous contactera.";

function cleanString(value, maxLength = 500) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

app.post("/api/adhesion", async (req, res) => {
  const body = req.body || {};

  const payload = {
    nom: cleanString(body.nom, 120),
    prenom: cleanString(body.prenom, 120),
    ville: cleanString(body.ville, 120),
    pays: cleanString(body.pays, 120),
    telephone_whatsapp: cleanString(body.telephone_whatsapp, 80) || null,
    email: cleanString(body.email, 180) || null,
    surnom_supporter: cleanString(body.surnom_supporter, 120) || null,
    sports_preferes: cleanString(body.sports_preferes, 500) || null,
  };

  const requiredLabels = {
    nom: "Nom",
    prenom: "Prénom",
    ville: "Ville",
    pays: "Pays",
  };

  const missingFields = Object.entries(requiredLabels)
    .filter(([field]) => !payload[field])
    .map(([, label]) => label);

  if (missingFields.length > 0) {
    return res.status(400).json({
      error: `Champs obligatoires manquants : ${missingFields.join(", ")}.`,
    });
  }

  if (payload.email && !isValidEmail(payload.email)) {
    return res.status(400).json({ error: "L'adresse email n'est pas valide." });
  }

  if (!supabase) {
    return res.status(503).json({
      error:
        "Supabase n'est pas configuré. Votre demande n'a pas pu être enregistrée.",
    });
  }

  const { error } = await supabase.from("adhesion_requests").insert(payload);

  if (error) {
    console.error("[supabase] Erreur insertion adhesion_requests:", error);
    return res.status(500).json({
      error:
        "Votre demande n'a pas pu être enregistrée. Réessayez ou contactez le Bureau.",
    });
  }

  return res.status(201).json({ ok: true, message: adhesionSuccessMessage });
});

// --- Pages ------------------------------------------------------------------
app.get("/", (req, res) => res.send(homePage()));
app.get("/qui-sommes-nous", (req, res) => res.send(quiSommesNousPage()));
app.get("/membres", (req, res) => res.send(membresPage()));
// Backwards compatibility for the former Bureau Executif page.
app.get("/bureau-executif", (req, res) => res.redirect(301, "/membres#bureau-executif"));
app.get("/actualites", (req, res) => res.send(actualitesPage()));
app.get("/galerie", (req, res) => res.send(galeriePage()));
app.get("/grille-des-tarifs", (req, res) => res.send(grilleTarifsPageFinal()));
app.get("/tarifs", (req, res) => res.redirect(301, "/grille-des-tarifs"));
app.get("/adhesion", (req, res) => res.send(adhesionPage()));
app.get("/contact", (req, res) => res.send(contactPage()));

// Static assets
app.use(express.static(path.join(__dirname, "public")));

// 404
app.use((req, res) => {
  if (req.path.startsWith("/api/")) {
    return res.status(404).json({ error: "Route API introuvable." });
  }

  return res.status(404).send(
    renderPage({
      title: "Page introuvable",
      content: `
        <section class="page-hero">
          <div class="container">
            <p class="section-kicker">Erreur 404</p>
            <h1>Page introuvable</h1>
            <p>La page demandée n'existe pas ou a été déplacée.</p>
            <a class="btn btn-primary" href="/">Retour à l'accueil</a>
          </div>
        </section>`,
    })
  );
});

app.listen(PORT, () => {
  console.log(`Serveur AMMSLI demarre : http://localhost:${PORT}`);
});
