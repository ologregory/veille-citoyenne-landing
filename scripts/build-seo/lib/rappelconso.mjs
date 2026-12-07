// Portage ESM de app_veille_citoyenne/alertes-du-jour/index.ts (dépôt vc-marketing)
// Lit l'API officielle RappelConso V2 "rappelconso-v2-gtin-espaces" (data.economie.gouv.fr)
// Applique la MÊME règle de gravité que l'app (src/utils/severity.ts) et le MÊME mapping domaine.

export const API_RAPPELCONSO = "https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/rappelconso-v2-gtin-espaces/records";
const PAGE = 100;
const PAGES_MAX = 20;

const CRITIQUE = ["listeria", "salmonell", "e. coli", "e.coli", "escherichia", "campylobacter", "clostridium", "staphylocoque",
  "botulisme", "norovirus", "hépatite", "étouffement", "asphyxie", "électrocution", "électrique", "explosion", "incendie",
  "brûlure", "décès", "mort", "noyade", "strangulation", "méningite", "septicémie"];
const SERIEUX = ["allergène", "allergi", "anaphylax", "toxique", "cancéro", "mutagène", "pesticide", "métal lourd", "plomb",
  "cadmium", "mercure", "arsenic", "aflatoxine", "ochratoxine", "mycotoxine", "chimique", "intoxication", "microbiologique",
  "pathogène", "contaminat"];

export function gravite(risques) {
  const r = String(risques ?? "").toLowerCase();
  if (CRITIQUE.some((k) => r.includes(k))) return "critique";
  if (SERIEUX.some((k) => r.includes(k))) return "serieux";
  return "info";
}

const DOMAINE_PAR_CATEGORIE = [
  ["alimentation", "alimentation"],
  ["automobiles", "auto"],
  ["bébés-enfants", "bebe"],
  ["equipements de communication", "maison"],
  ["équipements de communication", "maison"],
  ["appareils électriques", "maison"],
  ["hygiène-beauté", "hygiene"],
  ["maison-habitat", "maison"],
  ["médicaments", "sante"],
  ["vêtements", "mode"],
  ["sports-loisirs", "maison"],
  ["animaux", "autre"],
  ["autres", "autre"],
];
const MOTS_BEBE_ALIMENTATION = ["bébé", "infantile", "nourrisson", "petit pot", "maternisé", "lait de croissance", "aliments pour bébés"];

export function domaine(r) {
  const cat = String(r?.categorie_produit ?? "").toLowerCase();
  const texte = `${r?.libelle ?? ""} ${r?.marque_produit ?? ""} ${r?.sous_categorie_produit ?? ""}`.toLowerCase();
  if (cat.includes("alimentation") && MOTS_BEBE_ALIMENTATION.some((k) => texte.includes(k))) return "bebe";
  for (const [debut, d] of DOMAINE_PAR_CATEGORIE) if (cat.includes(debut)) return d;
  return "autre";
}

const majuscule = (t) => { const s = String(t ?? "").trim(); return s ? s[0].toLocaleUpperCase("fr-FR") + s.slice(1) : ""; };
const liste = (t) => String(t ?? "").replace(/\s*¤\s*/g, ", ").replace(/\s+/g, " ").trim();
const dateFr = (t) => { const m = String(t ?? "").match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : ""; };
const ABREGE = { "date limite de consommation": "DLC", "date de durabilité minimale": "DDM" };

export function identification(ident) {
  const gtins = [], lots = [], dates = [];
  const estGtin = (t) => /^(\d{8}|\d{12,14})$/.test(t.replace(/\s+/g, ""));
  const ajouterGtin = (t) => { const c = t.replace(/\s+/g, ""); if (!gtins.includes(c)) gtins.push(c); };
  for (const brut of (Array.isArray(ident) ? ident : ident ? [ident] : [])) {
    const [tete = "", brutId = "", type = "", date = ""] = String(brut).split("$").map((x) => x.trim());
    const teteGtin = !!tete && estGtin(tete);
    if (teteGtin) ajouterGtin(tete);
    const quand = dateFr(date), nom = ABREGE[type.toLowerCase()] ?? "";
    if (quand) { const d = `${nom ? nom + " " : ""}${quand}`; if (!dates.includes(d)) dates.push(d); }
    const id = brutId.replace(/^lot\s*(?:n°|no|:)?\s*/i, "");
    if (!id) continue;
    if (!teteGtin && estGtin(id)) { ajouterGtin(id); continue; }
    const lot = quand ? `${id} (${nom ? nom + " " : ""}${quand})` : id;
    if (!lots.includes(lot)) lots.push(lot);
  }
  return { gtin: gtins.join(", "), lot: lots.join("; "), date_limite: dates.length === 1 ? dates[0] : "" };
}

export function photos(t) {
  return String(t ?? "").split(/[\s|]+/).filter((u) => /^https:\/\/rappel\.conso\.gouv\.fr\/[\w\-./]+\.(jpe?g|png|webp)$/i.test(u)).slice(0, 3);
}

export function mapper(r) {
  const { gtin, lot, date_limite } = identification(r.identification_produits);
  const marque = String(r.marque_produit ?? "").trim().toLowerCase() === "sans marque" ? "" : majuscule(r.marque_produit);
  return {
    fiche: String(r.numero_fiche ?? ""),
    version: Number(r.numero_version) || 1,
    criticite: gravite(r.risques_encourus),
    categorie: majuscule(r.categorie_produit),
    categorie_raw: String(r.categorie_produit ?? ""),
    domaine: domaine(r),
    sous_categorie: String(r.sous_categorie_produit ?? ""),
    produit: majuscule(liste(r.libelle || r.modeles_ou_references)),
    motif: majuscule(r.motif_rappel),
    marque,
    marque_raw: String(r.marque_produit ?? "").trim().toLowerCase(),
    risques: majuscule(r.risques_encourus),
    distributeurs: majuscule(liste(r.distributeurs)),
    distributeurs_raw: String(r.distributeurs ?? "").toLowerCase(),
    lot,
    gtin,
    date_limite,
    photos: photos(r.liens_vers_les_images),
    lien_fiche: String(r.lien_vers_la_fiche_rappel ?? ""),
    date_publication: r.date_publication,
  };
}

/** Récupère toutes les fiches depuis `depuisISO` via l'API paginée Opendatasoft v2.1. */
export async function fetchAlertes({ depuisISO, log = () => {} } = {}) {
  const defaut = new Date(Date.now() - 90 * 864e5); // par défaut, 90 jours en arrière
  const d = depuisISO ? new Date(depuisISO) : defaut;
  const iso = d.toISOString().replace(/\.\d{3}Z$/, "Z");
  log(`fetch RappelConso depuis ${iso}`);
  const fiches = [];
  for (let page = 0; page < PAGES_MAX; page++) {
    const params = new URLSearchParams({
      where: `date_publication >= date'${iso}'`,
      order_by: "date_publication ASC, id ASC",
      limit: String(PAGE),
      offset: String(page * PAGE),
    });
    const url = `${API_RAPPELCONSO}?${params}`;
    const r = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(`RappelConso HTTP ${r.status} à la page ${page}`);
    const data = await r.json();
    if (!data || !Array.isArray(data.results)) throw new Error("réponse RappelConso illisible");
    fiches.push(...data.results);
    const total = Number(data.total_count ?? 0);
    log(`  page ${page} : +${data.results.length} fiches (total agrégé ${fiches.length} / ${total})`);
    if (data.results.length < PAGE || fiches.length >= total) break;
  }
  // dédoublonne : une fiche = dernière version
  const vues = new Map();
  for (const a of fiches.map(mapper)) {
    if (!a.fiche) continue;
    const avant = vues.get(a.fiche);
    if (!avant || a.version > avant.version) vues.set(a.fiche, a);
  }
  const alertes = [...vues.values()].sort((a, b) => b.date_publication.localeCompare(a.date_publication));
  log(`→ ${alertes.length} fiches uniques récupérées`);
  return alertes;
}
