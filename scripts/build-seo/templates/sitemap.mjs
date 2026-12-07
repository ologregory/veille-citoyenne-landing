// Sitemap XML dédié aux pages SEO du silo (dynamique, régénéré à chaque run)
// Référencé dans robots.txt comme sitemap complémentaire du sitemap.xml statique

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));

export function renderSitemap({ siteUrl, entries }) {
  // entries : [{ url, lastmod, changefreq, priority }]
  const items = entries.map((e) => `  <url>
    <loc>${esc(e.url)}</loc>
    ${e.lastmod ? `<lastmod>${esc(e.lastmod)}</lastmod>` : ""}
    ${e.changefreq ? `<changefreq>${esc(e.changefreq)}</changefreq>` : ""}
    ${e.priority ? `<priority>${e.priority}</priority>` : ""}
  </url>`).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>`;
}
