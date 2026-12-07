// Télécharge une photo RappelConso et l'inline en data URL pour Satori
// Cache local en mémoire (par URL) pour éviter de refetcher dans une même run

const cache = new Map();

export async function fetchPhotoAsDataUrl(url, { timeoutMs = 10000, log = () => {} } = {}) {
  if (!url) return null;
  if (cache.has(url)) return cache.get(url);
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
    if (!r.ok) {
      log(`  photo HTTP ${r.status} : ${url}`);
      cache.set(url, null);
      return null;
    }
    const buf = Buffer.from(await r.arrayBuffer());
    const mime = r.headers.get("content-type") || (url.match(/\.(jpe?g|png|webp)/i)?.[1] === "png" ? "image/png" : "image/jpeg");
    const dataUrl = `data:${mime};base64,${buf.toString("base64")}`;
    cache.set(url, dataUrl);
    return dataUrl;
  } catch (e) {
    log(`  photo erreur : ${url} — ${e.message}`);
    cache.set(url, null);
    return null;
  }
}
