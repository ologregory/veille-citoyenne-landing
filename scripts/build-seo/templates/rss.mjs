// Flux RSS 2.0 par silo — Dublin Core pour la fraîcheur, pubDate RFC-822
// Discover/News adorent les RSS bien formés : signal fraîcheur fort

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));

function rfc822(dateIso) {
  return new Date(dateIso).toUTCString();
}

export function renderRss({ silo, alertes, rssUrl, siteUrl }) {
  const items = alertes.slice(0, 50).map((a) => {
    const guid = `${siteUrl}${silo.parentSlug}fiche/${a.fiche}/`;
    const titre = a.marque ? `${a.produit} — ${a.marque}` : a.produit;
    const desc = `Rappel ${a.risques}. Lot : ${a.lot}. ${a.distributeurs ? "Vendu chez : " + a.distributeurs + "." : ""}`;
    return `  <item>
    <title>${esc(titre)}</title>
    <link>${esc(a.lien_fiche)}</link>
    <guid isPermaLink="false">${esc(guid)}</guid>
    <pubDate>${rfc822(a.date_publication)}</pubDate>
    <dc:date>${a.date_publication}T00:00:00+01:00</dc:date>
    <category>${esc(silo.parentLabel)}</category>
    <description>${esc(desc)}</description>
    ${a.photos?.[0] ? `<enclosure url="${esc(a.photos[0])}" type="image/jpeg" length="0"/>` : ""}
  </item>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(silo.parentLabel)} — Veille Citoyenne</title>
  <link>${esc(siteUrl + silo.parentSlug)}</link>
  <atom:link href="${esc(rssUrl)}" rel="self" type="application/rss+xml"/>
  <description>Rappels officiels de ${esc(silo.parentLabel.toLowerCase())} en France, agrégés depuis RappelConso. Mise à jour en continu.</description>
  <language>fr-FR</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
  <generator>Veille Citoyenne</generator>
${items}
</channel>
</rss>`;
}
