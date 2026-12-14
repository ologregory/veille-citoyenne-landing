// Pipeline SEO silo — tourne dans GitHub Action toutes les 2h
// Lit RappelConso V2 en live, filtre par silo, génère page HTML + hero PNG + RSS, pose les fichiers dans le repo

import { writeFileSync, mkdirSync, existsSync, readFileSync, statSync } from "fs";
import { dirname } from "path";
import { fetchAlertes } from "./lib/rappelconso.mjs";
import { fetchPhotoAsDataUrl } from "./lib/photos.mjs";
import { pingIndexNow } from "./lib/indexnow.mjs";
import { renderHero } from "./templates/hero.mjs";
import { renderPageListe } from "./templates/page-liste.mjs";
import { renderRss } from "./templates/rss.mjs";
import { renderSitemap } from "./templates/sitemap.mjs";
import SILOS from "./config.mjs";

// URLs statiques à inclure dans le sitemap SEO (guides éditoriaux posés hors cron)
const GUIDES_STATIQUES = [
  { url: "/rappels-alimentaires/produit-rappele-consomme-que-faire/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/rappels-alimentaires/remboursement-produit-rappele/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/guides/scanner-code-barres/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/rappels-automobiles/airbags-takata/", lastmod: "2026-12-07", changefreq: "weekly", priority: "0.9" },
  { url: "/dossiers/buitoni-2022/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.7" },
  { url: "/dossiers/kinder-2022/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.7" },
  { url: "/arnaques-finances/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.9" },
  // Guides conversion
  { url: "/guides/activer-notifications-rappels/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.9" },
  { url: "/qualite-eau-robinet/ma-commune/", lastmod: "2026-12-07", changefreq: "weekly", priority: "0.8" },
  { url: "/alertes-medicaments/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.9" },
  // Guides arnaques
  { url: "/arnaques-finances/sentimentale/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/arnaques-finances/antai-fausse-amende/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/arnaques-finances/cpf/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/arnaques-finances/sms-frauduleux/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/arnaques-finances/faux-conseiller-bancaire/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/arnaques-finances/victime-que-faire/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/arnaques-finances/crypto/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  { url: "/arnaques-finances/verifier-societe-autorisee/", lastmod: "2026-12-07", changefreq: "monthly", priority: "0.8" },
  // Guides Odissé
  { url: "/epidemies/grippe/", lastmod: "2026-12-07", changefreq: "weekly", priority: "0.9" },
  { url: "/epidemies/bronchiolite-nourrisson/", lastmod: "2026-12-07", changefreq: "weekly", priority: "0.9" },
  { url: "/epidemies/pollen-allergie/", lastmod: "2026-12-07", changefreq: "weekly", priority: "0.8" },
  // Guides médicaments
];

const SITE = "https://veillecitoyenne.fr";
const REPO_ROOT = new URL("../../", import.meta.url).pathname;
const VERBOSE = process.env.VERBOSE === "1";
const log = VERBOSE ? (m) => console.log(m) : () => {};
const info = (m) => console.log(m);

// Dates datePublished : stable — jour de création de la page. Détection via Git : si le fichier n'existe pas, on prend aujourd'hui.
function datePublishedFor(filePath) {
  const abs = REPO_ROOT + filePath.replace(/^\//, "");
  if (existsSync(abs)) {
    try {
      // Cherche la balise article:published_time du fichier existant pour la préserver
      const html = readFileSync(abs, "utf-8");
      const m = html.match(/article:published_time"\s+content="([^"]+)"/);
      if (m) return m[1];
    } catch {}
  }
  return new Date().toISOString().replace(/\.\d{3}Z$/, "+00:00");
}

// Pages retenues pour une première publication. Sur ces pages : pas de fiche Safety Gate
// (leur date est une date de mise à jour, pas de publication) et liens internes limités à ces pages.
const PAGES_SURES = ["/rappels-alimentaires/", "/rappels-bebe-enfant/", "/rappels-maison-hygiene-mode/", "/rappels-alimentaires/leclerc/", "/rappels-alimentaires/carrefour/", "/rappels-alimentaires/auchan/", "/rappels-alimentaires/intermarche/", "/rappels-alimentaires/super-u/", "/rappels-alimentaires/aldi/", "/rappels-alimentaires/picard/", "/rappels-alimentaires/lidl/"];
const estSafetyGate = (a) => String(a.lien_fiche ?? "").includes("/rapex");

async function buildSilo(silo, allAlertes) {
  const { key, slug, titreSujet } = silo;
  const pageSure = PAGES_SURES.includes(slug);
  const alertes = allAlertes.filter(silo.filtre).filter((a) => !pageSure || !estSafetyGate(a));
  const related = pageSure ? silo.related.filter((r) => PAGES_SURES.includes(r.url)) : silo.related;
  info(`\n→ Silo "${key}" (${slug}) : ${alertes.length} rappels trouvés`);

  const urlPage = SITE + slug;
  const heroPath = slug + "hero.png";
  const heroImageUrl = SITE + heroPath;
  const rssUrl = null; // lien RSS retiré des pages listes : le flux unique est alimentaire et n'est pas publié

  // Dates : published = date du fichier s'il existe, modified = dernière alerte ou now
  const htmlPath = REPO_ROOT + slug.replace(/^\//, "") + "index.html";
  const indexRel = slug.replace(/^\//, "") + "index.html";
  const latestAlerteDate = alertes[0]?.date_publication;
  // date_publication est déjà un horodatage complet : on le normalise, sans rien y ajouter.
  const tAlerte = latestAlerteDate ? new Date(latestAlerteDate) : null;
  // Jour seul (AAAA-MM-JJ) : l'heure fournie par la source est étiquetée UTC mais semble être l'heure de Paris.
  const mJour = String(latestAlerteDate ?? "").match(/^\d{4}-\d{2}-\d{2}/);
  const latestAlerteIso = tAlerte && !Number.isNaN(tAlerte.getTime()) && mJour ? mJour[0] : null;
  // dateModified = date de la fiche la plus récente, jamais l'heure du build (sinon fausse fraîcheur). Absente s'il n'y a aucune fiche.
  const dateModified = latestAlerteIso;

  // Hero : prend la première alerte (la plus récente) avec photo ; sinon placeholder
  let photoDataUrl = null;
  let heroSource = null;
  if (alertes.length > 0) {
    heroSource = alertes[0];
    if (heroSource.photos?.[0]) {
      photoDataUrl = await fetchPhotoAsDataUrl(heroSource.photos[0], { log });
    }
  }
  const siloHeroLabel = silo.isEnseigne
    ? `Rappels alimentaires · ${silo.enseigne}`
    : silo.isPilier
    ? silo.silo.parentLabel
    : `${silo.silo.parentLabel} · ${titreSujet}`;
  const heroData = heroSource ? {
    produit: heroSource.produit || "Rappel produit",
    marque: heroSource.marque,
    risque: String(heroSource.risques || "Risque signalé").split("|").map((x) => x.trim()).filter(Boolean).join(", "),
    lot: /\s/.test(String(heroSource.lot ?? "").trim()) ? "" : String(heroSource.lot ?? "").trim(), // plusieurs lots ou texte libre : rien plutôt qu'un seul lot
    dateFr: String(heroSource.date_publication ?? "").replace(/^(\d{4})-(\d{2})-(\d{2}).*$/, "$3/$2/$1"),
    siloLabel: siloHeroLabel,
    photoDataUrl,
  } : {
    produit: titreSujet,
    marque: "",
    risque: "Aucune fiche sur 90 jours",
    lot: "",
    dateFr: new Date().toLocaleDateString("fr-FR"),
    siloLabel: siloHeroLabel,
    photoDataUrl: null,
  };
  // Retry sans photo si Satori plante sur le format (Offset is outside the bounds of the DataView,
  // JPG progressif ou autre format exotique que resvg ne gère pas)
  let png;
  try {
    png = (await renderHero(heroData)).png;
  } catch (e) {
    info(`  ⚠ hero avec photo a échoué (${e.message.slice(0, 80)}), retry sans photo`);
    png = (await renderHero({ ...heroData, photoDataUrl: null })).png;
  }

  // HTML de la page liste V3
  const html = renderPageListe({
    silo: silo.silo,
    sujet: silo.sujet,
    titreSujet,
    intro: silo.intro,
    alertes,
    heroImageUrl,
    heroImageAlt: silo.heroImageAlt,
    urlPage,
    dateModified,
    rssUrl,
    faq: silo.faq,
    related,
  });

  // Écriture
  const outDir = REPO_ROOT + slug.replace(/^\//, "");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outDir + "index.html", html);
  writeFileSync(outDir + "hero.png", png);
  info(`  ✓ ${slug}index.html (${html.length} octets) + hero.png (${png.length} octets)`);

  return { urlPage, slug, alertes: alertes.length, latestDate: latestAlerteDate };
}

async function buildRssAlimentaire(allAlertes) {
  // Flux RSS silo alimentaire : les 50 rappels alimentaires les plus récents, toutes catégories alim confondues
  const alerteAlim = allAlertes.filter((a) => a.domaine === "alimentation" || a.domaine === "bebe");
  const silo = { label: "Rappels alimentaires", slug: "/rappels-alimentaires/", parentLabel: "Rappels alimentaires", parentSlug: "/rappels-alimentaires/" };
  const rssXml = renderRss({ silo, alertes: alerteAlim, rssUrl: SITE + "/rss/rappels-alimentaires.xml", siteUrl: SITE });
  mkdirSync(REPO_ROOT + "rss", { recursive: true });
  writeFileSync(REPO_ROOT + "rss/rappels-alimentaires.xml", rssXml);
  info(`\n✓ rss/rappels-alimentaires.xml (${rssXml.length} octets, ${Math.min(alerteAlim.length, 50)} items)`);
}

// === Main ===
info(`[${new Date().toISOString()}] Démarrage pipeline SEO silo`);
const depuisISO = new Date(Date.now() - 90 * 864e5).toISOString(); // 90 derniers jours
const allAlertes = await fetchAlertes({ depuisISO, log });
info(`\n${allAlertes.length} rappels récupérés sur 90 jours`);

const results = [];
for (const silo of SILOS) {
  try {
    results.push(await buildSilo(silo, allAlertes));
  } catch (e) {
    console.error(`❌ Erreur silo ${silo.key} : ${e.message}`);
    throw e;
  }
}
await buildRssAlimentaire(allAlertes);

// Sitemap XML dédié au silo SEO (déclaré dans robots.txt comme /sitemap-seo.xml)
const sitemapEntries = [
  ...results.map((r) => ({
    url: r.urlPage,
    lastmod: r.latestDate ? r.latestDate.slice(0, 10) : new Date().toISOString().slice(0, 10),
    changefreq: "daily",
    priority: r.urlPage.endsWith("/rappels-alimentaires/") || r.urlPage.endsWith("/rappels-bebe-enfant/") ? "0.9" : "0.8",
  })),
  ...GUIDES_STATIQUES.map((g) => ({ ...g, url: SITE + g.url })),
];
const sitemapXml = renderSitemap({ siteUrl: SITE, entries: sitemapEntries });
writeFileSync(REPO_ROOT + "sitemap-seo.xml", sitemapXml);
info(`\n✓ sitemap-seo.xml (${sitemapXml.length} octets, ${sitemapEntries.length} URLs)`);

// IndexNow : ping avec toutes les URLs régénérées (clé publique à poser à la racine en <key>.txt)
// Désactivé par défaut tant que seo-silo n'est pas mergé sur main : la clé .txt doit être
// accessible sur veillecitoyenne.fr pour qu'IndexNow vérifie la propriété du site. Sinon HTTP 403.
// Pour activer : passer INDEXNOW_ENABLED=1 en variable d'env du workflow (après merge seo-silo → main).
const INDEXNOW_KEY_FALLBACK = "d2957fb1bc4f10e7617d56a961914d77";
const indexNowKey = process.env.INDEXNOW_KEY || INDEXNOW_KEY_FALLBACK;
const indexNowEnabled = process.env.INDEXNOW_ENABLED === "1";
if (indexNowEnabled && indexNowKey && indexNowKey.length >= 8) {
  const urls = results.map((r) => r.urlPage);
  await pingIndexNow({
    host: "veillecitoyenne.fr",
    key: indexNowKey,
    keyLocation: `${SITE}/${indexNowKey}.txt`,
    urls,
    log: info,
  });
} else {
  info("\n(IndexNow désactivé : passer INDEXNOW_ENABLED=1 après merge seo-silo → main)");
}

info(`\n[${new Date().toISOString()}] Pipeline terminé — ${results.length} silos générés`);
results.forEach((r) => info(`  · ${r.slug.padEnd(42)} ${String(r.alertes).padStart(4)} rappels${r.latestDate ? " · dernier " + r.latestDate : ""}`));
