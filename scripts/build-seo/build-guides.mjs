// Génère les pages guides éditoriales (pas de cron — tourne à la main)
// Usage : node scripts/build-seo/build-guides.mjs (depuis la racine du repo ou depuis scripts/build-seo)

import { writeFileSync, mkdirSync } from "fs";
import { renderPageGuide } from "./templates/page-guide.mjs";

const REPO_ROOT = new URL("../../", import.meta.url).pathname;
const SITE = "https://veillecitoyenne.fr";
const AUTHOR = { name: "Rédaction Veille Citoyenne", url: "https://veillecitoyenne.fr/qui-sommes-nous.html" };
const NOW = "2026-12-07T18:00:00+01:00";

// ============================================================================
// GUIDE 1 — J'ai mangé un produit rappelé, que faire ?
// ============================================================================
const guide1 = {
  slugPage: "/rappels-alimentaires/produit-rappele-consomme-que-faire/",
  title: "Produit rappelé : ce qu'indiquent les sources officielles",
  h1: "Produit rappelé : ce qu'indiquent les sources officielles",
  h1Highlight: "sources officielles",
  description: "Produit rappelé en votre possession ou déjà consommé : les étapes indiquées par service-public.gouv.fr, avec les sources.",
  eyebrow: "Rappels",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Rappels alimentaires", url: SITE + "/rappels-alimentaires/" },
    { name: "Produit rappelé", url: SITE + "/rappels-alimentaires/produit-rappele-consomme-que-faire/" },
  ],
  lead: "Service-public.gouv.fr indique la marche à suivre lorsqu'on possède un produit rappelé. Cette page la reprend telle quelle. Elle ne donne aucun conseil médical.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne",
  datePublished: NOW,
  dateModified: "2026-12-08T17:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Les étapes indiquées par service-public.gouv.fr</h2>
<p>Dans une <a href="https://www.service-public.gouv.fr/particuliers/actualites/A18561" target="_blank" rel="noopener">page publiée le 27 octobre 2025</a>, service-public.gouv.fr indique, pour une personne qui possède un produit rappelé :</p>
<ul>
  <li>ne plus utiliser le produit et le mettre immédiatement de côté ;</li>
  <li>vérifier les informations sur <a href="https://rappel.conso.gouv.fr" target="_blank" rel="noopener">rappel.conso.gouv.fr</a> : photo, numéro de lot, marque, distributeur ;</li>
  <li>suivre les instructions : retour en magasin, destruction du produit ou contact avec le fabricant ;</li>
  <li>surveiller son état de santé en cas d'exposition ou de symptômes inhabituels ;</li>
  <li>conserver les preuves d'achat (ticket de caisse, emballage, photos) ;</li>
  <li>informer son entourage.</li>
</ul>
<h2>Où trouver les consignes propres à chaque rappel</h2>
<p>L'Institut national de la consommation renvoie, pour chaque rappel, à la rubrique « Informations pratiques concernant le rappel » de la fiche publiée sur RappelConso.</p>
<p>Les sources consultées ne donnent pas de conduite médicale générale. Cette page n'en donne pas non plus.</p>

<h2>Sources</h2>
<ul>
  <li>Service-public.gouv.fr, <a href="https://www.service-public.gouv.fr/particuliers/actualites/A18561" target="_blank" rel="noopener">« RappelConso recense les rappels de produits dangereux ou défectueux »</a>, publié le 27 octobre 2025.</li>
  <li>Institut national de la consommation, <a href="https://www.inc-conso.fr/content/rappels-de-produits-comment-ca-marche" target="_blank" rel="noopener">« Rappels de produits, comment ça marche ? »</a>, page consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Que faire si l'on possède un produit rappelé ?", r: "Service-public.gouv.fr indique de ne plus l'utiliser, de vérifier les informations sur rappel.conso.gouv.fr, de suivre les instructions du rappel, de surveiller son état de santé, de conserver les preuves d'achat et d'informer son entourage." }
  ],
  related: [
    { url: "/rappels-alimentaires/remboursement-produit-rappele/", titre: "Remboursement d'un produit rappelé", resume: "Ce que disent les sources officielles" },
    { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Rappels publiés sur RappelConso" }
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDE 2 — Se faire rembourser un produit rappelé
// ============================================================================
const guide2 = {
  slugPage: "/rappels-alimentaires/remboursement-produit-rappele/",
  title: "Remboursement d'un produit rappelé : ce que disent les sources officielles",
  h1: "Remboursement d'un produit rappelé : les sources officielles",
  h1Highlight: "Remboursement",
  description: "Remboursement ou échange d'un produit rappelé : ce qu'indiquent le ministère de l'Économie, l'Institut national de la consommation et service-public.gouv.fr.",
  eyebrow: "Rappels",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Rappels alimentaires", url: SITE + "/rappels-alimentaires/" },
    { name: "Remboursement", url: SITE + "/rappels-alimentaires/remboursement-produit-rappele/" },
  ],
  lead: "Les modalités de remboursement d'un produit rappelé figurent dans chaque fiche de rappel. Cette page reprend ce qu'en disent les sources officielles, sans rien y ajouter.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne",
  datePublished: NOW,
  dateModified: "2026-12-08T17:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Ce qu'indiquent les sources</h2>
<p>Selon l’<a href="https://www.inc-conso.fr/content/rappels-de-produits-comment-ca-marche" target="_blank" rel="noopener">Institut national de la consommation</a>, la personne qui a acheté un produit concerné par un rappel doit soit le détruire, soit le retourner en magasin afin d'obtenir un remboursement ou un échange.</p>
<p>La <a href="https://www.economie.gouv.fr/cedef/fiches-pratiques/retrait-rappel-produits-dangereux" target="_blank" rel="noopener">fiche pratique du ministère de l'Économie</a>, datée du 30 mars 2026, cite parmi les suites possibles le retour du produit en magasin pour remboursement et la destruction du produit selon les instructions fournies.</p>

<h2>Les modalités propres à chaque rappel</h2>
<p>L'Institut national de la consommation renvoie à la rubrique « Informations pratiques concernant le rappel » de la fiche publiée sur <a href="https://rappel.conso.gouv.fr" target="_blank" rel="noopener">RappelConso</a>.</p>

<h2>Les preuves d'achat</h2>
<p>Service-public.gouv.fr indique de conserver les preuves d'achat (ticket de caisse, emballage, photos). Le ministère de l'Économie précise qu'elles pourront servir en cas de réclamation ou de suivi.</p>
<p>Les sources consultées n'indiquent ni délai, ni règle générale sur le remboursement sans ticket de caisse. Cette page n'en indique pas non plus.</p>

<h2>En cas de litige</h2>
<p>Le ministère de l'Économie indique que des associations de consommateurs agréées peuvent apporter leur aide.</p>

<h2>Sources</h2>
<ul>
  <li>Institut national de la consommation, <a href="https://www.inc-conso.fr/content/rappels-de-produits-comment-ca-marche" target="_blank" rel="noopener">« Rappels de produits, comment ça marche ? »</a>, page consultée le 08/12/2026.</li>
  <li>Ministère de l'Économie, <a href="https://www.economie.gouv.fr/cedef/fiches-pratiques/retrait-rappel-produits-dangereux" target="_blank" rel="noopener">fiche pratique sur le retrait et le rappel de produits dangereux</a>, datée du 30 mars 2026.</li>
  <li>Service-public.gouv.fr, <a href="https://www.service-public.gouv.fr/particuliers/actualites/A18561" target="_blank" rel="noopener">« RappelConso recense les rappels de produits dangereux ou défectueux »</a>, publié le 27 octobre 2025.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Un produit rappelé est-il remboursé ?", r: "Selon l'Institut national de la consommation, le produit concerné doit être soit détruit, soit retourné en magasin afin d'obtenir un remboursement ou un échange. Les modalités figurent dans la fiche de rappel publiée sur RappelConso." }
  ],
  related: [
    { url: "/rappels-alimentaires/produit-rappele-consomme-que-faire/", titre: "Produit rappelé", resume: "Les étapes indiquées par service-public.gouv.fr" },
    { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Rappels publiés sur RappelConso" }
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDE 3 — Scanner un produit pour vérifier un rappel
// ============================================================================
const guide3 = {
  slugPage: "/guides/scanner-code-barres/",
  title: "Scanner un code-barres pour chercher un rappel : fonctionnement et limites",
  h1: "Scanner un code-barres pour chercher un rappel",
  h1Highlight: "code-barres",
  description: "Comment fonctionne le scan de code-barres de Veille Citoyenne, sur quelles données il s'appuie et quelles sont ses limites.",
  eyebrow: "Guide",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Scanner un produit", url: SITE + "/guides/scanner-code-barres/" },
  ],
  lead: "L'application Veille Citoyenne lit un code-barres avec la caméra et le cherche dans les rappels publiés en France sur RappelConso, puis dans les alertes européennes Safety Gate récentes lorsque leur code-barres est renseigné. Cette page décrit ce fonctionnement et ses limites.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne",
  datePublished: NOW,
  dateModified: "2026-12-08T17:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Les données utilisées</h2>
<p>La DGCCRF met à disposition sur <a href="https://www.data.gouv.fr/datasets/rappelconso-v2-rappels-de-produits" target="_blank" rel="noopener">data.gouv.fr</a> la liste des fiches de rappel publiées sur RappelConso, avec les codes-barres (GTIN) des produits. L'application construit son index de codes-barres à partir de ces données.</p>

<h2>Le fonctionnement dans l'application</h2>
<p>L'écran de scan demande l'accès à la caméra, lit le code-barres et le cherche dans cet index. Si le code figure dans une fiche de rappel, l'application ouvre la fiche la plus récente.</p>
<p>Si le code ne figure pas dans l'index RappelConso, l'application le cherche aussi dans les alertes européennes Safety Gate qu'elle a chargées récemment. Cette seconde recherche ne porte pas sur l'historique complet de Safety Gate et ne fonctionne que pour les alertes dont le code-barres est renseigné.</p>

<h2>Les limites</h2>
<p>Lorsque rien n'est trouvé, l'application affiche « Aucun rappel pour ce code-barres » et précise qu'un produit rappelé peut porter un code-barres différent de celui déclaré dans le rappel.</p>
<p>L'absence de résultat ne garantit donc pas qu'un produit n'est pas rappelé.</p>

<h2>Sans application</h2>
<p>Le site officiel <a href="https://rappel.conso.gouv.fr" target="_blank" rel="noopener">rappel.conso.gouv.fr</a> publie une fiche pour chaque rappel. Selon service-public.gouv.fr, on y vérifie notamment la photo, le numéro de lot, la marque et le distributeur.</p>

<h2>Sources</h2>
<ul>
  <li>DGCCRF, <a href="https://www.data.gouv.fr/datasets/rappelconso-v2-rappels-de-produits" target="_blank" rel="noopener">jeu de données « RappelConso V2, rappels de produits »</a> sur data.gouv.fr.</li>
  <li>Service-public.gouv.fr, <a href="https://www.service-public.gouv.fr/particuliers/actualites/A18561" target="_blank" rel="noopener">« RappelConso recense les rappels de produits dangereux ou défectueux »</a>, publié le 27 octobre 2025.</li>
  <li>Code de l'application Veille Citoyenne, lu le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Un scan sans résultat garantit-il que le produit n'est pas rappelé ?", r: "Non. L'application précise qu'un produit rappelé peut porter un code-barres différent de celui déclaré dans le rappel." }
  ],
  related: [
    { url: "/rappels-alimentaires/produit-rappele-consomme-que-faire/", titre: "Produit rappelé", resume: "Les étapes indiquées par service-public.gouv.fr" },
    { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Rappels publiés sur RappelConso" }
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDE 5 (sensible — à relire) — Airbags Takata : véhicules concernés, stop drive
// ============================================================================
const guide5 = {
  slugPage: "/rappels-automobiles/airbags-takata/",
  title: "Airbags Takata : comment vérifier son véhicule (stop drive)",
  h1: "Airbags Takata : vérifier son véhicule et stop drive",
  h1Highlight: "stop drive",
  description: "Airbags Takata : comment vérifier son véhicule avec le numéro VIN et ce que disent les sources officielles sur le stop drive et la prise en charge.",
  eyebrow: "Dossier automobile",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Rappels automobiles", url: SITE + "/rappels-automobiles/" },
    { name: "Airbags Takata", url: SITE + "/rappels-automobiles/airbags-takata/" },
  ],
  lead: "Des airbags de l'équipementier Takata peuvent éclater. En France, une partie des véhicules équipés fait l'objet d'un rappel urgent dit « stop drive » : il est demandé de ne plus utiliser le véhicule tant que l'airbag n'est pas remplacé. Cette page reprend ce que disent les sources officielles, sans rien y ajouter.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Airbags Takata, stop drive",
  datePublished: NOW,
  dateModified: "2026-12-08T13:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources officielles listées en bas de page.</p></div>

<div class="callout"><p><b>L'essentiel</b> : la vérification se fait avec le numéro VIN du véhicule, sur le site du constructeur. La <a href="https://www.ecologie.gouv.fr/rappel-airbag-takata" target="_blank" rel="noopener">page officielle du ministère chargé des Transports</a> donne le lien de chaque marque. Veille Citoyenne ne peut pas vous dire si votre véhicule est concerné ni si vous pouvez rouler.</p></div>

<h2>D'où vient le problème</h2>
<p>Selon une réponse du ministère des Transports publiée au Journal officiel du Sénat le 30 juillet 2026, les airbags Takata contiennent du nitrate d'ammonium, sensible à l'humidité : une exposition longue à des températures et à une humidité suffisamment sévères entraîne une dégradation progressive.</p>
<p>La page officielle du ministère indique que les véhicules circulant en outre-mer sont plus exposés et que ceux circulant en métropole peuvent également être concernés.</p>
<p>Dans son communiqué du 8 décembre 2025, le ministère recense en France 46 accidents attribués à l'éclatement de ces airbags, dont 42 en outre-mer et en Nouvelle-Calédonie, et 20 décès, dont 18 en outre-mer.</p>

<h2>Qu'est-ce qu'un stop drive</h2>
<p>La page officielle parle d'un rappel urgent dit « stop drive » : il est demandé de <strong>ne plus utiliser le véhicule</strong> jusqu'au remplacement de l'airbag.</p>
<p>D'après le communiqué du ministère du 8 décembre 2025, sont en stop drive :</p>
<ul>
  <li>en <strong>outre-mer et en Corse</strong>, tous les véhicules équipés d'airbags Takata à risque ;</li>
  <li>en <strong>métropole</strong>, les véhicules immatriculés avant 2012 (jusqu'en 2011 inclus).</li>
</ul>
<p>Le même communiqué indique que les autres véhicules équipés d'airbags à risque doivent être rappelés d'ici fin 2026, en rappel simple.</p>
<p>Par ailleurs, dans un communiqué du 24 juin 2025, le ministère indique avoir exigé un stop drive pour l'ensemble des Citroën C3 et DS3 concernées, sans préciser d'année.</p>

<h2>Comment vérifier son véhicule</h2>
<p>La page officielle du ministère décrit la démarche suivante :</p>
<ol>
  <li>Trouver le <strong>numéro VIN</strong> (17 caractères) : sur la carte grise à côté de la lettre E, sur le tableau de bord côté conducteur, sur le carnet d'entretien ou de garantie, ou sur la plaque constructeur sur le pare-brise.</li>
  <li>Se rendre sur le site internet du constructeur : selon la page officielle, toutes les marques ont une page où saisir le VIN. Les liens sont regroupés sur la <a href="https://www.ecologie.gouv.fr/rappel-airbag-takata" target="_blank" rel="noopener">page « Rappel airbag Takata »</a>.</li>
</ol>
<p>Le ministère invite à consulter régulièrement la liste des véhicules concernés (communiqué sur l'arrêté du 29 juillet 2025).</p>

<h2>Ce que prévoient les textes pour le propriétaire</h2>
<p>Selon la page officielle du ministère :</p>
<ul>
  <li>l'intervention et le remplacement des airbags sont <strong>gratuits</strong>, pris en charge à 100 % par le constructeur ;</li>
  <li>le constructeur doit proposer soit la <strong>réparation à domicile</strong>, soit le <strong>transport gratuit</strong> du véhicule ;</li>
  <li>l'immobilisation du véhicule est inférieure à une demi-journée ;</li>
  <li>en stop drive, si le rendez-vous est fixé à plus de 15 jours, une <strong>solution de transport gratuite</strong> est due (véhicule de courtoisie, autre moyen de transport ou location financée). À défaut, la page indique que cela peut être signalé au service de surveillance du marché des véhicules et des moteurs, à l'adresse takata.ssmvm@developpement-durable.gouv.fr.</li>
</ul>
<p>Pour un véhicule rappelé sans stop drive, la page officielle demande de contacter au plus vite un réparateur ou garagiste de la marque. Elle ne dit pas si le véhicule peut continuer à rouler et ne fixe aucun délai.</p>

<h2>Contrôle technique</h2>
<p>Depuis le 15 février 2025, le procès-verbal de contrôle technique signale la présence d'airbags Takata défectueux.</p>
<p>Depuis le 1er janvier 2026, un véhicule équipé d'un airbag Takata classé en stop drive et non réparé est automatiquement placé en contre-visite pour défaillance critique. Il ne peut être validé qu'après réparation par un garagiste de la marque et n'a pas le droit de circuler tant qu'il n'est pas réparé. Pour un rappel sans stop drive, le propriétaire est informé, sans contre-visite (communiqué du 8 décembre 2025).</p>

<h2>Véhicule d'occasion</h2>
<p>Les pages officielles consultées ne traitent pas spécifiquement du véhicule acheté d'occasion. Elles indiquent, sans distinction, que le remplacement est gratuit et que la vérification se fait avec le VIN.</p>

<h2>Où en sont les réparations</h2>
<p>Selon les réponses du ministère des Transports publiées au Journal officiel les 28 et 30 juillet 2026, 1,75 million de véhicules ont été réparés entre le 31 mars 2025 et le 1er juin 2026. Au 1er juin 2026, il restait 1,38 million de véhicules à réparer, dont 1 million avec une mention « stop drive ».</p>

<h2>Sources</h2>
<ul>
  <li>Ministère chargé des Transports, <a href="https://www.ecologie.gouv.fr/rappel-airbag-takata" target="_blank" rel="noopener">« Rappel airbag Takata »</a>, page mise à jour le 27 octobre 2026.</li>
  <li>Ministère chargé des Transports, <a href="https://www.ecologie.gouv.fr/presse/airbags-takata-automobilistes-appeles-verifier-leur-airbag-attendre-se-rendre-controle" target="_blank" rel="noopener">communiqué du 8 décembre 2025</a>.</li>
  <li>Ministère chargé des Transports, <a href="https://www.ecologie.gouv.fr/presse/airbags-takata-ministere-transports-renforce-obligations-securite-charge-constructeurs" target="_blank" rel="noopener">communiqué sur l'arrêté du 29 juillet 2025</a>.</li>
  <li>Ministère chargé des Transports, <a href="https://www.ecologie.gouv.fr/presse/airbags-takata-defectueux-nouvelles-mesures" target="_blank" rel="noopener">communiqué du 24 juin 2025</a>.</li>
  <li>Sénat, <a href="https://www.senat.fr/questions/base/2025/qSEQ251207054.html" target="_blank" rel="noopener">question écrite sur les airbags Takata</a>, réponse du ministère des Transports publiée le 30 juillet 2026.</li>
  <li>Assemblée nationale, <a href="https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE12036" target="_blank" rel="noopener">question écrite n° 12036</a>, réponse publiée le 28 juillet 2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Comment savoir si ma voiture est concernée par un rappel Takata ?", r: "Selon le ministère chargé des Transports, avec le numéro VIN du véhicule (17 caractères, à côté de la lettre E sur la carte grise), à saisir sur le site du constructeur. Les liens par marque sont regroupés sur la page officielle « Rappel airbag Takata »." },
    { q: "Combien coûte le remplacement de l'airbag Takata ?", r: "Selon le ministère chargé des Transports, l'intervention et le remplacement sont gratuits, pris en charge à 100 % par le constructeur. Le constructeur doit proposer soit la réparation à domicile, soit le transport gratuit du véhicule." },
    { q: "Puis-je continuer à rouler si mon véhicule est en stop drive ?", r: "Le ministère chargé des Transports demande de ne plus utiliser un véhicule en stop drive jusqu'au remplacement de l'airbag. Depuis le 1er janvier 2026, un véhicule en stop drive non réparé est placé en contre-visite au contrôle technique et n'a pas le droit de circuler tant qu'il n'est pas réparé." },
    { q: "Et pour une voiture achetée d'occasion ?", r: "Les pages officielles consultées ne traitent pas spécifiquement du véhicule d'occasion. Elles indiquent, sans distinction, que le remplacement est gratuit et que la vérification se fait avec le numéro VIN." },
  ],
  related: [
    { url: "/rappels-automobiles/", titre: "Tous les rappels automobiles", resume: "Rappels publiés sur RappelConso" },
    { url: "/rappels-automobiles/citroen/", titre: "Rappels Citroën et DS", resume: "Rappels publiés sur RappelConso" },
    { url: "/rappels-automobiles/peugeot/", titre: "Rappels Peugeot", resume: "Rappels publiés sur RappelConso" },
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDE 6 (sensible — à relire) — Affaire Buitoni 2022
// ============================================================================
const guide6 = {
  slugPage: "/dossiers/buitoni-2022/",
  title: "Pizzas Buitoni Fraîch'Up 2022 : les faits publiés par les autorités",
  h1: "Pizzas Buitoni Fraîch'Up : les faits de 2022",
  h1Highlight: "Buitoni",
  description: "Pizzas Buitoni Fraîch'Up et infections à E. coli en 2022 : chronologie, bilan de Santé publique France et état de la procédure, avec les sources.",
  eyebrow: "Dossier",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Pizzas Buitoni Fraîch'Up 2022", url: SITE + "/dossiers/buitoni-2022/" },
  ],
  lead: "En 2022, des cas groupés d'infections graves à la bactérie E. coli, principalement chez des enfants, ont été reliés par les autorités sanitaires à des pizzas surgelées de la gamme Fraîch'Up de la marque Buitoni. Cette page reprend les faits publiés par les sources officielles, datés et attribués, sans rien y ajouter.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Pizzas Buitoni Fraîch'Up 2022",
  datePublished: NOW,
  dateModified: "2026-12-08T13:30:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Chronologie</h2>
<ul>
  <li><strong>10 février 2022</strong> : Santé publique France identifie un excès de signalements de syndrome hémolytique et urémique (SHU) chez des enfants. Les investigations débutent le 11 février 2022 (rapport de Santé publique France).</li>
  <li><strong>18 mars 2022</strong> : l'entreprise procède au retrait-rappel de l'ensemble des pizzas de la gamme Fraîch'Up commercialisées depuis juin 2021. Les autorités demandent aux personnes qui en détiennent de ne pas les consommer et de les détruire (Santé publique France).</li>
  <li><strong>22 mars 2022</strong> : depuis cette date, une enquête préliminaire est en cours au pôle santé publique du parquet de Paris (Réussir Les Marchés, 16 mai 2022).</li>
  <li><strong>30 mars 2022</strong> : les autorités sanitaires demandent à nouveau de ne pas consommer ces pizzas et de les détruire, et invitent chaque foyer à vérifier son congélateur (communiqué commun DGCCRF, Direction générale de la santé, Santé publique France).</li>
  <li><strong>1er avril 2022</strong> : la production de l'usine de Caudry (Nord) est à l'arrêt sur décision du préfet du Nord, après le constat par l'État d'« anomalies en matière d'hygiène des établissements et des denrées » (communiqué de la préfecture du Nord du 16 décembre 2022).</li>
  <li><strong>Mai 2022</strong> : une information judiciaire est ouverte par le pôle santé publique du parquet de Paris (Réussir Les Marchés, 16 mai 2022).</li>
  <li><strong>16 décembre 2022</strong> : le préfet du Nord autorise la reprise partielle de la production, pour les pizzas à pâte cuite (communiqué de la préfecture).</li>
  <li><strong>30 mars 2023</strong> : Nestlé France présente un projet de cessation des activités de production de l'usine (Nestlé France).</li>
  <li><strong>1er février 2024</strong> : Nestlé France indique avoir finalisé un projet de cession de l'usine de Caudry (Nestlé France).</li>
  <li><strong>2 et 4 juillet 2024</strong> : mise en examen de deux sociétés (voir plus bas).</li>
</ul>

<h2>Le bilan de Santé publique France</h2>
<p>Le rapport de Santé publique France sur cette épidémie, publié le 23 février 2026 et mis à jour le 5 mars 2026, recense :</p>
<ul>
  <li>57 cas confirmés et 2 cas probables ;</li>
  <li>58 cas chez des enfants, dont 50 ont présenté un SHU ;</li>
  <li>deux décès ;</li>
  <li>un âge médian de six ans ;</li>
  <li>des débuts de signes entre le 18 janvier et le 5 avril 2022.</li>
</ul>
<p>Le même rapport indique que des prélèvements de pâte à pizza ont été positifs pour les souches épidémiques, et qu'un échantillon de farine utilisée par l'entreprise a été positif pour la souche O26:H11.</p>

<h2>La procédure judiciaire</h2>
<p>Selon Nestlé France, les juges d'instruction ont mis en examen la Société des Produits Alimentaires de Caudry (SPAC), filiale de Nestlé France, le 2 juillet, et Nestlé France le 4 juillet. Une dépêche de l'AFP du 5 juillet 2024 précise, d'après une porte-parole de Nestlé France, les chefs retenus : homicide involontaire, blessures involontaires et tromperie.</p>
<p>Une mise en examen n'est pas une condamnation : ces sociétés sont présumées innocentes.</p>
<p>Sur sa page consacrée à ce dossier, non datée et consultée le 08/12/2026, Nestlé France écrit que l'instruction pénale se poursuit et qu'aucun jugement n'a été rendu. Nous n'avons trouvé aucune annonce de procès ni aucune décision de justice à cette date.</p>

<h2>Indemnisation</h2>
<p>Nestlé France indique avoir conclu un accord collectif avec certaines victimes pour mettre en place un processus d'indemnisation individuelle.</p>

<h2>Sources</h2>
<ul>
  <li>Santé publique France, <a href="https://www.santepubliquefrance.fr/syndrome-hemolytique-et-uremique-pediatrique/enquetesetudes/epidemie-dinfections-a-escherichia-coli-producteurs-de-shiga-toxines-o26h11-et-o103h2-liee-a-la" target="_blank" rel="noopener">rapport sur l'épidémie d'infections à E. coli O26:H11 et O103:H2 liée à la consommation de pizzas surgelées</a>, publié le 23 février 2026.</li>
  <li>Santé publique France, <a href="https://www.santepubliquefrance.fr/index.php/les-actualites/investigation-de-cas-groupes-de-syndrome-hemolytique-et-uremique-shu-et-1" target="_blank" rel="noopener">point de situation au 25 avril 2022</a>.</li>
  <li>DGCCRF, Direction générale de la santé, Santé publique France, <a href="https://www.santepubliquefrance.fr/index.php/presse/cas-graves-de-syndrome-hemolytique-et-uremique-shu-chez-lenfant-de-nouveaux-cas-signales-les" target="_blank" rel="noopener">communiqué du 30 mars 2022</a>.</li>
  <li>Préfecture du Nord, communiqué du 16 décembre 2022 sur la reprise partielle de la production à Caudry.</li>
  <li>Nestlé France, <a href="https://www.nestle.fr/ask-nestle/answers/pizzas-fraich-marque-buitoni" target="_blank" rel="noopener">page « Pizzas Fraîch'Up de la marque Buitoni »</a>, consultée le 08/12/2026.</li>
  <li>Réussir Les Marchés, <a href="https://www.reussir.fr/lesmarches/e-coli-dans-les-pizzas-buitoni-la-justice-prend-laffaire-en-mains" target="_blank" rel="noopener">article du 16 mai 2022</a>.</li>
  <li>AFP, <a href="https://www.abcbourse.com/marches/scandale-des-pizzas-contaminees-nestle-france-mis-en-examen_636265" target="_blank" rel="noopener">dépêche du 5 juillet 2024</a>.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>. Toute personne ou société citée peut exercer son droit de réponse à la même adresse.</p>
`,
  faq: [
    { q: "Quel est le bilan de l'épidémie liée aux pizzas Fraîch'Up ?", r: "Le rapport de Santé publique France publié le 23 février 2026 recense 57 cas confirmés et 2 cas probables. Sur 58 cas chez des enfants, 50 ont présenté un syndrome hémolytique et urémique. Deux décès sont rapportés." },
    { q: "Les pizzas Fraîch'Up sont-elles encore fabriquées ?", r: "Selon Nestlé France, la production de ce produit a été arrêtée en mars 2022." },
    { q: "Où en est la procédure judiciaire ?", r: "Selon Nestlé France, deux sociétés ont été mises en examen les 2 et 4 juillet 2024 : la filiale qui exploitait l'usine de Caudry et Nestlé France. Elles sont présumées innocentes. Nestlé France écrit que l'instruction se poursuit et qu'aucun jugement n'a été rendu (page consultée le 08/12/2026)." },
  ],
  related: [
    { url: "/rappels-alimentaires/buitoni/", titre: "Rappels Buitoni", resume: "Rappels publiés sur RappelConso" },
    { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Rappels publiés sur RappelConso" },
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDE 7 (sensible — à relire) — Affaire Kinder 2022
// ============================================================================
const guide7 = {
  slugPage: "/dossiers/kinder-2022/",
  title: "Chocolats Kinder et salmonellose 2022 : les faits publiés par les autorités",
  h1: "Chocolats Kinder et salmonellose : les faits de 2022",
  h1Highlight: "Kinder",
  description: "Chocolats Kinder et salmonellose en 2022 : chronologie, bilans de Santé publique France et de l'ECDC, usine d'Arlon, avec les sources.",
  eyebrow: "Dossier",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Chocolats Kinder 2022", url: SITE + "/dossiers/kinder-2022/" },
  ],
  lead: "En 2022, une épidémie de salmonellose touchant surtout de jeunes enfants a été reliée par les autorités sanitaires à des chocolats de la marque Kinder fabriqués dans l'usine Ferrero d'Arlon, en Belgique. Cette page reprend les faits publiés par les sources officielles, datés et attribués, sans rien y ajouter.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Chocolats Kinder 2022",
  datePublished: NOW,
  dateModified: "2026-12-08T13:30:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Chronologie</h2>
<ul>
  <li><strong>15 décembre 2021</strong> : selon l'évaluation de l'ECDC et de l'EFSA (18 mai 2022, modifiée le 8 juin 2022), l'usine, que ce document appelle « usine belge B », reçoit les résultats de premiers prélèvements positifs à la salmonelle. Le même document désigne le circuit de matière grasse laitière anhydre comme point d'origine de la contamination dans l'usine.</li>
  <li><strong>17 février 2022</strong> : le Royaume-Uni signale un groupe de cas d'infection à <em>Salmonella</em> Typhimurium monophasique (ECDC).</li>
  <li><strong>Début avril 2022</strong> : selon l'évaluation de l'ECDC et de l'EFSA, l'autorité belge est informée d'une partie des résultats positifs de l'usine.</li>
  <li><strong>Début avril 2022</strong> : Ferrero rappelle en France plusieurs produits Kinder : Kinder Surprise, Kinder Surprise Maxi, Schoko-Bons et Kinder Mini Eggs. Santé publique France date ce rappel du 4 avril dans son communiqué du 8 avril, et du 5 avril dans ses points de situation.</li>
  <li><strong>8 avril 2022</strong> : les autorités belges retirent l'autorisation de production de l'usine d'Arlon, après avoir constaté que les informations fournies par Ferrero étaient incomplètes. L'ensemble des produits Kinder issus de cette usine est rappelé (communiqué relayé par Santé publique France).</li>
  <li><strong>8 avril 2022</strong> : Ferrero annonce la suspension de l'activité de l'usine, reconnaît des inefficacités internes ayant retardé la collecte et le partage d'informations, et présente ses excuses (communiqué de Ferrero).</li>
  <li><strong>17 juin 2022</strong> : autorisation conditionnelle de reprise de la production (Ferrero).</li>
  <li><strong>16 septembre 2022</strong> : Ferrero annonce que l'autorité belge de sécurité alimentaire (AFSCA) a confirmé la licence de production de l'usine.</li>
</ul>

<h2>Le bilan en France</h2>
<p>Au 2 juin 2022, Santé publique France recense 118 cas de salmonellose avec une souche appartenant à l'épidémie, avec un âge médian de 4 ans. Vingt-deux personnes ont été hospitalisées, toutes sorties depuis. Aucun décès n'a été rapporté.</p>
<p>Santé publique France précise dans ce point que ses points de situation hebdomadaires sont arrêtés et que la surveillance se poursuit.</p>

<h2>Le bilan international</h2>
<p>Au 15 juillet 2022, l'ECDC recense 401 cas dans l'Union européenne, l'Espace économique européen et au Royaume-Uni. Avec les cas identifiés au Canada, en Suisse et aux États-Unis, le total est de 455 cas.</p>
<p>Dans l'évaluation de l'ECDC et de l'EFSA du 18 mai 2022 (modifiée le 8 juin 2022), 86,3 % des infections concernent des enfants de 10 ans ou moins, 41,3 % des cas pour lesquels l'information est disponible ont été hospitalisés, et aucun décès n'est rapporté à cette date.</p>

<h2>Les procédures judiciaires</h2>
<p>En Belgique, le parquet du Luxembourg a confirmé le 11 avril 2022 l'ouverture d'une enquête (TV Lux). En France, l'ouverture d'une enquête par le parquet de Paris a été rapportée par la presse en 2022.</p>
<p>Nous n'avons trouvé aucune décision de justice publiée dans ce dossier à la date de vérification de cette page.</p>

<h2>Sources</h2>
<ul>
  <li>ECDC, <a href="https://www.ecdc.europa.eu/en/news-events/15-july-update-monophasic-salmonella-typhimurium-outbreak-linked-chocolate-products" target="_blank" rel="noopener">mise à jour du 15 juillet 2022</a>.</li>
  <li>ECDC et EFSA, <a href="https://www.ecdc.europa.eu/sites/default/files/documents/1st-update-ROA_monophasic-S-Typhimurium-ST34_2022-00014_UK-amended-8-June.pdf" target="_blank" rel="noopener">évaluation rapide de l'épidémie, première mise à jour du 18 mai 2022, modifiée le 8 juin 2022</a> (PDF, en anglais).</li>
  <li>ECDC, <a href="https://ecdc.europa.eu/en/news-events/rapid-outbreak-assessment-multi-country-salmonella-outbreak-linked-chocolate-products" target="_blank" rel="noopener">évaluation rapide d'avril 2022</a>.</li>
  <li>Santé publique France, <a href="https://www.santepubliquefrance.fr/les-actualites/epidemie-internationale-de-salmonellose-chez-des-jeunes-enfants-en-lien-avec-la-5" target="_blank" rel="noopener">point de situation en France au 2 juin 2022</a>.</li>
  <li>DGCCRF, Direction générale de la santé, Santé publique France, <a href="https://www.santepubliquefrance.fr/presse/rappel-de-lentierete-des-produits-kinder-fabriques-a-lusine-darlon-fermee-par-les-autorites" target="_blank" rel="noopener">communiqué du 8 avril 2022</a>.</li>
  <li>Ferrero, <a href="https://prnewswire.com/news-releases/ferrero-announces-the-temporary-suspension-of-operations-in-arlon-belgium-and-extends-the-recall-of-kinder-products-manufactured-in-the-plant-301520841.html" target="_blank" rel="noopener">communiqué du 8 avril 2022</a> (en anglais).</li>
  <li>Ferrero, <a href="https://www.ferrero.com/uk/en/news-stories/news/roduction-licence-confirmed-for-ferrero-arlon" target="_blank" rel="noopener">communiqué du 16 septembre 2022</a> (en anglais).</li>
  <li>TV Lux, <a href="https://www.tvlux.be/actu/info/salmonelle-chez-ferrero-le-parquet-a-ouvert-une-enquete_39987" target="_blank" rel="noopener">article du 11 avril 2022</a>.</li>
  <li>AFP, <a href="https://expatica.com/be/general/france-opens-probe-into-kinder-candy-salmonella-cases-267716" target="_blank" rel="noopener">dépêche reprise par Expatica, 2022</a> (en anglais).</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>. Toute personne ou société citée peut exercer son droit de réponse à la même adresse.</p>
`,
  faq: [
    { q: "Combien de cas ont été recensés en France ?", r: "Au 2 juin 2022, Santé publique France recense 118 cas de salmonellose liés à cette épidémie, avec un âge médian de 4 ans. Vingt-deux personnes ont été hospitalisées, toutes sorties depuis." },
    { q: "Y a-t-il eu des décès ?", r: "Aucun décès n'est rapporté par Santé publique France dans son point au 2 juin 2022, ni par l'ECDC et l'EFSA dans leur évaluation du 18 mai 2022." },
    { q: "L'usine d'Arlon a-t-elle repris sa production ?", r: "Selon Ferrero, l'usine a reçu une autorisation conditionnelle le 17 juin 2022, puis l'autorité belge de sécurité alimentaire (AFSCA) a confirmé sa licence de production, ce que Ferrero a annoncé le 16 septembre 2022." },
  ],
  related: [
    { url: "/rappels-alimentaires/kinder/", titre: "Rappels Kinder et Ferrero", resume: "Rappels publiés sur RappelConso" },
    { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Rappels publiés sur RappelConso" },
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDE 8 — Pilier arnaques financières et liste noire AMF
// ============================================================================
const guide8 = {
  slugPage: "/arnaques-finances/",
  title: "Arnaques financières : les listes noires de l'AMF et où vérifier",
  h1: "Arnaques financières : les listes noires de l'AMF",
  h1Highlight: "AMF",
  description: "Listes noires et mises en garde de l'Autorité des marchés financiers, registres Regafi et Orias : ce que publient les autorités, avec les sources.",
  eyebrow: "Arnaques",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Arnaques financières", url: SITE + "/arnaques-finances/" },
  ],
  lead: "L'Autorité des marchés financiers (AMF) publie des listes noires et des mises en garde sur des acteurs non autorisés. Cette page indique ce que contiennent ces listes et où vérifier une autorisation, d'après les publications de l'AMF.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Arnaques financières",
  datePublished: NOW,
  dateModified: "2026-12-08T16:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Ce que contiennent les listes noires de l'AMF</h2>
<p>Selon la <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-noires-et-mises-en-garde" target="_blank" rel="noopener">page « Listes noires et mises en garde » de l'AMF</a>, la liste répertorie les acteurs figurant sur les listes noires, ceux qui ont fait l'objet d'une mise en garde publiée par l'AMF, et ceux qui usurpent un acteur régulé. L'AMF y propose de télécharger six listes noires thématiques.</p>
<p>Pour les produits bancaires (livrets, crédits, moyens de paiement) et d'assurance, la même page renvoie aux listes noires du site Assurance Banque Épargne Info Service.</p>

<h2>Une société absente de la liste n'est pas pour autant autorisée</h2>
<p>La page de l'AMF précise que si la société recherchée ne figure pas sur les listes noires, il faut tout de même vérifier qu'elle dispose des autorisations nécessaires pour exercer en France. Dans ses communiqués, l'AMF indique que ces listes sont mises à jour régulièrement mais n'ont pas vocation à être complètes.</p>

<h2>Où vérifier une autorisation</h2>
<p>La <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/faire-les-verifications" target="_blank" rel="noopener">page « Vérifier une autorisation » de l'AMF</a> renvoie vers deux registres :</p>
<ul>
  <li><a href="https://www.regafi.fr" target="_blank" rel="noopener">Regafi</a>, pour vérifier si un prestataire de services d'investissement est agréé ;</li>
  <li><a href="https://www.orias.fr" target="_blank" rel="noopener">Orias</a>, pour vérifier si un conseiller en investissements financiers est habilité.</li>
</ul>
<p>L'AMF met en garde contre les usurpations d'identité : des escrocs se font passer pour des acteurs inscrits sur Regafi.</p>
<p>En cas de doute, l'AMF invite à contacter Épargne Info Service au 01 53 45 62 00.</p>

<h2>Dans l'application Veille Citoyenne</h2>
<p>L'application reprend la liste noire de l'AMF publiée en données ouvertes sur data.gouv.fr. Comme la liste d'origine, elle n'est pas exhaustive.</p>

<h2>Sources</h2>
<ul>
  <li>AMF, <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-noires-et-mises-en-garde" target="_blank" rel="noopener">Listes noires et mises en garde</a>, page consultée le 08/12/2026.</li>
  <li>AMF, <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/faire-les-verifications" target="_blank" rel="noopener">Vérifier une autorisation</a>, page consultée le 08/12/2026.</li>
  <li>AMF, <a href="https://www.amf-france.org/fr/actualites-publications/actualites/protection-des-epargnants-lamf-facilite-la-consultation-des-mises-en-garde-et-listes-noires-par-les" target="_blank" rel="noopener">actualité du 27 mai 2019 sur le tableau unique des listes noires</a>.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Une société absente de la liste noire de l'AMF est-elle fiable ?", r: "Pas nécessairement. L'AMF indique que si une société ne figure pas sur ses listes noires, il faut tout de même vérifier qu'elle dispose des autorisations nécessaires pour exercer en France, et que ces listes n'ont pas vocation à être complètes." },
    { q: "Où vérifier qu'un intermédiaire financier est autorisé ?", r: "L'AMF renvoie vers le registre Regafi pour les prestataires de services d'investissement et vers le registre de l'Orias pour les conseillers en investissements financiers." }
  ],
  related: [
    { url: "/arnaques-finances/verifier-societe-autorisee/", titre: "Vérifier une autorisation", resume: "Regafi et Orias" },
    { url: "/arnaques-finances/crypto/", titre: "Crypto-actifs", resume: "Liste noire et liste blanche" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'une escroquerie", resume: "Démarches officielles" }
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDES CONVERSION BOTTOM-FUNNEL
// ============================================================================

const guide9 = {
  slugPage: "/guides/activer-notifications-rappels/",
  title: "Notifications de Veille Citoyenne : fonctionnement",
  h1: "Notifications de Veille Citoyenne : fonctionnement",
  h1Highlight: "Notifications",
  description: "Comment fonctionnent les notifications de l'application Veille Citoyenne : autorisation du navigateur, fréquence de vérification, version gratuite et version premium.",
  eyebrow: "Guide",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Notifications", url: SITE + "/guides/activer-notifications-rappels/" },
  ],
  lead: "Veille Citoyenne est une application web. Ses notifications passent par le système de notifications du navigateur. Cette page décrit ce qui a été vérifié dans le code de l'application.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne",
  datePublished: NOW,
  dateModified: "2026-12-08T17:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>L'autorisation</h2>
<p>Pour envoyer des notifications, l'application demande l'autorisation du navigateur. Sans cette autorisation, aucune notification n'est envoyée.</p>

<h2>La fréquence</h2>
<p>L'application vérifie les nouveautés toutes les 30 minutes. Il ne s'agit pas de temps réel.</p>

<h2>En version gratuite</h2>
<p>Les notifications portent sur les rappels de produits publiés sur RappelConso. Les rappels classés au niveau le plus grave par l'application sont toujours envoyés. Les autres ne le sont que pour les catégories choisies dans l'application.</p>

<h2>En version premium ou pendant l'essai de 14 jours</h2>
<p>D'autres sources peuvent être activées une à une : médicaments (ANSM), liste noire de l'AMF, BODACC, Safety Gate, vigilance Météo-France, Vigicrues, qualité de l'air (Atmo) et pollens.</p>
<p>Un bilan est aussi envoyé une fois par jour, en une seule notification.</p>

<h2>Les limites</h2>
<p>Une notification dépend de la publication de l'information par la source officielle et de l'autorisation donnée au navigateur. L'absence de notification ne garantit pas l'absence de rappel ou d'alerte.</p>

<h2>Sources</h2>
<ul>
  <li>Code de l'application Veille Citoyenne, lu le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Les notifications fonctionnent-elles sans autorisation ?", r: "Non. L'application demande l'autorisation du navigateur avant d'envoyer des notifications." }
  ],
  related: [
    { url: "/guides/scanner-code-barres/", titre: "Scanner un code-barres", resume: "Fonctionnement et limites" },
    { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Rappels publiés sur RappelConso" }
  ],
  author: AUTHOR,
};

const guide10 = {
  slugPage: "/qualite-eau-robinet/ma-commune/",
  title: "Eau du robinet de ma commune : les données Hub'Eau",
  h1: "Eau du robinet de ma commune : les données Hub'Eau",
  h1Highlight: "Hub'Eau",
  description: "Qualité de l'eau du robinet par commune : ce que contiennent les données Hub'Eau et ce qu'affiche l'application Veille Citoyenne.",
  eyebrow: "Eau",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Qualité de l'eau", url: SITE + "/qualite-eau-robinet/" },
    { name: "Ma commune", url: SITE + "/qualite-eau-robinet/ma-commune/" },
  ],
  lead: "Hub'Eau diffuse les résultats du contrôle sanitaire de l'eau distribuée, commune par commune. Cette page décrit ces données et la façon dont l'application Veille Citoyenne les affiche.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne",
  datePublished: NOW,
  dateModified: "2026-12-08T17:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Ce que contiennent les données</h2>
<p>Selon la <a href="https://hubeau.eaufrance.fr/page/api-qualite-eau-potable" target="_blank" rel="noopener">page de l'API « Qualité de l'eau potable » de Hub'Eau</a>, les données portent sur les résultats du contrôle sanitaire de l'eau distribuée, commune par commune. Elles comprennent les prélèvements, les résultats d'analyses et les liens entre communes et unités de distribution.</p>
<p>La même page indique que les données d'origine sont publiées par le ministère chargé de la Santé sur data.gouv.fr, et que la mise à jour est mensuelle.</p>
<p>Les conclusions de conformité sont établies au niveau de chaque prélèvement.</p>

<h2>Dans l'application Veille Citoyenne</h2>
<p>L'application interroge Hub'Eau à partir du nom de la commune et affiche les analyses des douze derniers mois du réseau de distribution trouvé. La mise à jour étant mensuelle, il ne s'agit pas de données en temps réel.</p>

<h2>Sources</h2>
<ul>
  <li>Hub'Eau, <a href="https://hubeau.eaufrance.fr/page/api-qualite-eau-potable" target="_blank" rel="noopener">API « Qualité de l'eau potable »</a>, page consultée le 08/12/2026.</li>
  <li>Code de l'application Veille Citoyenne, lu le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "À quelle fréquence les données Hub'Eau sur l'eau potable sont-elles mises à jour ?", r: "La page de l'API indique une mise à jour mensuelle." }
  ],
  related: [
    { url: "/qualite-eau-robinet/", titre: "Qualité de l'eau du robinet", resume: "Données Hub'Eau" }
  ],
  author: AUTHOR,
};

const guide11 = {
  slugPage: "/alertes-medicaments/",
  title: "Rappels et ruptures de médicaments : où trouver l'information officielle",
  h1: "Médicaments : où trouver l'information officielle",
  h1Highlight: "officielle",
  description: "Ruptures, tensions et informations de sécurité sur les médicaments : les rubriques publiées par l'ANSM et la base de données publique, et ce qu'elles couvrent.",
  eyebrow: "Sources officielles",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Médicaments", url: SITE + "/alertes-medicaments/" }],
  lead: "En France, les informations sur la disponibilité et la sécurité des médicaments sont publiées par l'Agence nationale de sécurité du médicament et des produits de santé (ANSM). Cette page indique où les trouver et ce qu'elles couvrent, d'après les sources officielles. Elle ne nomme aucun médicament.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Médicaments, sources officielles",
  datePublished: NOW, dateModified: "2026-12-08T14:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<div class="callout"><p><b>À savoir</b> : Veille Citoyenne n'est pas un professionnel de santé et ne donne aucun conseil médical. Cette page renvoie vers les publications des autorités, sans les commenter.</p></div>

<h2>Tensions et ruptures : la rubrique de l'ANSM</h2>
<p>L'ANSM tient une rubrique <a href="https://ansm.sante.fr/disponibilites-des-produits-de-sante/medicaments" target="_blank" rel="noopener">« Disponibilité des produits de santé : médicaments »</a>. Selon son texte d'introduction, elle recense les médicaments d'intérêt thérapeutique majeur, c'est-à-dire ceux pour lesquels il n'y a pas ou pas suffisamment d'alternative thérapeutique, dont les difficultés sont déclarées à l'ANSM par les laboratoires pharmaceutiques.</p>
<p>Chaque ligne du tableau porte un statut et une date de mise à jour. Les statuts utilisés sont :</p>
<ul>
  <li>tension d'approvisionnement ;</li>
  <li>rupture de stock ;</li>
  <li>remise à disposition ;</li>
  <li>arrêt de commercialisation.</li>
</ul>
<p>Le texte d'introduction ne précise pas si cette liste est exhaustive. Il ne contient pas de consigne destinée aux patients. Le tableau peut être exporté.</p>

<h2>Les flux d'information de l'ANSM</h2>
<p>L'ANSM propose <a href="https://ansm.sante.fr/page/flux-rss" target="_blank" rel="noopener">trois flux</a> : actualités, informations de sécurité, disponibilité des produits de santé.</p>

<h2>La base de données publique des médicaments</h2>
<p>La <a href="https://base-donnees-publique.medicaments.gouv.fr/telechargement" target="_blank" rel="noopener">base de données publique des médicaments</a> est présentée sous le logo du ministère chargé de la Santé, avec l'ANSM, la Haute Autorité de santé et l'Assurance Maladie. Sa page de téléchargement indique qu'elle est actualisée tous les mois et affiche la date de sa dernière mise à jour. Elle propose notamment un fichier des ruptures de stocks.</p>

<h2>Dans l'application Veille Citoyenne</h2>
<p>L'application signale les ruptures et tensions déclarées à l'ANSM pour les médicaments d'intérêt thérapeutique majeur. Cette liste ne couvre pas tous les médicaments : l'absence d'alerte ne garantit pas qu'un médicament est disponible. En cas de doute, adressez-vous à votre pharmacien.</p>
<p>La liste des médicaments que vous suivez est enregistrée sur votre téléphone. Elle n'est pas transmise à nos serveurs.</p>

<h2>Sources</h2>
<ul>
  <li>ANSM, <a href="https://ansm.sante.fr/disponibilites-des-produits-de-sante/medicaments" target="_blank" rel="noopener">Disponibilité des produits de santé : médicaments</a>, page consultée le 08/12/2026.</li>
  <li>ANSM, <a href="https://ansm.sante.fr/page/flux-rss" target="_blank" rel="noopener">Flux RSS</a>, page consultée le 08/12/2026.</li>
  <li>Base de données publique des médicaments, <a href="https://base-donnees-publique.medicaments.gouv.fr/telechargement" target="_blank" rel="noopener">page de téléchargement</a>, dernière mise à jour affichée : 30/11/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Où l'ANSM publie-t-elle les tensions et ruptures de médicaments ?", r: "Dans sa rubrique « Disponibilité des produits de santé : médicaments ». Chaque ligne porte un statut (tension d'approvisionnement, rupture de stock, remise à disposition ou arrêt de commercialisation) et une date de mise à jour." },
    { q: "Cette rubrique couvre-t-elle tous les médicaments ?", r: "Son texte d'introduction indique qu'elle recense les médicaments d'intérêt thérapeutique majeur dont les difficultés sont déclarées par les laboratoires pharmaceutiques. Il ne précise pas si la liste est exhaustive." },
  ],
  related: [
    { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Rappels publiés sur RappelConso" },
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDES ARNAQUES (8 pages)
// ============================================================================

function makeArnaqueGuide({ slug, title, h1, h1Highlight, description, eyebrow = "Guide arnaques", crumbLabel, lead, contentHtml, faq, related }) {
  return {
    slugPage: slug, title, h1, h1Highlight, description, eyebrow,
    breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Arnaques financières", url: SITE + "/arnaques-finances/" }, { name: crumbLabel, url: SITE + slug }],
    lead, heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — " + title,
    datePublished: NOW, dateModified: NOW,
    contentHtml, faq, related, author: AUTHOR,
  };
}

const guide12 = makeArnaqueGuide({
  slug: "/arnaques-finances/sentimentale/",
  title: "Arnaque aux sentiments : ce que disent les sources officielles",
  h1: "Arnaque aux sentiments : les sources officielles",
  h1Highlight: "sentiments",
  description: "Arnaque aux sentiments : définition, signalement et plainte en ligne, d'après service-public.gouv.fr et le ministère de l'Économie.",
  eyebrow: "Arnaques",
  crumbLabel: "Arnaque aux sentiments",
  lead: "Service-public.gouv.fr définit l'escroquerie aux sentiments et indique comment porter plainte. Cette page reprend ce que disent les sources officielles, datées et attribuées.",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>La définition officielle</h2>
<p>Selon <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34928/0_0_1_0_1?idFicheParent=F34124" target="_blank" rel="noopener">service-public.gouv.fr</a> (fiche vérifiée le 10 novembre 2026), l'escroquerie aux sentiments est une infraction : un individu malveillant aborde une personne, généralement sur un service de communication en ligne, et lui exprime des sentiments amoureux ou amicaux afin de la tromper pour obtenir de l'argent ou ses informations bancaires.</p>

<h2>Ce qu'indique le ministère de l'Économie</h2>
<p>Dans une <a href="https://www.economie.gouv.fr/particuliers/mes-droits-conso/eviter-les-arnaques/arnaque-sentimentale-en-ligne-brouteur-comment-les-reperer-et-sen-proteger" target="_blank" rel="noopener">page datée du 2 septembre 2026</a>, le ministère de l'Économie indique, pour une personne qui réalise qu'elle est victime :</p>
<ul>
  <li>rompre tout contact avec l'escroc, sans supprimer les preuves (messages, courriels, justificatifs de transfert d'argent, captures d'écran du profil) ;</li>
  <li>signaler le profil auprès du site de rencontre ou du réseau social ;</li>
  <li>signaler l'arnaque sur la plateforme <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener">Pharos</a> ;</li>
  <li>déposer plainte.</li>
</ul>

<h2>La plainte en ligne</h2>
<p>Service-public.gouv.fr indique qu'une victime d'escroquerie aux sentiments peut déposer plainte en ligne depuis la plateforme THESEE. La démarche diffère selon que l'escroquerie s'accompagne ou non d'un chantage en ligne.</p>
<p>Le ministère de la Justice indique le numéro d'Info Escroqueries : 0 805 805 817, appel gratuit depuis la France, du lundi au vendredi de 9 h à 18 h 30.</p>

<h2>Sources</h2>
<ul>
  <li>Service-public.gouv.fr, <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34928/0_0_1_0_1?idFicheParent=F34124" target="_blank" rel="noopener">fiche « Arnaque aux sentiments : escroquerie, chantage, sextorsion »</a>, vérifiée le 10 novembre 2026.</li>
  <li>Ministère de l'Économie, <a href="https://www.economie.gouv.fr/particuliers/mes-droits-conso/eviter-les-arnaques/arnaque-sentimentale-en-ligne-brouteur-comment-les-reperer-et-sen-proteger" target="_blank" rel="noopener">page sur l'arnaque sentimentale en ligne</a>, datée du 2 septembre 2026.</li>
  <li>Ministère de la Justice, <a href="https://www.justice.fr/je-suis-victime/atteintes-biens/arnaque-fraude-escroquerie" target="_blank" rel="noopener">page « Arnaque, fraude, escroquerie »</a>, consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "L'arnaque aux sentiments est-elle une infraction ?", r: "Oui. Service-public.gouv.fr indique que l'escroquerie aux sentiments est une infraction." },
    { q: "Peut-on porter plainte en ligne ?", r: "Oui. Service-public.gouv.fr indique qu'une victime d'escroquerie aux sentiments peut déposer plainte en ligne depuis la plateforme THESEE." }
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Arnaques financières", resume: "Listes noires de l'AMF" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'une escroquerie", resume: "Démarches officielles" }
  ],
});

const guide13 = makeArnaqueGuide({
  slug: "/arnaques-finances/antai-fausse-amende/",
  title: "Faux messages d'amende : ce que disent les services officiels",
  h1: "Faux messages d'amende : les adresses officielles",
  h1Highlight: "officielles",
  description: "Faux SMS et courriels d'amende : le site officiel de paiement et les moyens de signalement indiqués par les services de l'État.",
  eyebrow: "Arnaques",
  crumbLabel: "Faux messages d'amende",
  lead: "Des messages frauduleux se font passer pour l'Agence nationale de traitement automatisé des infractions (ANTAI). Cette page reprend ce qu'indiquent les services de l'État sur le site officiel de paiement et sur le signalement.",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Le site officiel de paiement</h2>
<p>Dans une <a href="https://www.plus.transformation.gouv.fr/experiences/4190216_paiement-amendes" target="_blank" rel="noopener">réponse publiée sur la plateforme Services Publics+</a>, le service amendes.gouv.fr indique que si le lien de paiement reçu par SMS ou par courriel ne redirige pas vers l'unique site officiel de paiement des amendes, www.amendes.gouv.fr, l'expéditeur du message n'est pas l'ANTAI.</p>

<h2>Le signalement</h2>
<p>La même réponse indique de transférer le message au 33700, la plateforme de signalement des spams vocaux et SMS, et de signaler le site frauduleux sur <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener">internet-signalement.gouv.fr</a>.</p>

<h2>En cas d'escroquerie</h2>
<p>Selon service-public.gouv.fr, une victime d'escroquerie peut déposer plainte à la police, à la gendarmerie, ou par courrier auprès du procureur ; pour certaines escroqueries, la plainte peut être déposée en ligne. Le service en ligne THESEE permet de savoir si la plainte en ligne est possible (fiche « Escroquerie », vérifiée le 28 mai 2025).</p>
<p>Le ministère de la Justice indique le numéro d'Info Escroqueries : 0 805 805 817, appel gratuit depuis la France, du lundi au vendredi de 9 h à 18 h 30.</p>

<h2>Sources</h2>
<ul>
  <li>Services Publics+, <a href="https://www.plus.transformation.gouv.fr/experiences/4190216_paiement-amendes" target="_blank" rel="noopener">réponse du service amendes.gouv.fr à un usager</a>, consultée le 08/12/2026.</li>
  <li>Service-public.gouv.fr, <a href="https://www.service-public.gouv.fr/particuliers/actualites/A16378" target="_blank" rel="noopener">fiche « Escroquerie »</a>, vérifiée le 28 mai 2025, et <a href="https://www.service-public.gouv.fr/particuliers/actualites/A15295" target="_blank" rel="noopener">page sur le dépôt de plainte pour escroquerie</a>.</li>
  <li>Ministère de la Justice, <a href="https://www.justice.fr/je-suis-victime/atteintes-biens/arnaque-fraude-escroquerie" target="_blank" rel="noopener">page « Arnaque, fraude, escroquerie »</a>, consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Quel est le site officiel pour payer une amende ?", r: "Le service amendes.gouv.fr indique que l'unique site officiel de paiement des amendes est www.amendes.gouv.fr." },
    { q: "Où signaler un faux SMS d'amende ?", r: "Le service amendes.gouv.fr indique de transférer le message au 33700 et de signaler le site frauduleux sur internet-signalement.gouv.fr." }
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Arnaques financières", resume: "Listes noires de l'AMF" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'une escroquerie", resume: "Démarches officielles" },
    { url: "/arnaques-finances/sms-frauduleux/", titre: "SMS frauduleux", resume: "Le 33700" }
  ],
});

const guide14 = makeArnaqueGuide({
  slug: "/arnaques-finances/cpf/",
  title: "Démarchage CPF : ce que dit la loi du 19 décembre 2022",
  h1: "Démarchage CPF : ce que dit la loi",
  h1Highlight: "loi",
  description: "Compte personnel de formation : la loi du 19 décembre 2022 interdit le démarchage des titulaires. Ce que dit le texte, avec les sources.",
  eyebrow: "Arnaques",
  crumbLabel: "Démarchage CPF",
  lead: "La loi du 19 décembre 2022 vise à lutter contre la fraude au compte personnel de formation (CPF) et interdit le démarchage de ses titulaires. Cette page reprend ce qu'en disent les sources officielles.",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Ce que dit la loi</h2>
<p>Selon <a href="https://www.vie-publique.fr/loi/286642-loi-fraude-cpf-compte-personnel-de-formation" target="_blank" rel="noopener">vie-publique.fr</a>, la loi visant à lutter contre la fraude au compte personnel de formation et à interdire le démarchage de ses titulaires a été promulguée le 19 décembre 2022 et publiée au Journal officiel du 20 décembre 2022. Elle a pour objectif de mieux lutter contre le démarchage abusif et la fraude dans l'utilisation du CPF.</p>
<p>La direction des affaires juridiques du ministère de l'Économie précise que cette loi, n° 2022-1587, prohibe tout démarchage ou prospection commerciale des titulaires d'un CPF par téléphone, SMS, courrier électronique ou sur un réseau social.</p>

<h2>En cas d'escroquerie</h2>
<p>Selon service-public.gouv.fr, une victime d'escroquerie peut déposer plainte à la police, à la gendarmerie, ou par courrier auprès du procureur ; pour certaines escroqueries, la plainte peut être déposée en ligne. Le service en ligne THESEE permet de savoir si la plainte en ligne est possible (fiche « Escroquerie », vérifiée le 28 mai 2025).</p>
<p>Le ministère de la Justice indique le numéro d'Info Escroqueries : 0 805 805 817, appel gratuit depuis la France, du lundi au vendredi de 9 h à 18 h 30.</p>

<h2>Sources</h2>
<ul>
  <li>Vie-publique.fr, <a href="https://www.vie-publique.fr/loi/286642-loi-fraude-cpf-compte-personnel-de-formation" target="_blank" rel="noopener">« Loi du 19 décembre 2022 visant à lutter contre la fraude au compte personnel de formation »</a>.</li>
  <li>Ministère de l'Économie, direction des affaires juridiques, <a href="https://www.economie.gouv.fr/node/3219485" target="_blank" rel="noopener">lettre du 12 janvier 2023</a>.</li>
  <li>Service-public.gouv.fr, <a href="https://www.service-public.gouv.fr/particuliers/actualites/A16378" target="_blank" rel="noopener">fiche « Escroquerie »</a>, vérifiée le 28 mai 2025, et <a href="https://www.service-public.gouv.fr/particuliers/actualites/A15295" target="_blank" rel="noopener">page sur le dépôt de plainte pour escroquerie</a>.</li>
  <li>Ministère de la Justice, <a href="https://www.justice.fr/je-suis-victime/atteintes-biens/arnaque-fraude-escroquerie" target="_blank" rel="noopener">page « Arnaque, fraude, escroquerie »</a>, consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Le démarchage téléphonique pour le CPF est-il autorisé ?", r: "Non. Selon la direction des affaires juridiques du ministère de l'Économie, la loi n° 2022-1587 du 19 décembre 2022 prohibe tout démarchage ou prospection commerciale des titulaires d'un CPF par téléphone, SMS, courrier électronique ou sur un réseau social." }
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Arnaques financières", resume: "Listes noires de l'AMF" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'une escroquerie", resume: "Démarches officielles" }
  ],
});

const guide15 = makeArnaqueGuide({
  slug: "/arnaques-finances/sms-frauduleux/",
  title: "SMS frauduleux : le 33700 et les signalements officiels",
  h1: "SMS frauduleux : le 33700 et les signalements",
  h1Highlight: "33700",
  description: "SMS frauduleux et hameçonnage : le dispositif 33700 et les autres moyens de signalement indiqués par la DGCCRF, l'Arcep et le ministère de l'Économie.",
  eyebrow: "Arnaques",
  crumbLabel: "SMS frauduleux",
  lead: "Le dispositif 33700 permet de signaler les SMS et appels frauduleux. Cette page reprend ce qu'en disent la DGCCRF, l'Arcep et le ministère de l'Économie.",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Ce qu'est l'hameçonnage</h2>
<p>Dans une <a href="https://www.economie.gouv.fr/particuliers/phishing-hameconnage-filoutage" target="_blank" rel="noopener">page datée du 12 septembre 2025</a>, le ministère de l'Économie définit l'hameçonnage comme une arnaque : un courriel ou un SMS suspect peut être une tentative de dérober des données personnelles.</p>

<h2>Le 33700</h2>
<p>Selon l’<a href="https://www.arcep.fr/demarches-et-services/sms-appels-et-courriers-electroniques-indesirables-et-ou-frauduleux.html" target="_blank" rel="noopener">Arcep</a>, le dispositif 33700 est un système de signalement qui permet d'alerter gratuitement les opérateurs sur des SMS, MMS ou appels jugés suspects.</p>
<p>La <a href="https://www.economie.gouv.fr/dgccrf/sms-et-appels-indesirables-le-33-700-facilite-le-signalement-des-numeros-frauduleux" target="_blank" rel="noopener">DGCCRF</a> indique qu'un spam reçu par SMS peut être transféré, sans commentaire, au numéro 33 700, ou signalé sur le site www.33700.fr. Elle précise que le 33 700 ne concerne que les appels frauduleux, et non le démarchage.</p>

<h2>Les autres signalements</h2>
<p>Le ministère de l'Économie indique, selon le cas :</p>
<ul>
  <li>pour un courriel suspect : signal-spam.fr ;</li>
  <li>pour un site internet suspect : la plateforme « Phishing Initiative » ;</li>
  <li>pour un SMS suspect : le 33700.</li>
</ul>

<h2>En cas d'escroquerie</h2>
<p>Selon service-public.gouv.fr, une victime d'escroquerie peut déposer plainte à la police, à la gendarmerie, ou par courrier auprès du procureur ; pour certaines escroqueries, la plainte peut être déposée en ligne. Le service en ligne THESEE permet de savoir si la plainte en ligne est possible (fiche « Escroquerie », vérifiée le 28 mai 2025).</p>
<p>Le ministère de la Justice indique le numéro d'Info Escroqueries : 0 805 805 817, appel gratuit depuis la France, du lundi au vendredi de 9 h à 18 h 30.</p>

<h2>Sources</h2>
<ul>
  <li>Ministère de l'Économie, <a href="https://www.economie.gouv.fr/particuliers/phishing-hameconnage-filoutage" target="_blank" rel="noopener">page « Phishing (hameçonnage ou filoutage) »</a>, datée du 12 septembre 2025.</li>
  <li>DGCCRF, <a href="https://www.economie.gouv.fr/dgccrf/sms-et-appels-indesirables-le-33-700-facilite-le-signalement-des-numeros-frauduleux" target="_blank" rel="noopener">« SMS et appels indésirables : le 33 700 facilite le signalement des numéros frauduleux »</a>, 7 mai 2024.</li>
  <li>Arcep, <a href="https://www.arcep.fr/demarches-et-services/sms-appels-et-courriers-electroniques-indesirables-et-ou-frauduleux.html" target="_blank" rel="noopener">fiche pratique sur les SMS, appels et courriers électroniques indésirables ou frauduleux</a>.</li>
  <li>Service-public.gouv.fr, <a href="https://www.service-public.gouv.fr/particuliers/actualites/A16378" target="_blank" rel="noopener">fiche « Escroquerie »</a>, vérifiée le 28 mai 2025, et <a href="https://www.service-public.gouv.fr/particuliers/actualites/A15295" target="_blank" rel="noopener">page sur le dépôt de plainte pour escroquerie</a>.</li>
  <li>Ministère de la Justice, <a href="https://www.justice.fr/je-suis-victime/atteintes-biens/arnaque-fraude-escroquerie" target="_blank" rel="noopener">page « Arnaque, fraude, escroquerie »</a>, consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Comment signaler un SMS frauduleux ?", r: "La DGCCRF indique qu'un spam reçu par SMS peut être transféré, sans commentaire, au numéro 33 700, ou signalé sur le site www.33700.fr." },
    { q: "Le 33700 sert-il aussi contre le démarchage ?", r: "Non. La DGCCRF précise que le 33 700 ne concerne que les appels frauduleux, et non le démarchage." }
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Arnaques financières", resume: "Listes noires de l'AMF" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'une escroquerie", resume: "Démarches officielles" }
  ],
});

const guide16 = makeArnaqueGuide({
  slug: "/arnaques-finances/faux-conseiller-bancaire/",
  title: "Fraude au faux conseiller bancaire : la définition officielle",
  h1: "Faux conseiller bancaire : la définition officielle",
  h1Highlight: "officielle",
  description: "Fraude au faux conseiller bancaire : la définition donnée par Cybermalveillance.gouv.fr et le ministère de l'Économie, et les démarches officielles.",
  eyebrow: "Arnaques",
  crumbLabel: "Faux conseiller bancaire",
  lead: "Cybermalveillance.gouv.fr et le ministère de l'Économie décrivent la fraude au faux conseiller bancaire. Cette page reprend leurs définitions et les démarches indiquées par les services de l'État.",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>La définition officielle</h2>
<p>Selon la <a href="https://www.Cybermalveillance.gouv.fr/medias/2023/01/240208_FicheReflexe_FraudeFauxConseillerBancaire.pdf" target="_blank" rel="noopener">fiche réflexe de Cybermalveillance.gouv.fr</a>, la fraude au faux conseiller bancaire est une forme d'escroquerie dans laquelle l'escroc contacte la victime en prétendant être un agent du service anti-fraude de sa banque, dont il usurpe parfois le numéro, pour lui faire valider des opérations frauduleuses sur ses comptes bancaires.</p>
<p>Le <a href="https://www.economie.gouv.fr/particuliers/operations-bancaires-distance-protection-securite-risque-fraude-piratage-donnees" target="_blank" rel="noopener">ministère de l'Économie</a> précise que le numéro affiché peut ressembler à celui de l'agence ou du service client.</p>

<h2>En cas d'escroquerie</h2>
<p>Selon service-public.gouv.fr, une victime d'escroquerie peut déposer plainte à la police, à la gendarmerie, ou par courrier auprès du procureur ; pour certaines escroqueries, la plainte peut être déposée en ligne. Le service en ligne THESEE permet de savoir si la plainte en ligne est possible (fiche « Escroquerie », vérifiée le 28 mai 2025).</p>
<p>Le ministère de la Justice indique le numéro d'Info Escroqueries : 0 805 805 817, appel gratuit depuis la France, du lundi au vendredi de 9 h à 18 h 30.</p>

<h2>Sources</h2>
<ul>
  <li>Cybermalveillance.gouv.fr, <a href="https://www.Cybermalveillance.gouv.fr/medias/2023/01/240208_FicheReflexe_FraudeFauxConseillerBancaire.pdf" target="_blank" rel="noopener">fiche réflexe « Fraude au faux conseiller bancaire »</a> (PDF).</li>
  <li>Ministère de l'Économie, <a href="https://www.economie.gouv.fr/particuliers/operations-bancaires-distance-protection-securite-risque-fraude-piratage-donnees" target="_blank" rel="noopener">page sur la sécurité des opérations bancaires à distance</a>.</li>
  <li>Service-public.gouv.fr, <a href="https://www.service-public.gouv.fr/particuliers/actualites/A16378" target="_blank" rel="noopener">fiche « Escroquerie »</a>, vérifiée le 28 mai 2025, et <a href="https://www.service-public.gouv.fr/particuliers/actualites/A15295" target="_blank" rel="noopener">page sur le dépôt de plainte pour escroquerie</a>.</li>
  <li>Ministère de la Justice, <a href="https://www.justice.fr/je-suis-victime/atteintes-biens/arnaque-fraude-escroquerie" target="_blank" rel="noopener">page « Arnaque, fraude, escroquerie »</a>, consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Qu'est-ce que la fraude au faux conseiller bancaire ?", r: "Selon Cybermalveillance.gouv.fr, c'est une forme d'escroquerie dans laquelle l'escroc contacte la victime en prétendant être un agent du service anti-fraude de sa banque, pour lui faire valider des opérations frauduleuses sur ses comptes." }
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Arnaques financières", resume: "Listes noires de l'AMF" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'une escroquerie", resume: "Démarches officielles" }
  ],
});

const guide17 = makeArnaqueGuide({
  slug: "/arnaques-finances/victime-que-faire/",
  title: "Victime d'une escroquerie : les démarches indiquées par l'État",
  h1: "Victime d'une escroquerie : les démarches officielles",
  h1Highlight: "officielles",
  description: "Victime d'une escroquerie : plainte, plainte en ligne THESEE, signalement Pharos et Info Escroqueries, d'après service-public.gouv.fr et le ministère de la Justice.",
  eyebrow: "Arnaques",
  crumbLabel: "Victime d'une escroquerie",
  lead: "Service-public.gouv.fr et le ministère de la Justice indiquent les démarches ouvertes à une victime d'escroquerie. Cette page les reprend, datées et attribuées.",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Porter plainte</h2>
<p>Selon service-public.gouv.fr, une victime d'escroquerie peut déposer plainte à la police, à la gendarmerie, ou par courrier auprès du procureur ; pour certaines escroqueries, la plainte peut être déposée en ligne. Le service en ligne THESEE permet de savoir si la plainte en ligne est possible (fiche « Escroquerie », vérifiée le 28 mai 2025). La même fiche précise que la plainte effectuée sur THESEE est transmise à la Police nationale pour traitement.</p>

<h2>Signaler</h2>
<p>Le <a href="https://www.justice.fr/je-suis-victime/atteintes-biens/arnaque-fraude-escroquerie" target="_blank" rel="noopener">ministère de la Justice</a> indique qu'une personne victime ou témoin d'une infraction sur internet peut faire un signalement sur <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener">Pharos</a>.</p>

<h2>Être renseigné</h2>
<p>Le ministère de la Justice indique le numéro d'Info Escroqueries : 0 805 805 817, appel gratuit depuis la France, du lundi au vendredi de 9 h à 18 h 30.</p>

<h2>Sources</h2>
<ul>
  <li>Service-public.gouv.fr, <a href="https://www.service-public.gouv.fr/particuliers/actualites/A16378" target="_blank" rel="noopener">fiche « Escroquerie »</a>, vérifiée le 28 mai 2025, et <a href="https://www.service-public.gouv.fr/particuliers/actualites/A15295" target="_blank" rel="noopener">page sur le dépôt de plainte pour escroquerie</a>.</li>
  <li>Ministère de la Justice, <a href="https://www.justice.fr/je-suis-victime/atteintes-biens/arnaque-fraude-escroquerie" target="_blank" rel="noopener">page « Arnaque, fraude, escroquerie »</a>, consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Où porter plainte pour une escroquerie ?", r: "Selon service-public.gouv.fr, à la police, à la gendarmerie, ou par courrier auprès du procureur. Pour certaines escroqueries commises en ligne, la plainte peut être déposée en ligne sur le service THESEE." },
    { q: "Quel est le numéro d'Info Escroqueries ?", r: "Le ministère de la Justice indique le 0 805 805 817, appel gratuit depuis la France, du lundi au vendredi de 9 h à 18 h 30." }
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Arnaques financières", resume: "Listes noires de l'AMF" }
  ],
});

const guide18 = makeArnaqueGuide({
  slug: "/arnaques-finances/crypto/",
  title: "Crypto-actifs : liste noire et liste blanche de l'AMF",
  h1: "Crypto-actifs : liste noire et liste blanche de l'AMF",
  h1Highlight: "AMF",
  description: "Crypto-actifs : la liste noire des sites non autorisés et la liste blanche des prestataires, d'après les publications de l'Autorité des marchés financiers.",
  eyebrow: "Arnaques",
  crumbLabel: "Crypto-actifs",
  lead: "L'Autorité des marchés financiers (AMF) publie une liste noire de sites non autorisés à proposer des crypto-actifs et une liste blanche de prestataires autorisés. Cette page reprend ce qu'en disent ses publications.",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>La liste noire</h2>
<p>L'AMF publie la liste des sites internet proposant illégalement en France des crypto-actifs ou des services sur crypto-actifs. Elle est accessible depuis sa page <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-noires-et-mises-en-garde" target="_blank" rel="noopener">« Listes noires et mises en garde »</a>.</p>
<p>L'AMF avertit que ses listes noires ne sont pas exhaustives : un établissement ou une plateforme qui n'y figure pas n'est pas nécessairement fiable pour autant.</p>

<h2>La liste blanche</h2>
<p>Selon l'AMF, pour proposer en France des services sur crypto-actifs, un intermédiaire doit disposer du statut de prestataire de services sur actifs numériques (PSAN) ou de prestataire de services sur crypto-actifs (PSCA). La <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-blanches" target="_blank" rel="noopener">liste blanche</a> recensant ces professionnels est publiée sur son site.</p>
<p>L'AMF indique que le régime des PSAN est remplacé, depuis le 30 décembre 2024, par un régime européen qui a créé le statut de PSCA, avec une période de transition pour les PSAN enregistrés ou agréés.</p>

<h2>Sources</h2>
<ul>
  <li>AMF, <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-noires-et-mises-en-garde" target="_blank" rel="noopener">Listes noires et mises en garde</a>, page consultée le 08/12/2026.</li>
  <li>AMF, <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-blanches" target="_blank" rel="noopener">Listes blanches</a>.</li>
  <li>AMF, <a href="https://www.amf-france.org/fr/actualites-publications/actualites/lamf-alerte-les-epargnants-sur-limportance-de-consulter-la-liste-blanche-des-prestataires-de" target="_blank" rel="noopener">« L'AMF alerte les épargnants sur l'importance de consulter la liste blanche des PSAN »</a>.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Une plateforme absente de la liste noire de l'AMF est-elle fiable ?", r: "Pas nécessairement. L'AMF avertit que ses listes noires ne sont pas exhaustives et qu'une plateforme qui n'y figure pas n'est pas nécessairement fiable pour autant." },
    { q: "Comment savoir si un prestataire crypto est autorisé en France ?", r: "L'AMF publie une liste blanche des prestataires de services sur actifs numériques (PSAN) et des prestataires de services sur crypto-actifs (PSCA) autorisés." }
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Arnaques financières", resume: "Listes noires de l'AMF" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'une escroquerie", resume: "Démarches officielles" }
  ],
});

const guide19 = makeArnaqueGuide({
  slug: "/arnaques-finances/verifier-societe-autorisee/",
  title: "Vérifier qu'une société financière est autorisée : Regafi et Orias",
  h1: "Vérifier une société financière : Regafi et Orias",
  h1Highlight: "Regafi et Orias",
  description: "Vérifier qu'une société financière est autorisée en France : les registres Regafi et Orias et les listes noires, d'après l'Autorité des marchés financiers.",
  eyebrow: "Arnaques",
  crumbLabel: "Vérifier une autorisation",
  lead: "L'Autorité des marchés financiers (AMF) indique où vérifier qu'un intermédiaire financier est autorisé à exercer en France. Cette page reprend ses indications.",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<h2>Les deux registres indiqués par l'AMF</h2>
<p>La <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/faire-les-verifications" target="_blank" rel="noopener">page « Vérifier une autorisation » de l'AMF</a> renvoie vers :</p>
<ul>
  <li><a href="https://www.regafi.fr" target="_blank" rel="noopener">Regafi</a>, pour vérifier si un prestataire de services d'investissement est agréé ;</li>
  <li>l’<a href="https://www.orias.fr" target="_blank" rel="noopener">Orias</a>, pour vérifier si un conseiller en investissements financiers est habilité. Selon l'AMF, l'Orias recense l'ensemble des intermédiaires en assurance, banque et finance.</li>
</ul>

<h2>Les usurpations d'identité</h2>
<p>L'AMF appelle à l'attention lors de cette vérification : des escrocs se font passer pour des acteurs inscrits sur Regafi.</p>

<h2>Les listes noires</h2>
<p>L'AMF présente ses <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-noires-et-mises-en-garde" target="_blank" rel="noopener">listes noires</a> comme un autre outil de vérification. Elle précise qu'une société absente des listes noires doit tout de même disposer des autorisations nécessaires pour exercer en France.</p>
<p>En cas de doute, l'AMF invite à contacter Épargne Info Service au 01 53 45 62 00.</p>

<h2>Sources</h2>
<ul>
  <li>AMF, <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/faire-les-verifications" target="_blank" rel="noopener">Vérifier une autorisation</a>, page consultée le 08/12/2026.</li>
  <li>AMF, <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-noires-et-mises-en-garde" target="_blank" rel="noopener">Listes noires et mises en garde</a>, page consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Où vérifier qu'un prestataire de services d'investissement est agréé ?", r: "L'AMF renvoie vers le registre Regafi." },
    { q: "Où vérifier qu'un conseiller en investissements financiers est habilité ?", r: "L'AMF renvoie vers le site de l'Orias." }
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Arnaques financières", resume: "Listes noires de l'AMF" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'une escroquerie", resume: "Démarches officielles" }
  ],
});

// ============================================================================
// GUIDES ODISSÉ (3 pages)
// ============================================================================

const guide20 = {
  slugPage: "/epidemies/grippe/",
  title: "Grippe : où trouver les données officielles de surveillance",
  h1: "Grippe : les données officielles de surveillance",
  h1Highlight: "officielles",
  description: "Grippe : le bulletin hebdomadaire de Santé publique France, les données Odissé par département, et ce qu'affiche l'application Veille Citoyenne.",
  eyebrow: "Épidémies",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Grippe", url: SITE + "/epidemies/grippe/" }],
  lead: "Santé publique France publie chaque semaine un bulletin sur les infections respiratoires aiguës, dont la grippe, et met ses indicateurs à disposition sur sa plateforme Odissé. Cette page indique où les trouver et ce qu'affiche l'application Veille Citoyenne.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Grippe, données de surveillance",
  datePublished: NOW, dateModified: "2026-12-08T15:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<div class="callout"><p><b>À savoir</b> : Veille Citoyenne n'est pas un professionnel de santé et ne donne aucun conseil médical. Cette page renvoie vers les publications des autorités, sans les commenter.</p></div>

<h2>Le bulletin de Santé publique France</h2>
<p>Santé publique France publie chaque semaine un bulletin national « Infections respiratoires aiguës », qui couvre la grippe, la bronchiolite et le Covid-19, ainsi que des bulletins régionaux. Exemple : le <a href="https://www.santepubliquefrance.fr/sites/default/files/2026-11/bullnat_ira_20261118.pdf" target="_blank" rel="noopener">bulletin de la semaine 46, publié le 18 novembre 2026</a>. Ce bulletin renvoie vers la plateforme Odissé pour l'ensemble des indicateurs.</p>
<p>La situation de la grippe pour la semaine en cours se lit dans le dernier bulletin publié, pas sur cette page.</p>

<h2>Les données Odissé</h2>
<p>Sur <a href="https://odisse.santepubliquefrance.fr" target="_blank" rel="noopener">Odissé</a>, le jeu <a href="https://odisse.santepubliquefrance.fr/explore/dataset/grippe-passages-aux-urgences-et-actes-sos-medecins-departement/information/" target="_blank" rel="noopener">« Grippe : passages aux urgences et actes SOS Médecins (département) »</a> rassemble les indicateurs de surveillance des passages aux urgences (réseau OSCOUR) et des consultations SOS Médecins pour grippe ou syndrome grippal, issus du système SurSaUD.</p>

<h2>Ce qu'affiche l'application Veille Citoyenne</h2>
<p>Pour le département choisi, l'application lit sur Odissé le taux de passages aux urgences pour grippe, tous âges confondus, pour la dernière semaine disponible, et le compare à la semaine précédente.</p>
<p>Elle affiche ensuite un niveau qu'elle calcule elle-même :</p>
<ul>
  <li>« Activité normale » ;</li>
  <li>« Activité élevée » : la valeur atteint le 75e centile des 52 dernières semaines du département ;</li>
  <li>« Épidémie en cours » : la valeur atteint le 90e centile des 52 dernières semaines du département et dépasse un seuil fixe ;</li>
  <li>« À surveiller » : le niveau est normal, mais la valeur a augmenté de plus de 30 % en une semaine.</li>
</ul>
<p><strong>Ces niveaux sont calculés par l'application. Ce ne sont pas les phases épidémiques publiées par Santé publique France.</strong> Les données sont conservées 24 heures avant d'être relues.</p>

<h2>Sources</h2>
<ul>
  <li>Santé publique France, <a href="https://www.santepubliquefrance.fr/sites/default/files/2026-11/bullnat_ira_20261118.pdf" target="_blank" rel="noopener">bulletin « Infections respiratoires aiguës », semaine 46, publié le 18 novembre 2026</a> (PDF).</li>
  <li>Santé publique France, plateforme Odissé, <a href="https://odisse.santepubliquefrance.fr/explore/dataset/grippe-passages-aux-urgences-et-actes-sos-medecins-departement/information/" target="_blank" rel="noopener">fiche du jeu de données grippe par département</a>, consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Où trouver la situation de la grippe cette semaine ?", r: "Dans le dernier bulletin « Infections respiratoires aiguës » de Santé publique France, publié chaque semaine, et sur sa plateforme Odissé." },
    { q: "Les niveaux affichés par l'application sont-ils ceux de Santé publique France ?", r: "Non. L'application calcule ses propres niveaux à partir du taux de passages aux urgences publié sur Odissé pour votre département. Ce ne sont pas les phases épidémiques publiées par Santé publique France." },
  ],
  related: [
    { url: "/epidemies/bronchiolite-nourrisson/", titre: "Bronchiolite", resume: "Données de surveillance" },
    { url: "/epidemies/pollen-allergie/", titre: "Pollens", resume: "Indice pollen" },
  ],
  author: AUTHOR,
};

const guide21 = {
  slugPage: "/epidemies/bronchiolite-nourrisson/",
  title: "Bronchiolite du nourrisson : où trouver les données officielles",
  h1: "Bronchiolite du nourrisson : les données officielles",
  h1Highlight: "officielles",
  description: "Bronchiolite du nourrisson : le bulletin hebdomadaire de Santé publique France, les données Odissé par département, et ce qu'affiche l'application Veille Citoyenne.",
  eyebrow: "Épidémies",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Bronchiolite", url: SITE + "/epidemies/bronchiolite-nourrisson/" }],
  lead: "Santé publique France suit la bronchiolite chez les enfants de moins d'un an dans son bulletin hebdomadaire sur les infections respiratoires aiguës, et met ses indicateurs à disposition sur sa plateforme Odissé. Cette page indique où les trouver et ce qu'affiche l'application Veille Citoyenne.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Bronchiolite, données de surveillance",
  datePublished: NOW, dateModified: "2026-12-08T15:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<div class="callout"><p><b>À savoir</b> : Veille Citoyenne n'est pas un professionnel de santé et ne donne aucun conseil médical. Cette page renvoie vers les publications des autorités, sans les commenter.</p></div>

<h2>Le bulletin de Santé publique France</h2>
<p>Santé publique France publie chaque semaine un bulletin national « Infections respiratoires aiguës », qui couvre la grippe, la bronchiolite et le Covid-19, ainsi que des bulletins régionaux. Exemple : le <a href="https://www.santepubliquefrance.fr/sites/default/files/2026-11/bullnat_ira_20261118.pdf" target="_blank" rel="noopener">bulletin de la semaine 46, publié le 18 novembre 2026</a>. Ce bulletin renvoie vers la plateforme Odissé pour l'ensemble des indicateurs.</p>
<p>La situation de la bronchiolite pour la semaine en cours se lit dans le dernier bulletin publié, pas sur cette page.</p>

<h2>Les données Odissé</h2>
<p>Les indicateurs de passages aux urgences et d'actes SOS Médecins pour bronchiolite sont publiés par département sur la plateforme <a href="https://odisse.santepubliquefrance.fr" target="_blank" rel="noopener">Odissé</a> de Santé publique France.</p>

<h2>Ce qu'affiche l'application Veille Citoyenne</h2>
<p>Pour le département choisi, l'application lit sur Odissé le taux de passages aux urgences pour bronchiolite, pour la classe d'âge « 0 an », pour la dernière semaine disponible, et le compare à la semaine précédente.</p>
<p>Elle affiche ensuite un niveau qu'elle calcule elle-même :</p>
<ul>
  <li>« Activité normale » ;</li>
  <li>« Activité élevée » : la valeur atteint le 75e centile des 52 dernières semaines du département ;</li>
  <li>« Épidémie en cours » : la valeur atteint le 90e centile des 52 dernières semaines du département et dépasse un seuil fixe ;</li>
  <li>« À surveiller » : le niveau est normal, mais la valeur a augmenté de plus de 30 % en une semaine.</li>
</ul>
<p><strong>Ces niveaux sont calculés par l'application. Ce ne sont pas les phases épidémiques publiées par Santé publique France.</strong> Les données sont conservées 24 heures avant d'être relues.</p>

<h2>Sources</h2>
<ul>
  <li>Santé publique France, <a href="https://www.santepubliquefrance.fr/sites/default/files/2026-11/bullnat_ira_20261118.pdf" target="_blank" rel="noopener">bulletin « Infections respiratoires aiguës », semaine 46, publié le 18 novembre 2026</a> (PDF).</li>
  <li>Santé publique France, plateforme <a href="https://odisse.santepubliquefrance.fr" target="_blank" rel="noopener">Odissé</a>, consultée le 08/12/2026.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Où trouver la situation de la bronchiolite cette semaine ?", r: "Dans le dernier bulletin « Infections respiratoires aiguës » de Santé publique France, publié chaque semaine, et sur sa plateforme Odissé." },
    { q: "Les niveaux affichés par l'application sont-ils ceux de Santé publique France ?", r: "Non. L'application calcule ses propres niveaux à partir du taux de passages aux urgences publié sur Odissé pour votre département. Ce ne sont pas les phases épidémiques publiées par Santé publique France." },
  ],
  related: [
    { url: "/epidemies/grippe/", titre: "Grippe", resume: "Données de surveillance" },
    { url: "/epidemies/pollen-allergie/", titre: "Pollens", resume: "Indice pollen" },
  ],
  author: AUTHOR,
};

const guide22 = {
  slugPage: "/epidemies/pollen-allergie/",
  title: "Pollens : où trouver l'indice pollen officiel",
  h1: "Pollens : où trouver l'indice pollen",
  h1Highlight: "indice pollen",
  description: "Pollens : l'indice pollen d'Atmo France, ce qu'il couvre, et ce qu'affiche l'application Veille Citoyenne.",
  eyebrow: "Pollens",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Pollens", url: SITE + "/epidemies/pollen-allergie/" }],
  lead: "Depuis avril 2025, l'information sur les pollens dans l'air est diffusée par Atmo France, sous la forme d'un indice pollen. Cette page indique ce que couvre cet indice et ce qu'affiche l'application Veille Citoyenne.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Indice pollen",
  datePublished: NOW, dateModified: "2026-12-08T15:00:00+01:00",
  contentHtml: `
<div class="warning"><p><b>Brouillon en cours de relecture</b> : page non publiée. Faits vérifiés le 08/12/2026 à partir des sources listées en bas de page.</p></div>

<div class="callout"><p><b>À savoir</b> : Veille Citoyenne n'est pas un professionnel de santé et ne donne aucun conseil médical. Cette page renvoie vers les publications des autorités, sans les commenter.</p></div>

<h2>Qui publie l'information sur les pollens</h2>
<p>Le Réseau national de surveillance aérobiologique (RNSA), qui assurait jusque-là la surveillance des pollens, a été placé en liquidation judiciaire le 26 mars 2025 (communiqué d'Atmo France du 18 septembre 2025).</p>
<p>Atmo France, la fédération des associations agréées de surveillance de la qualité de l'air, diffuse un indice pollen depuis le 2 avril 2025.</p>

<h2>Ce que couvre l'indice pollen</h2>
<p>D'après la <a href="https://www.data.gouv.fr/datasets/indice-pollen" target="_blank" rel="noopener">fiche du jeu de données « Indice pollen »</a> sur data.gouv.fr :</p>
<ul>
  <li>l'indice est disponible à l'échelle de la commune, pour la France métropolitaine et la Corse ;</li>
  <li>il porte sur trois jours : le jour même, le lendemain et le surlendemain ;</li>
  <li>il est publié chaque jour à 13 h ;</li>
  <li>il couvre six pollens : ambroisie, armoise, aulne, bouleau, graminées, olivier.</li>
</ul>

<h2>Ce qu'affiche l'application Veille Citoyenne</h2>
<p>L'application lit l'indice pollen d'Atmo France pour la commune que vous avez choisie.</p>

<h2>Sources</h2>
<ul>
  <li>Atmo France, <a href="https://www.atmo-france.org/sites/federation/files/medias/documents/2025-09/20250918_communication_pollens_VF_0.pdf" target="_blank" rel="noopener">communiqué du 18 septembre 2025 sur la surveillance des pollens</a> (PDF).</li>
  <li>Atmo France, <a href="https://www.atmo-france.org/sites/federation/files/medias/documents/2026-05/ATMO_rapport2025_VF.pdf" target="_blank" rel="noopener">rapport d'activité 2025</a> (PDF).</li>
  <li>Que Choisir, <a href="https://www.quechoisir.org/actualite-allergies-bientot-un-nouvel-indice-pollen-n165380/" target="_blank" rel="noopener">article sur le lancement de l'indice pollen au 2 avril 2025</a>.</li>
  <li>data.gouv.fr, <a href="https://www.data.gouv.fr/datasets/indice-pollen" target="_blank" rel="noopener">jeu de données « Indice pollen » d'Atmo France</a>, dernière mise à jour affichée : 23 octobre 2026. Données sous licence ODbL. Source des données : Atmo France et les associations agréées de surveillance de la qualité de l'air.</li>
</ul>
<p>Une erreur sur cette page ? Écrivez à <a href="mailto:contact@veillecitoyenne.fr">contact@veillecitoyenne.fr</a>.</p>
`,
  faq: [
    { q: "Qui publie l'indice pollen en France ?", r: "Atmo France, la fédération des associations agréées de surveillance de la qualité de l'air, diffuse un indice pollen depuis le 2 avril 2025." },
    { q: "Quels pollens sont couverts par l'indice ?", r: "Selon la fiche du jeu de données publiée sur data.gouv.fr : ambroisie, armoise, aulne, bouleau, graminées et olivier." },
  ],
  related: [
    { url: "/epidemies/grippe/", titre: "Grippe", resume: "Données de surveillance" },
    { url: "/epidemies/bronchiolite-nourrisson/", titre: "Bronchiolite", resume: "Données de surveillance" },
  ],
  author: AUTHOR,
};

// === Main ===
const guides = [guide1, guide2, guide3, guide5, guide6, guide7, guide8, guide9, guide10, guide11, guide12, guide13, guide14, guide15, guide16, guide17, guide18, guide19, guide20, guide21, guide22];
let total = 0;
for (const g of guides) {
  const outDir = REPO_ROOT + g.slugPage.replace(/^\//, "");
  mkdirSync(outDir, { recursive: true });
  const html = renderPageGuide(g);
  writeFileSync(outDir + "index.html", html);
  total += html.length;
  console.log(`✓ ${g.slugPage}index.html (${html.length} octets)`);
}
console.log(`\n→ ${guides.length} guides éditoriaux générés (${total} octets total)`);
