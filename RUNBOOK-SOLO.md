# Runbook solo — Silo SEO Veille Citoyenne

Ce document permet à Greg (ou tout dev solo) de reprendre la main sans assistance IA, de débugger un cron qui plante, et de savoir où chercher. Mis à jour quand quelque chose change.

---

## État au 07/12/2026

- **49 pages publiées** sur la branche `seo-silo` (pas sur `main`, donc pas en prod)
- **Workflow cron** : `.github/workflows/silo-rebuild.yml`, toutes les 2h, génère le silo et push sur `seo-silo`
- **Prod** (`main`) : inchangée, toujours la version pré-silo. Merger `seo-silo → main` quand tout est validé.

---

## Structure du repo

```
veille-citoyenne-landing/
├── .github/workflows/
│   └── silo-rebuild.yml          # Cron 2h, génère et push le silo
├── scripts/build-seo/
│   ├── build.mjs                 # Entry point du pipeline
│   ├── build-guides.mjs          # Génération guides éditoriaux statiques
│   ├── config.mjs                # 24 silos auto définitions (filtres, intro, FAQ)
│   ├── lib/
│   │   ├── rappelconso.mjs       # Fetcher RappelConso (APi opendatasoft v2.1)
│   │   ├── photos.mjs            # Download photos + data URL
│   │   └── indexnow.mjs          # Ping IndexNow
│   ├── templates/
│   │   ├── hero.mjs              # Satori hero 1200×630
│   │   ├── page-liste.mjs        # Template page silo (listes rappels)
│   │   ├── page-guide.mjs        # Template page guide éditorial
│   │   ├── rss.mjs               # Flux RSS
│   │   └── sitemap.mjs           # Sitemap SEO
│   └── package.json              # satori + @resvg/resvg-js
├── rappels-alimentaires/         # Sortie HTML des silos alim
├── rappels-automobiles/
├── rappels-bebe-enfant/
├── rappels-maison-hygiene-mode/
├── alertes-medicaments/
├── arnaques-finances/
├── epidemies/
├── guides/
├── qualite-eau-robinet/
├── dossiers/
├── rss/                          # RSS 2.0 silos
├── sitemap-seo.xml               # Sitemap généré
├── robots.txt                    # Déclare sitemap-seo.xml
└── [KEY].txt                     # Clé IndexNow (publique)
```

---

## Sources de données officielles utilisées

| Silo/Page | API source | Endpoint |
|---|---|---|
| Rappels alim/bébé/maison/auto | **RappelConso** (data.economie.gouv.fr) | `https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/rappelconso-v2-gtin-espaces/records` |
| (Phase 2) Qualité eau | **Hub'Eau** | `https://hubeau.eaufrance.fr/api/v1/qualite_eau_potable/` |
| (Phase 2) BODACC | **BODACC** opendatasoft | `https://bodacc-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/annonces-commerciales/records` |
| (Phase 2) Épidémies | **Santé Publique France** (Odissé) | Bulletins hebdo (pas d'API JSON propre, scrape prudent) |
| (Phase 2) Médicaments | **ANSM** | RSS + pages HTML (pas d'API JSON propre) |

**Règles d'hygiène API** :
- Toujours un User-Agent explicite : `VeilleCitoyenne-SEO/1.0 (+contact@veillecitoyenne.fr)`
- Backoff exponentiel sur 429 et 5xx
- Timeout 10s par requête
- Jamais de secret API hardcodé dans le repo (secrets GitHub Actions uniquement)

---

## Comment lancer le pipeline manuellement

```bash
cd scripts/build-seo
npm install
INDEXNOW_ENABLED=0 node build.mjs      # génère tous les silos auto
node build-guides.mjs                   # génère les guides éditoriaux
```

Le résultat : des fichiers HTML dans les dossiers racine, un `sitemap-seo.xml` mis à jour.

## Comment trigger le workflow GitHub manuellement

```bash
gh workflow run silo-rebuild.yml --ref seo-silo --repo ologregory/veille-citoyenne-landing
gh run list --workflow=silo-rebuild.yml --repo ologregory/veille-citoyenne-landing --limit 1
```

## Comment voir les issues auto-créées si le cron plante

```bash
gh issue list --label silo-fail --repo ologregory/veille-citoyenne-landing
```

Fermer l'issue manuellement après résolution.

---

## Pannes fréquentes et comment les résoudre

### "Le cron plante toutes les 2h"
1. Aller dans Actions → silo-rebuild → voir le dernier run échoué
2. Souvent causes : API RappelConso timeout, Satori sur photo exotique, quota GitHub Actions dépassé
3. Pour Satori : déjà géré par retry sans photo dans `build.mjs`. Si récurrent, ajouter la photo à une liste `SKIP_PHOTOS` en dur
4. Pour timeout API : augmenter le timeout dans `lib/rappelconso.mjs`

### "IndexNow renvoie HTTP 403"
Normal tant que `seo-silo` n'est pas mergé sur `main`. La clé `.txt` doit être accessible sur `veillecitoyenne.fr`. Quand mergé, ajouter `INDEXNOW_ENABLED=1` dans `env:` du workflow.

### "Le repo gonfle"
À implémenter Phase 2 : sortir le cache des payloads JSON en branche orpheline `seo-cache` ou bucket externe.

### "Une page a du contenu obsolète"
1. Vérifier dernière exécution du cron (Actions)
2. Si récente : peut-être cache Vercel. Forcer un redeploy depuis Vercel dashboard
3. Si ancienne : le cron a planté, voir "Le cron plante" ci-dessus

### "Un lot BODACC/AMF m'a envoyé un courrier de déréférencement"
- Pour l'AMF : vérifier qu'on cite bien la société (personne morale) et pas le dirigeant. Si cas mal géré, retirer la mention immédiatement et push sur `main`.
- Pour le BODACC : voir `DECISIONS.md` — on ne doit pas avoir publié de BODACC. Si c'est le cas, c'est un bug — retirer la page, rewrite l'historique Git (`git filter-repo`), force-push.
- Dans les deux cas : envoyer un email de confirmation sous 30 jours maximum (RGPD).

---

## Qui contacter

- **Pour le SEO technique** : docs Google Search Central (schema.org, Discover).
- **Pour les APIs officielles** : data.gouv.fr (RappelConso), hubeau.eaufrance.fr (Hub'Eau), ansm.sante.fr (ANSM).
- **Pour les questions juridiques** : ALTIJ (avocat du projet).
- **Pour la CNIL** (cas BODACC/AMF/RGPD) : cnil.fr, guichet dédié aux PME.

---

## Dépendances externes

- **GitHub Actions** : plan gratuit, 2000 min/mois. Actuellement ~200/mois.
- **Vercel** : plan gratuit (project-wcckx), sert `main`. La branche `seo-silo` a sa propre URL de preview.
- **Supabase** (backend de l'app, pas du silo) : plan gratuit, pas sollicité par le silo.
- **Satori + Resvg** : npm, local au workflow. Pas d'externe.

## Secrets GitHub Actions utilisés

- `GITHUB_TOKEN` (auto, scope `contents: write`) : pour push sur `seo-silo` et créer des issues.
- Aucun autre secret aujourd'hui. Si besoin d'une clé API, utiliser `::add-mask::` systématiquement.

---

## Documents compagnons
- `DECISIONS.md` — garde-fou anti-scope-creep, décisions actées
- `claude/silo-seo.md` (dans le projet Claude) — vision stratégique, phasage, audits
