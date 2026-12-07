# Décisions actées — Silo SEO Veille Citoyenne

Ce document est le garde-fou anti-scope-creep. Il fixe des limites fermes, signées, datées. Toute dérogation demande une re-décision explicite, par écrit, dans ce même fichier.

---

## 07/12/2026 — MVP fermé à 86 pages

- **Périmètre MVP : 86 pages.** Point.
- Toute page #87 attend la Phase 3 (V2, mois 4-9).
- Si une idée "en plus" arrive en Phase 2, elle va dans `IDEAS.md` (à créer), pas dans le silo.
- Signée Greg.

## 07/12/2026 — Archi silo : Option A (fetchers autonomes)

- Les fetchers des APIs officielles (RappelConso, Hub'Eau, BODACC, Odissé, ANSM, etc.) vivent **dans le repo silo** (`scripts/build-seo/lib/`).
- **Jamais** d'appel aux proxies Supabase du backend app depuis le workflow silo.
- Raison : préserver le quota Supabase gratuit (égress JSON silo = 150-200% du quota 2 GB) + découpler le silo des refontes app.
- Si un jour 3 consommateurs partagent la même logique de fetch → extraire un package npm. Pas avant.
- Validé par 3 audits indépendants (archi, découplage, stabilité).

## 07/12/2026 — BODACC propriétaire retiré du périmètre

- Les 4 pages BODACC propriétaire prévues en Phase 2 sont **abandonnées** en l'état.
- Raison : CNIL a tranché (2021-2023, affaires societe.com) — republication indexée Google du BODACC avec noms de personnes physiques = finalité nouvelle → droit à l'effacement obligatoire sous 30 jours → impossible si cache Git public.
- Si on revient dessus un jour : anonymisation complète (secteur / code NAF, personnes morales uniquement, jamais de dirigeants nommés).

## 07/12/2026 — Format "page par ville" eau invalidé

- Les pages "qualité eau [ville]" (Paris/Marseille/Lyon) sont **retirées** du périmètre Phase 2.
- Raison : SERP saturée (Eau de Paris, ARS, UFC-Que Choisir), aucune chance de ranker top 3 sans backlink profile.
- Remplacement : format par **code UDI Hub'Eau** ou par **réseau de distribution** (ex: "Eau du robinet Eau de Paris — PFAS détectés 2026"). Ou par zones moins concurrentielles (Toulouse, Bordeaux).

## 07/12/2026 — Pas de Phase 2 ce soir

- Les 14 pages Phase 2 ne seront pas publiées ce soir (07/12/2026).
- Raison : (a) 7 pages à repenser après audits, (b) bloquant RGPD BODACC à régler, (c) garde-fous techniques à poser (voir `RUNBOOK-SOLO.md`), (d) heure tardive un dimanche soir — risque d'erreurs et de décisions sous-optimales.
- Prochaine session : plan révisé + garde-fous + clauses légales **avant** publication.

---

## Comment ajouter une décision

1. Ajouter une entrée datée ici
2. Expliquer la raison en 2-3 lignes
3. Si c'est une dérogation à une décision précédente, l'écrire explicitement
4. Signer (Greg, ou un co-contributeur si applicable)
