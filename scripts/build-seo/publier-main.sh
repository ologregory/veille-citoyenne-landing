#!/usr/bin/env bash
# Copie vers un checkout de main les pages listées dans pages-publiees.txt, puis commit + push si changement.
# Usage : publier-main.sh <dossier du checkout main> [--dry-run]
# Ne touche à aucun autre fichier de main que : <page>/index.html, <page>/hero.png et sitemap-silo.xml.
set -euo pipefail
MAIN="${1:?dossier du checkout main requis}"
DRY="${2:-}"
SRC="$(cd "$(dirname "$0")/../.." && pwd)"
LISTE="$SRC/scripts/build-seo/pages-publiees.txt"
SEUIL_MIN=100   # garde-fou : la page générale alimentaire compte plusieurs centaines de fiches

n=$(grep -o '<div class="stat"><b>[0-9]*</b>' "$SRC/rappels-alimentaires/index.html" | grep -o '[0-9]*' | head -1 || true)
if [ -z "${n:-}" ] || [ "$n" -lt "$SEUIL_MIN" ]; then
  echo "::error::Garde-fou : ${n:-0} fiches alimentaires (< $SEUIL_MIN). Publication annulée."; exit 1
fi

urls=""
while IFS= read -r p; do
  case "$p" in ''|\#*) continue;; esac
  [ -f "$SRC/$p/index.html" ] || { echo "::error::$p/index.html absent du build. Publication annulée."; exit 1; }
  if grep -q 'NaN/NaN\|noindex' "$SRC/$p/index.html"; then echo "::error::$p : date cassée ou noindex. Publication annulée."; exit 1; fi
  mkdir -p "$MAIN/$p"
  cp "$SRC/$p/index.html" "$MAIN/$p/index.html"
  [ -f "$SRC/$p/hero.png" ] && cp "$SRC/$p/hero.png" "$MAIN/$p/hero.png"
  d=$(grep -o '"dateModified":"[0-9-]*' "$SRC/$p/index.html" | head -1 | grep -o '[0-9-]*$' || true)
  urls="$urls  <url><loc>https://veillecitoyenne.fr/$p/</loc>${d:+<lastmod>$d</lastmod>}</url>
"
done < "$LISTE"
printf '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s</urlset>\n' "$urls" > "$MAIN/sitemap-silo.xml"

cd "$MAIN"
while IFS= read -r p; do
  case "$p" in ''|\#*) continue;; esac
  git add -- "$p/index.html"; [ -f "$p/hero.png" ] && git add -- "$p/hero.png"
done < "$LISTE"
git add -- sitemap-silo.xml
if git diff --cached --quiet; then echo "Aucun changement sur main"; exit 0; fi
git diff --cached --stat | tail -1
autres=$(git diff --cached --name-only | grep -v -E '^(rappels-[a-z0-9/-]+/(index\.html|hero\.png)|sitemap-silo\.xml)$' || true)
if [ -n "$autres" ]; then echo "::error::Fichiers inattendus : $autres"; exit 1; fi
if [ "$DRY" = "--dry-run" ]; then echo "(essai à blanc : ni commit ni push)"; git reset -q; exit 0; fi
git config user.name "silo-bot"; git config user.email "silo-bot@users.noreply.github.com"
git commit -q -m "auto(silo): publication $(date -u +%Y-%m-%dT%H:%MZ)"
git push origin HEAD:main
echo "✓ Publié sur main"
