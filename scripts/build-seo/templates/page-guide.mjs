// Template pour une page guide éditorial — pas de liste auto, pas de hero fetché
// Même shell HTML que page-liste.mjs mais contenu entièrement rédigé

const CMP_HEAD = `<!-- Google Consent Mode v2 : defaut tout refuse (conforme CNIL par defaut) -->
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied','wait_for_update':500});
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/tarteaucitronjs/1.34.0/tarteaucitron.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/tarteaucitronjs/1.34.0/tarteaucitron.services.min.js"></script>
<script>
tarteaucitron.init({"privacyUrl":"/confidentialite.html","bodyPosition":"bottom","hashtag":"#tarteaucitron","cookieName":"tarteaucitron","orientation":"middle","groupServices":false,"showDetailsOnClick":true,"serviceDefaultState":"wait","showAlertSmall":false,"cookieslist":false,"closePopup":false,"showIcon":true,"iconPosition":"BottomRight","adblocker":false,"DenyAllCta":true,"AcceptAllCta":true,"highPrivacy":true,"handleBrowserDNTRequest":false,"removeCredit":false,"moreInfoLink":true,"useExternalCss":false,"useExternalJs":false,"readmoreLink":"","mandatory":true,"mandatoryCta":true});
tarteaucitron.user.googletagmanagerId = 'GTM-WLG9ST8N';
(tarteaucitron.job = tarteaucitron.job || []).push('googletagmanager');
document.addEventListener('googletagmanager_added', function() { gtag('consent', 'update', {'ad_storage':'granted','ad_user_data':'granted','ad_personalization':'granted','analytics_storage':'granted'}); });
document.addEventListener('googletagmanager_removed', function() { gtag('consent', 'update', {'ad_storage':'denied','ad_user_data':'denied','ad_personalization':'denied','analytics_storage':'denied'}); });
</script>`;

const GTM_BODY = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WLG9ST8N" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" }[c]));

export function renderPageGuide({
  slugPage,       // "/guides/scanner-code-barres/"
  title,          // meta title
  h1,             // H1 affiché
  h1Highlight,    // mot en bleu dans le H1 (optionnel)
  description,    // meta description
  eyebrow,        // petit label en haut
  breadcrumb,     // [{name, url}]
  lead,           // paragraphe d'intro
  contentHtml,    // le gros HTML éditorial (plusieurs blocs, h2, p, ul, etc.)
  heroImageUrl,   // URL absolue de l'image OG (réutilise /og-image.png si pas spécifique)
  heroImageAlt,
  datePublished,
  dateModified,
  faq,            // tableau { q, r }
  related,        // tableau { url, titre, resume }
  author = { name: "Rédaction Veille Citoyenne", url: "https://veillecitoyenne.fr/qui-sommes-nous.html" },
}) {
  const SITE = "https://veillecitoyenne.fr";
  const urlPage = SITE + slugPage;
  const dateFr = (iso) => { const d = new Date(iso); return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`; };

  const schemas = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumb.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: b.url })) },
    {
      "@context": "https://schema.org", "@type": "Article", headline: title, description, url: urlPage,
      datePublished, dateModified, inLanguage: "fr-FR",
      author: { "@type": "Person", name: author.name, url: author.url },
      publisher: { "@type": "Organization", name: "Veille Citoyenne", url: SITE + "/" },
      image: heroImageUrl, mainEntityOfPage: urlPage,
    },
    ...(faq && faq.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.r } })) }] : []),
  ];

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
<meta property="og:type" content="article">
<meta property="og:site_name" content="Veille Citoyenne">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(urlPage)}">
<meta property="og:image" content="${esc(heroImageUrl)}">
<meta property="og:locale" content="fr_FR">
<meta property="article:published_time" content="${datePublished}">
<meta property="article:modified_time" content="${dateModified}">
<meta property="article:author" content="${esc(author.name)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(heroImageUrl)}">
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
  .wrap{max-width:780px;margin:0 auto;padding:0 26px}
  h1,h2,h3{font-family:var(--display);font-weight:700;letter-spacing:-0.03em;line-height:1.15}
  nav{position:sticky;top:0;z-index:60;background:rgba(245,246,250,.85);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
  .nav-inner{max-width:1080px;margin:0 auto;padding:15px 28px;display:flex;align-items:center;justify-content:space-between}
  .brand{display:flex;align-items:center;gap:11px;font-weight:700;font-size:1.15rem;font-family:var(--display);letter-spacing:-.02em}
  .mark{width:32px;height:32px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:13px;position:relative;font-weight:700}
  .nav-links{display:flex;align-items:center;gap:28px;font-size:.92rem}
  .nav-links a:not(.nav-cta){color:var(--muted);font-weight:500}
  .nav-links a:not(.nav-cta):hover{color:var(--ink)}
  .nav-cta{font-weight:600;border-bottom:1.5px solid var(--primary);padding-bottom:2px;color:var(--ink)}
  @media(max-width:820px){.nav-links a:not(.nav-cta){display:none}}
  .page-hero{padding:72px 0 36px}
  .crumb{display:inline-flex;align-items:center;gap:8px;font-size:.82rem;color:var(--muted);margin-bottom:22px;font-weight:500;flex-wrap:wrap}
  .crumb a:hover{color:var(--primary)}
  .crumb .arr{color:var(--primary)}
  .eyebrow{font-size:.78rem;letter-spacing:.18em;text-transform:uppercase;color:var(--primary);font-weight:700;margin-bottom:16px}
  .page-hero h1{font-size:clamp(2rem,5.6vw,3.2rem);font-weight:700;letter-spacing:-.03em}
  .page-hero h1 .vio{color:var(--primary)}
  .page-hero .lead{font-size:1.14rem;color:var(--muted);max-width:54ch;margin-top:20px;line-height:1.6}
  .content{padding:14px 0 80px}
  .content h2{font-size:1.5rem;margin:40px 0 16px;letter-spacing:-.02em;padding-top:14px;border-top:1px solid var(--line)}
  .content h2:first-child{border-top:none;padding-top:0;margin-top:0}
  .content h3{font-size:1.14rem;margin:26px 0 10px;letter-spacing:-.01em}
  .content p{font-size:1.06rem;color:#3a3947;line-height:1.72;margin-bottom:16px}
  .content ul,.content ol{padding-left:24px;margin-bottom:16px}
  .content li{font-size:1.06rem;color:#3a3947;line-height:1.72;margin-bottom:8px}
  .content strong{font-weight:600;color:var(--ink)}
  .content a{color:var(--primary);font-weight:500;border-bottom:1px solid transparent;transition:border-color .2s}
  .content a:hover{border-bottom-color:var(--primary)}
  .callout{background:var(--primary-soft);border-left:4px solid var(--primary);border-radius:0 12px 12px 0;padding:18px 22px;margin:22px 0}
  .callout p{margin:0;font-size:1.04rem;color:var(--ink)}
  .callout b{color:var(--primary)}
  .warning{background:#FFF4D6;border-left:4px solid #E6A700;border-radius:0 12px 12px 0;padding:18px 22px;margin:22px 0}
  .warning p{margin:0;font-size:1.04rem;color:#5a4500}
  .warning b{color:#8a5a00}
  .signature{display:flex;align-items:center;gap:14px;margin-top:40px;padding-top:24px;border-top:1px solid var(--line)}
  .sig-av{width:44px;height:44px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-family:var(--display);font-weight:700;font-size:1rem}
  .sig-meta b{display:block;font-family:var(--display);font-weight:600;font-size:1rem}
  .sig-meta span{font-size:.86rem;color:var(--muted)}
  .endcta{background:var(--paper);border:1px solid var(--line);border-radius:0 16px 16px 16px;padding:34px;text-align:center;margin:40px 0 0}
  .endcta h3{font-size:1.4rem;margin-bottom:10px;letter-spacing:-.02em}
  .endcta p{color:var(--muted);margin-bottom:22px;font-size:1rem}
  .btn-ink{display:inline-flex;align-items:center;gap:10px;background:var(--ink);color:var(--bg);font-family:var(--sans);font-size:.95rem;font-weight:600;padding:14px 28px;border-radius:999px;transition:transform .25s,background .25s;border:none;cursor:pointer}
  .btn-ink:hover{transform:translateY(-3px);background:var(--primary)}
  footer{background:var(--primary);color:#fff;padding:60px 0 32px}
  .foot-wrap{max-width:1080px;margin:0 auto;padding:0 28px}
  .foot-top{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:34px;margin-bottom:46px}
  .foot-brand{font-family:var(--display);font-weight:700;font-size:1.3rem;letter-spacing:-.02em;margin-bottom:12px;color:#fff}
  .foot-tag{color:rgba(255,255,255,.82);font-size:.9rem;max-width:30ch}
  .foot-col h4{font-family:var(--display);font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:#fff;margin-bottom:14px;font-weight:700}
  .foot-col a{display:block;color:rgba(255,255,255,.8);font-size:.9rem;padding:5px 0;transition:padding-left .25s,color .25s}
  .foot-col a:hover{color:#fff;padding-left:5px}
  .foot-bottom{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;padding-top:22px;border-top:1px solid rgba(255,255,255,.25);font-size:.76rem;color:rgba(255,255,255,.7)}
  @media(max-width:760px){.foot-top{grid-template-columns:1fr;gap:28px;margin-bottom:34px;text-align:center}.foot-tag{margin:0 auto;text-align:center}.foot-col a{text-align:center}.foot-bottom{flex-direction:column;gap:8px;text-align:center}}
  .faq details{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:16px 20px;margin-bottom:10px}
  .faq summary{font-family:var(--display);font-weight:600;font-size:1rem;cursor:pointer}
  .faq details p{font-size:.98rem;margin-top:12px;line-height:1.7}
  .related{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
  .related a{display:block;background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:12px 16px;font-size:.94rem;font-weight:500;transition:transform .2s,border-color .2s}
  .related a:hover{border-color:var(--primary);transform:translateY(-2px)}
  .related small{display:block;color:var(--muted);font-weight:400;font-size:.76rem;margin-top:3px}
  @media(max-width:600px){.related{grid-template-columns:1fr}}
</style>
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s, null, 0)}</script>`).join("\n")}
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
    ${breadcrumb.map((b, i) => i < breadcrumb.length - 1 ? `<a href="${esc(b.url.replace("https://veillecitoyenne.fr", ""))}">${esc(b.name)}</a> <span class="arr">&rsaquo;</span>` : `<span>${esc(b.name)}</span>`).join(" ")}
  </div>
  ${eyebrow ? `<div class="eyebrow">${esc(eyebrow)}</div>` : ""}
  <h1>${h1Highlight ? esc(h1).replace(esc(h1Highlight), `<span class="vio">${esc(h1Highlight)}</span>`) : esc(h1)}</h1>
  <p class="lead">${esc(lead)}</p>
</header>

<main class="content wrap">
${contentHtml}

<div class="signature">
  <div class="sig-av">V</div>
  <div class="sig-meta">
    <b><a href="${esc(author.url)}">${esc(author.name)}</a></b>
    <span>Publié le ${dateFr(datePublished)} · mis à jour le ${dateFr(dateModified)}</span>
  </div>
</div>

<div class="endcta">
  <h3>L'app qui surveille les rappels pour vous</h3>
  <p>Notifications push, scanner de code-barres, 17 sources officielles agrégées.</p>
  <a class="btn-ink" href="/#telecharger" onclick="dataLayer.push({event:'cta_download_click',page:location.pathname,position:'endcta'})">Télécharger l'application</a>
</div>

${faq && faq.length ? `
<div style="margin-top:50px" class="faq">
  <h2>Questions fréquentes</h2>
  ${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.r)}</p></details>`).join("")}
</div>` : ""}

${related && related.length ? `
<div style="margin-top:40px">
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
        <p class="foot-tag">L'application qui rend les alertes officielles visibles et accessibles &agrave; tous. Sans donn&eacute;e, sans publicit&eacute;.</p>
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
  var sent75 = false;
  window.addEventListener('scroll', function(){
    if (sent75) return;
    var h = document.documentElement;
    if ((h.scrollTop + window.innerHeight) / h.scrollHeight >= 0.75) { sent75 = true; dataLayer.push({event:'scroll_depth_75', page:location.pathname}); }
  }, { passive: true });
</script>
</body>
</html>`;
}
