// IndexNow — notifie Bing/Google/Yandex des nouvelles URLs
// Clé publique à poser à la racine du site (fichier `<key>.txt` contenant la clé)
// Doc : https://www.indexnow.org/

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/IndexNow";

export async function pingIndexNow({ host, key, keyLocation, urls, log = () => {} } = {}) {
  if (!urls || urls.length === 0) return { ok: true, skipped: true };
  try {
    const body = JSON.stringify({ host, key, keyLocation, urlList: urls.slice(0, 10000) });
    const r = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body,
      signal: AbortSignal.timeout(15000),
    });
    if (r.ok || r.status === 202) {
      log(`IndexNow OK : ${urls.length} URLs envoyées (statut ${r.status})`);
      return { ok: true, status: r.status };
    }
    const txt = await r.text().catch(() => "");
    log(`IndexNow erreur HTTP ${r.status} : ${txt.slice(0, 200)}`);
    return { ok: false, status: r.status, body: txt };
  } catch (e) {
    log(`IndexNow erreur : ${e.message}`);
    return { ok: false, error: e.message };
  }
}
