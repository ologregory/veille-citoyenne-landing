// Template de page liste SEO V3 — se branche sur le design system existant du site
// Génère le HTML complet d'une page silo type /rappels-alimentaires/fromages/
// Prérequis Discover : image hero 1200×630, schemas JSON-LD (BreadcrumbList + CollectionPage + FAQPage + ItemList + ProductRecall par alerte), Author @type Person, datePublished ≠ dateModified, lien RSS

const CMP_HEAD = `<!-- Google Consent Mode v2 : defaut tout refuse (conforme CNIL par defaut) -->
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'denied',
  'wait_for_update': 500
});
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/tarteaucitronjs/1.34.0/tarteaucitron.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/tarteaucitronjs/1.34.0/tarteaucitron.services.min.js"></script>
<script>
tarteaucitron.init({"privacyUrl":"/confidentialite.html","bodyPosition":"bottom","hashtag":"#tarteaucitron","cookieName":"tarteaucitron","orientation":"middle","groupServices":false,"showDetailsOnClick":true,"serviceDefaultState":"wait","showAlertSmall":false,"cookieslist":false,"closePopup":false,"showIcon":true,"iconPosition":"BottomRight","adblocker":false,"DenyAllCta":true,"AcceptAllCta":true,"highPrivacy":true,"handleBrowserDNTRequest":false,"removeCredit":false,"moreInfoLink":true,"useExternalCss":false,"useExternalJs":false,"readmoreLink":"","mandatory":true,"mandatoryCta":true});
tarteaucitron.user.googletagmanagerId = 'GTM-WLG9ST8N';
(tarteaucitron.job = tarteaucitron.job || []).push('googletagmanager');
document.addEventListener('googletagmanager_added', function() {
  gtag('consent', 'update', {'ad_storage':'granted','ad_user_data':'granted','ad_personalization':'granted','analytics_storage':'granted'});
});
document.addEventListener('googletagmanager_removed', function() {
  gtag('consent', 'update', {'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied'});
});
</script>`;

// Pas d'iframe GTM <noscript> : elle se chargerait sans consentement (les pages de main n'en ont pas).
const GTM_BODY = "";

// Valeurs de remplissage saisies dans les fiches ("None", "Aucun", "/"...) : traitées comme vides.
// Les risques arrivent séparés par "|" sans espace : on met une virgule pour permettre le retour à la ligne.
const risquesLisibles = (s) => String(s ?? "").split("|").map((x) => x.trim()).filter(Boolean).join(", ");
const VIDES = new Set(["", "none", "sans marques", "aucun", "aucune", "sans", "sans marque", "/", "-", "néant", "neant", "nc", "n/a"]);
const utile = (s) => (VIDES.has(String(s ?? "").trim().toLowerCase()) ? "" : String(s).trim());

// Échappe le HTML pour les valeurs texte
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" }[c]));

// Temps relatif "il y a X" pour UX fraîcheur
function tempsRelatif(dateIso, maintenant = new Date()) {
  const d = new Date(dateIso);
  const diffH = Math.round((maintenant - d) / 3600000);
  if (diffH < 1) return "moins d'une heure";
  if (diffH < 24) return `${diffH} h`;
  const diffJ = Math.round(diffH / 24);
  if (diffJ === 1) return "1 jour";
  if (diffJ < 7) return `${diffJ} jours`;
  if (diffJ < 30) return `${Math.round(diffJ / 7)} semaine${diffJ >= 14 ? "s" : ""}`;
  return `${Math.round(diffJ / 30)} mois`;
}

// Jour lu directement dans la chaîne (AAAA-MM-JJ), sans conversion de fuseau.
function dateFr(dateIso) {
  const m = String(dateIso ?? "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "";
}

// JSON-LD ProductRecall par alerte (schema.org/ProductRecall)
function jsonLdRecall(alerte, urlPage) {
  return {
    "@context": "https://schema.org",
    "@type": "ProductRecall",
    "identifier": alerte.fiche,
    "name": alerte.produit,
    "recallingOrganization": {
      "@type": "GovernmentOrganization",
      "name": "DGCCRF (RappelConso)",
      "url": "https://rappel.conso.gouv.fr/",
    },
    "productAffected": {
      "@type": "Product",
      "name": alerte.produit,
      "brand": alerte.marque ? { "@type": "Brand", "name": alerte.marque } : undefined,
      "image": alerte.photos?.[0],
    },
    "hazard": alerte.risques,
    "recallDate": alerte.date_publication,
    "mainEntityOfPage": alerte.lien_fiche,
    "url": urlPage + "#rappel-" + alerte.fiche,
  };
}

export function renderPageListe({
  silo,       // { label, slug, parentLabel, parentSlug }
  sujet,      // ex: "fromages"
  titreSujet, // ex: "Rappels de fromages"
  intro,      // paragraphe d'intro
  alertes,    // tableau d'alertes (mapper vc-marketing)
  heroImageUrl, // URL absolue de l'image 1200x630
  heroImageAlt, // alt descriptif du hero
  urlPage,    // URL absolue de la page (canonical)
  datePublished, // ISO date — première publication de la page
  dateModified,  // ISO date — dernière alerte reçue sur la page
  rssUrl,     // URL absolue du flux RSS silo
  faq,        // tableau { q, r }
  related,    // tableau { url, titre, resume }
  author = { name: "Veille Citoyenne", url: "https://veillecitoyenne.fr/qui-sommes-nous.html" },
}) {
  const nbAlertes = alertes.length;
  // Pagination : on affiche au plus 100 rappels sur la page (les plus récents).
  // La stat "N rappels en cours" garde le total ; les anciens sont dans le RSS silo.
  const MAX_AFFICHES = 100;
  const alertesAffichees = alertes.slice(0, MAX_AFFICHES);
  const trop = alertes.length > MAX_AFFICHES;
  const dernierRappel = alertes[0]?.date_publication;
  const estPilier = `https://veillecitoyenne.fr${silo.parentSlug}` === urlPage;
  const moisAnnee = new Date().toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  const title = `${titreSujet} : fiches RappelConso sur 90 jours (${moisAnnee})`;
  // Jour de la sélection, à l'heure de Paris : rend la fenêtre de 90 jours vraie même si la page n'est pas régénérée.
  const jourSelection = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris" }).format(new Date());
  const nFiches = `${nbAlertes} ${nbAlertes > 1 ? "fiches retenues" : "fiche retenue"}`;
  const description = `${nFiches} parmi les rappels RappelConso des 90 jours précédant le ${jourSelection} pour : ${sujet}. Sélection automatique, la fiche officielle fait foi.`;

  // Schemas JSON-LD empilés
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://veillecitoyenne.fr/" },
        ...(estPilier ? [] : [{ "@type": "ListItem", position: 2, name: silo.parentLabel, item: `https://veillecitoyenne.fr${silo.parentSlug}` }]),
        { "@type": "ListItem", position: estPilier ? 2 : 3, name: titreSujet, item: urlPage },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": title,
      "description": description,
      "url": urlPage,
      "inLanguage": "fr-FR",
      ...(dateModified ? { "dateModified": dateModified } : {}),
      "isPartOf": { "@type": "WebSite", "name": "Veille Citoyenne", "url": "https://veillecitoyenne.fr/" },
      "author": { "@type": "Organization", "name": author.name, "url": author.url },
      "publisher": { "@type": "Organization", "name": "Veille Citoyenne", "url": "https://veillecitoyenne.fr/" },
      "image": heroImageUrl,
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": nbAlertes,
        "itemListElement": alertesAffichees.slice(0, 20).map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: urlPage + "#rappel-" + a.fiche,
          name: a.produit,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.r },
      })),
    },
  ];

  const schemasHtml = schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s, null, 0)}</script>`).join("\n");

  // Liste des alertes (carte produit adaptée de v12_alerte.html)
  const alertesHtml = alertesAffichees.map((a) => `
      <li class="alert" id="rappel-${esc(a.fiche)}">
        <div class="txt">
          <h3>${esc(a.produit)}</h3>
          ${utile(a.marque) ? `<div class="marque">${esc(utile(a.marque))}</div>` : ""}
          ${utile(a.lot) ? `<div class="meta">Lot : ${esc(utile(a.lot))}</div>` : ""}
          <div class="risk"><span class="pill">Risque</span><b>${esc(risquesLisibles(a.risques))}</b></div>
          ${utile(a.distributeurs) ? `<div class="meta">Vendu chez : ${esc(utile(a.distributeurs))}</div>` : ""}
          <div class="meta">Date de la fiche : ${dateFr(a.date_publication)}</div>
          <a class="more" href="${esc(a.lien_fiche)}" target="_blank" rel="noopener" data-gtm="fiche_officielle_click">Voir la fiche officielle &rsaquo;</a>
        </div>
        ${a.photos?.[0] ? `<img class="ph" src="${esc(a.photos[0])}" alt="Photo de la fiche RappelConso : ${esc(a.produit)}" loading="lazy" width="96" height="96">` : ""}
      </li>`).join("");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
${CMP_HEAD}
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<link rel="canonical" href="${esc(urlPage)}">
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(author.name)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Veille Citoyenne">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(urlPage)}">
<meta property="og:image" content="${esc(heroImageUrl)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(heroImageAlt)}">
<meta property="og:locale" content="fr_FR">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(heroImageUrl)}">
${rssUrl ? `<link rel="alternate" type="application/rss+xml" title="${esc(silo.parentLabel)} — Veille Citoyenne" href="${esc(rssUrl)}">` : ""}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="icon" type="image/png" href="/logo.png">
<link rel="apple-touch-icon" href="/logo.png">
<style>
  :root{--ink:#13132A;--bg:#F5F6FA;--paper:#FFFFFF;--paper-2:#ECEEF4;--primary:#4F55E9;--primary-soft:#ECEDFD;--line:#E2E5EE;--muted:#76737F;--display:"Poppins",-apple-system,sans-serif;--sans:"Inter",-apple-system,sans-serif;}
  *{margin:0;padding:0;box-sizing:border-box}
  html{scroll-behavior:smooth;overflow-x:clip;max-width:100%}
  body{font-family:var(--sans);color:var(--ink);background:var(--bg);line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
  a{text-decoration:none;color:inherit}
  ::selection{background:var(--primary);color:#fff}
  .wrap{max-width:860px;margin:0 auto;padding:0 26px}
  h1,h2,h3{font-family:var(--display);font-weight:700;letter-spacing:-0.03em;line-height:1.08}
  nav{position:sticky;top:0;z-index:60;background:rgba(245,246,250,.85);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
  .nav-inner{max-width:1080px;margin:0 auto;padding:15px 28px;display:flex;align-items:center;justify-content:space-between}
  .brand{display:flex;align-items:center;gap:11px;font-weight:700;font-size:1.15rem;font-family:var(--display);letter-spacing:-.02em}
  .mark{width:32px;height:32px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:13px;position:relative;font-weight:700}
  .nav-links{display:flex;align-items:center;gap:28px;font-size:.92rem}
  .nav-links a:not(.nav-cta){color:var(--muted);font-weight:500}
  .nav-links a:not(.nav-cta):hover{color:var(--ink)}
  .nav-cta{font-weight:600;border-bottom:1.5px solid var(--primary);padding-bottom:2px;color:var(--ink)}
  @media(max-width:820px){.nav-links a:not(.nav-cta){display:none}}
  .page-hero{padding:80px 26px 50px}
  .crumb{display:inline-flex;align-items:center;gap:8px;font-size:.82rem;color:var(--muted);margin-bottom:26px;font-weight:500;flex-wrap:wrap}
  .crumb a:hover{color:var(--primary)}
  .crumb .arr{color:var(--primary)}
  .eyebrow{font-size:.78rem;letter-spacing:.18em;text-transform:uppercase;color:var(--primary);font-weight:700;margin-bottom:16px}
  .page-hero h1{font-size:clamp(2.2rem,6vw,3.6rem);font-weight:700;letter-spacing:-.03em}
  .page-hero h1 .vio{color:var(--primary)}
  .page-hero .lead{font-size:1.18rem;color:var(--muted);max-width:54ch;margin-top:22px;line-height:1.6}
  .fresh-chip{display:inline-flex;align-items:center;gap:8px;margin-top:22px;background:#ECF9EE;color:#1A6B30;border:1px solid #BEEBC7;border-radius:999px;padding:7px 14px;font-size:.84rem;font-weight:600}
  .fresh-chip::before{content:"";width:8px;height:8px;border-radius:50%;background:#2CB54A;box-shadow:0 0 0 0 rgba(44,181,74,.6);animation:pulse 2s infinite}
  @keyframes pulse{0%{box-shadow:0 0 0 0 rgba(44,181,74,.6)}70%{box-shadow:0 0 0 10px rgba(44,181,74,0)}100%{box-shadow:0 0 0 0 rgba(44,181,74,0)}}
  .rss-link{display:inline-flex;align-items:center;gap:6px;margin-left:10px;color:#F48C06;font-size:.82rem;font-weight:600;vertical-align:middle}
  .content{padding:20px 26px 90px}
  .content .block{padding:30px 0;border-top:1px solid var(--line)}
  .content .block:first-child{border-top:none}
  .content h2{font-size:1.5rem;margin-bottom:14px;letter-spacing:-.02em}
  .content p{font-size:1.08rem;color:#3a3947;line-height:1.7;margin-bottom:16px}
  .content p:last-child{margin-bottom:0}
  .signature{display:flex;align-items:center;gap:14px;margin-top:34px;padding-top:26px;border-top:1px solid var(--line)}
  .sig-av{width:48px;height:48px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-family:var(--display);font-weight:700;font-size:1.1rem}
  .sig-meta b{display:block;font-family:var(--display);font-weight:600;font-size:1rem}
  .sig-meta span{font-size:.88rem;color:var(--muted)}
  .endcta{background:var(--paper);border:1px solid var(--line);border-radius:0 16px 16px 16px;padding:40px;text-align:center;margin-top:30px}
  .endcta h3{font-size:1.5rem;margin-bottom:10px;letter-spacing:-.02em}
  .endcta p{color:var(--muted);margin-bottom:24px}
  .btn-ink{display:inline-flex;align-items:center;gap:10px;background:var(--ink);color:var(--bg);font-family:var(--sans);font-size:.95rem;font-weight:600;padding:14px 28px;border-radius:999px;transition:transform .25s,background .25s;border:none;cursor:pointer}
  .btn-ink:hover{transform:translateY(-3px);background:var(--primary)}
  footer{background:var(--primary);color:#fff;padding:72px 0 40px}
  .foot-wrap{max-width:1080px;margin:0 auto;padding:0 28px}
  .foot-top{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:36px;margin-bottom:54px}
  .foot-brand{font-family:var(--display);font-weight:700;font-size:1.4rem;letter-spacing:-.02em;margin-bottom:14px;color:#fff}
  .foot-tag{color:rgba(255,255,255,.82);font-size:.92rem;max-width:30ch}
  .foot-col h4{font-family:var(--display);font-size:.74rem;letter-spacing:.16em;text-transform:uppercase;color:#fff;margin-bottom:16px;font-weight:700}
  .foot-col a{display:block;color:rgba(255,255,255,.8);font-size:.92rem;padding:6px 0;transition:padding-left .25s,color .25s}
  .foot-col a:hover{color:#fff;padding-left:5px}
  .foot-bottom{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;padding-top:26px;border-top:1px solid rgba(255,255,255,.25);font-size:.78rem;color:rgba(255,255,255,.7);letter-spacing:.03em}
  @media(max-width:760px){section{padding-left:0;padding-right:0}.foot-top{grid-template-columns:1fr;gap:30px;margin-bottom:40px;text-align:center}.foot-tag{margin:0 auto;text-align:center}.foot-col a{text-align:center}.foot-bottom{flex-direction:column;gap:8px;text-align:center}.endcta{padding:32px 24px}}
  .stats{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:6px 0 4px}
  .stat{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px 18px}
  .stat b{display:block;font-family:var(--display);font-size:1.5rem;letter-spacing:-.02em}
  .stat span{font-size:.84rem;color:var(--muted)}
  .alerts{list-style:none;display:flex;flex-direction:column;gap:12px}
  .alert{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:18px 20px;display:flex;gap:16px;align-items:flex-start;scroll-margin-top:90px}
  .alert .txt{flex:1;min-width:0}
  .alert .marque{font-family:var(--display);font-weight:700;color:#3D3FCC;font-size:.98rem;margin-bottom:4px}
  .alert .risk{display:flex;align-items:center;gap:8px;margin:8px 0;font-size:.95rem;color:#1B2B5E}
  .pill{flex-shrink:0;background:#D93A3A;color:#fff;font-weight:700;font-size:.74rem;border-radius:999px;padding:3px 10px}
  .alert .ph{flex:0 0 96px;width:96px;height:96px;object-fit:contain;background:#fff;border:2px solid #E4E6F0;border-radius:14px}
  .alert h3,.alert .risk b{overflow-wrap:anywhere}
  .alert h3{font-size:1.08rem;letter-spacing:-.01em;line-height:1.3;margin-bottom:6px}
  .alert .meta{font-size:.86rem;color:var(--muted);margin-bottom:3px;overflow-wrap:anywhere}
  .alert a.more{display:inline-block;margin-top:10px;font-size:.9rem;font-weight:600;color:var(--primary)}
  .source{font-size:.92rem;color:var(--muted)}
  .source a{color:var(--primary);font-weight:600}
  .faq details{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px 20px;margin-bottom:10px}
  .faq summary{font-family:var(--display);font-weight:600;font-size:1.02rem;cursor:pointer}
  .faq details p{font-size:1rem;margin-top:12px}
  .related{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
  .related a{display:block;background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:13px 16px;font-size:.95rem;font-weight:500;transition:transform .2s,border-color .2s}
  .related a:hover{border-color:var(--primary);transform:translateY(-2px)}
  .related small{display:block;color:var(--muted);font-weight:400;font-size:.78rem;margin-top:3px}
  @media(max-width:600px){.stats{grid-template-columns:1fr}.related{grid-template-columns:1fr}}
</style>
${schemasHtml}
</head>
<body>
${GTM_BODY}

<nav>
  <div class="nav-inner">
    <a href="/" class="brand"><img src="/logo.png" alt="Veille Citoyenne" class="mark" style="object-fit:cover"> Veille Citoyenne</a>
    <div class="nav-links">
      <a href="/#sources">Sources</a>
      <a href="/#fonctionnement">Fonctionnement</a>
      <a href="/#tarifs">Tarifs</a>
      <a href="/#telecharger" class="nav-cta">T&eacute;l&eacute;charger</a>
    </div>
  </div>
</nav>

<header class="page-hero wrap">
  <div class="crumb">
    <a href="/">Accueil</a> <span class="arr">&rsaquo;</span>
    ${estPilier ? "" : `<a href="${esc(silo.parentSlug)}">${esc(silo.parentLabel)}</a> <span class="arr">&rsaquo;</span>`}
    <span>${esc(titreSujet)}</span>
  </div>
  <div class="eyebrow">${esc(silo.parentLabel)}</div>
  <h1>${titreSujet.includes(sujet) ? `${esc(titreSujet.replace(sujet, ""))}<span class="vio">${esc(sujet)}</span>` : esc(titreSujet)}</h1>
  <p class="lead">${esc(intro)}</p>
</header>

<main class="content wrap">
  <div class="block">
    <div class="stats">
      <div class="stat"><b>${nbAlertes}</b><span>${nbAlertes > 1 ? "fiches retenues" : "fiche retenue"} sur 90 jours</span></div>
      <div class="stat"><b>${dernierRappel ? dateFr(dernierRappel) : "-"}</b><span>date de la fiche la plus récente</span></div>
    </div>
  </div>

  ${nbAlertes === 0 ? `
  <div class="block" id="liste">
    <h2>Aucune fiche sur les 90 derniers jours</h2>
    <p>La sélection automatique n'a retenu aucune fiche RappelConso pour ${esc(sujet)} sur les 90 derniers jours. Cela ne garantit pas l'absence de rappel.</p>
    <p>L'ensemble des fiches est consultable sur <a href="https://rappel.conso.gouv.fr/" target="_blank" rel="noopener">rappel.conso.gouv.fr</a>.</p>
  </div>
  ` : `
  <div class="block" id="liste">
    <h2>${trop ? `Les ${MAX_AFFICHES} fiches les plus récentes` : `Fiches retenues sur 90 jours`}</h2>
    ${trop ? `<p style="font-size:.95rem;color:var(--muted);margin-bottom:12px">Les ${MAX_AFFICHES} fiches les plus récentes sont affichées ci-dessous, sur ${nbAlertes} retenues sur 90 jours. Les fiches sont consultables sur <a href="https://rappel.conso.gouv.fr/" target="_blank" rel="noopener">rappel.conso.gouv.fr</a>.</p>` : ""}
    <ul class="alerts">${alertesHtml}
    </ul>
  </div>
  `}

  <div class="block">
    <div class="endcta">
      <h3>Les rappels dans l'application</h3>
      <p>L'application Veille Citoyenne affiche les fiches publiées sur RappelConso et permet, en version Premium, de chercher un produit en scannant son code-barres.</p>
      <a class="btn-ink" href="/#telecharger" onclick="dataLayer.push({event:'cta_download_click',page:location.pathname,position:'endcta'})">Télécharger l'application</a>
    </div>
  </div>

  <div class="block">
    <p class="source">Source : <a href="https://rappel.conso.gouv.fr/" target="_blank" rel="noopener">RappelConso</a>, le site public des rappels de produits. Seule la fiche publiée sur RappelConso fait foi.</p>
    <div class="signature">
      <div class="sig-av">V</div>
      <div class="sig-meta">
        <b><a href="${esc(author.url)}">Rédaction Veille Citoyenne</a></b>
        <span>Page générée automatiquement à partir de RappelConso · sélection arrêtée au ${jourSelection}${dernierRappel ? ` · fiche la plus récente : ${dateFr(dernierRappel)}` : ""}</span>
      </div>
    </div>
  </div>

  <div class="block faq">
    <h2>Questions fréquentes</h2>
    ${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.r)}</p></details>`).join("")}
  </div>

  ${related.length ? `<div class="block">
    <h2>À voir aussi</h2>
    <div class="related">
      ${related.map((r) => `<a href="${esc(r.url)}">${esc(r.titre)}<small>${esc(r.resume)}</small></a>`).join("")}
    </div>
  </div>` : ""}
</main>

<footer>
  <div class="foot-wrap">
    <div class="foot-top">
      <div>
        <div class="foot-brand">Veille Citoyenne</div>
        <p class="foot-tag">L'application qui rend les alertes officielles visibles et accessibles &agrave; tous. Aucune donn&eacute;e revendue, sans publicit&eacute;.</p>
      </div>
      <div class="foot-col"><h4>Informations</h4><a href="/qui-sommes-nous.html">Qui sommes-nous</a><a href="/mission.html">Notre mission</a><a href="/comment-ca-marche.html">Comment &ccedil;a marche</a><a href="/#contact">Nous contacter</a></div>
      <div class="foot-col"><h4>Application</h4><a href="/#telecharger">T&eacute;l&eacute;charger</a><a href="/#fonctionnalites">Fonctionnalit&eacute;s</a><a href="/#tarifs">Tarifs</a><a href="/#faq">FAQ</a></div>
      <div class="foot-col"><h4>L&eacute;gal</h4><a href="/mentions-legales.html">Mentions l&eacute;gales</a><a href="/cgvu.html">CGVU</a><a href="/confidentialite.html">Confidentialit&eacute;</a><a href="/sources-licences.html">Sources &amp; licences</a></div>
    </div>
    <div class="foot-bottom">
      <span>Solaz Gr&eacute;gory &mdash; Entrepreneur Individuel &middot; SIRET 804 334 365 00017 &middot; Toulouse, France</span>
      <span>Marque INPI n&deg; 26-085-9876674</span>
    </div>
  </div>
</footer>

<script>
  // GTM event : lecture d'une fiche officielle
  document.querySelectorAll('[data-gtm="fiche_officielle_click"]').forEach(function(a){
    a.addEventListener('click', function(){
      dataLayer.push({event:'fiche_officielle_click', fiche:this.closest('.alert')?.id, page:location.pathname});
    });
  });
  // GTM event : scroll 75%
  var sent75 = false;
  window.addEventListener('scroll', function(){
    if (sent75) return;
    var h = document.documentElement;
    if ((h.scrollTop + window.innerHeight) / h.scrollHeight >= 0.75) {
      sent75 = true;
      dataLayer.push({event:'scroll_depth_75', page:location.pathname});
    }
  }, { passive: true });
</script>
</body>
</html>`;
}
