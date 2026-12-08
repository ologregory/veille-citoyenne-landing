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
  title: "J'ai mangé un produit rappelé : que faire ? Marche à suivre",
  h1: "J'ai mangé un produit rappelé, que faire ?",
  h1Highlight: "produit rappelé",
  description: "Vous avez consommé un produit qui vient d'être rappelé ? Voici la conduite à tenir selon le type de risque, les symptômes à surveiller et quand consulter un médecin.",
  eyebrow: "Guide pratique",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Rappels alimentaires", url: SITE + "/rappels-alimentaires/" },
    { name: "Produit consommé : que faire ?", url: SITE + "/rappels-alimentaires/produit-rappele-consomme-que-faire/" },
  ],
  lead: "Un rappel sort et vous réalisez que vous avez consommé le produit concerné. Dans la majorité des cas, il n'y a aucune conséquence. Mais il est utile de savoir quels signes surveiller et quand il faut consulter rapidement.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Guide : j'ai mangé un produit rappelé",
  datePublished: NOW,
  dateModified: NOW,
  contentHtml: `
<h2>1. Identifier le risque mentionné dans le rappel</h2>
<p>Chaque fiche RappelConso indique un <strong>motif de rappel</strong> et un <strong>risque encouru</strong>. C'est la première information à repérer. Les motifs les plus fréquents sont :</p>
<ul>
  <li><strong>Contamination bactériologique</strong> : Listeria monocytogenes, Salmonella, E. coli, staphylocoques. Risque principalement digestif ou systémique.</li>
  <li><strong>Allergène non déclaré</strong> : lait, œuf, gluten, soja, fruits à coque. Pas de risque sauf si vous êtes allergique à l'ingrédient en question.</li>
  <li><strong>Corps étranger</strong> : verre, métal, plastique. Risque de blessure, pas d'intoxication.</li>
  <li><strong>Résidus chimiques</strong> : oxyde d'éthylène, pesticides, métaux lourds. Risque long terme, pas aigu.</li>
  <li><strong>Mycotoxines</strong> : aflatoxines, ochratoxines. Risque long terme.</li>
</ul>
<div class="callout"><p><b>À retenir</b> : la conduite à tenir dépend du risque. Un allergène non déclaré ne vous concerne pas si vous n'êtes pas allergique. Une contamination bactérienne demande au contraire de rester vigilant quelques jours.</p></div>

<h2>2. Je n'ai aucun symptôme</h2>
<p>Dans la plupart des cas, vous ne développerez aucun symptôme. Les contrôles RappelConso retirent des lots à titre préventif, souvent avant même qu'un cas ne soit rapporté. La contamination d'un lot ne signifie pas que chaque pot, chaque sachet ou chaque bouteille du lot est forcément contaminé.</p>
<p>Si vous n'avez rien ressenti depuis la consommation, voici les délais de surveillance recommandés selon le pathogène :</p>
<ul>
  <li><strong>Salmonellose</strong> : symptômes 6 à 72 h après ingestion. Au-delà de 5 jours sans symptôme, le risque est écarté.</li>
  <li><strong>E. coli entéro-hémorragique</strong> : symptômes 3 à 4 jours en moyenne, jusqu'à 10 jours maximum.</li>
  <li><strong>Listeria</strong> : incubation jusqu'à 70 jours chez les personnes vulnérables (femmes enceintes, immunodéprimés, personnes âgées). Chez une personne en bonne santé, l'infection est souvent asymptomatique ou bénigne.</li>
  <li><strong>Campylobacter</strong> : symptômes 2 à 5 jours après ingestion.</li>
</ul>

<h2>3. Je ressens des symptômes</h2>
<p>Les symptômes évocateurs d'une intoxication alimentaire sont : nausées, vomissements, diarrhée (parfois sanglante), crampes abdominales, fièvre. Dans la majorité des cas, ces symptômes passent en 24 à 48 heures sans traitement particulier, en s'hydratant.</p>
<div class="warning"><p><b>Consultez un médecin rapidement</b> si vous présentez : fièvre au-dessus de 38,5 °C qui ne cède pas, diarrhée sanglante, signes de déshydratation importante (bouche sèche, urines rares et foncées, vertiges), douleurs abdominales intenses, raideur de la nuque, confusion, ou si les symptômes durent plus de 3 jours.</p></div>
<p>Allez aux urgences sans attendre si vous êtes <strong>enceinte</strong>, <strong>immunodéprimé</strong>, ou si c'est un <strong>nourrisson ou une personne âgée</strong> qui présente ces signes.</p>

<h2>4. Que dire au médecin</h2>
<p>Précisez toujours à votre médecin ou aux urgences :</p>
<ul>
  <li>Le <strong>nom exact du produit</strong> consommé et sa marque.</li>
  <li>La <strong>date et l'heure de consommation</strong>.</li>
  <li>Le <strong>motif du rappel</strong> tel qu'indiqué sur RappelConso (nom du pathogène ou de la contamination).</li>
  <li>Le <strong>numéro de lot</strong> si vous l'avez noté avant de jeter le produit.</li>
  <li>Le <strong>lien vers la fiche RappelConso</strong> correspondante.</li>
</ul>
<p>Cette information change la prise en charge : certaines infections demandent des analyses biologiques spécifiques et un traitement antibiotique ciblé.</p>

<h2>5. Déclarer une intoxication</h2>
<p>Si vous avez contracté une intoxication alimentaire liée à un produit rappelé, vous pouvez le signaler à la <strong>DGCCRF</strong> via <a href="https://signal.conso.gouv.fr" target="_blank" rel="noopener">signal.conso.gouv.fr</a>. Cela aide les autorités à mesurer l'ampleur réelle du problème et à ajuster la portée des rappels.</p>
<p>Pour un empoisonnement avéré, les <strong>Centres antipoison</strong> régionaux sont joignables 24 h/24 au 01 40 05 48 48 (Paris) ou autres numéros régionaux. Ils peuvent orienter vers la bonne prise en charge en quelques minutes.</p>

<h2>6. Et si je veux être prévenu AVANT d'avoir consommé ?</h2>
<p>Les rappels tombent souvent plusieurs jours après la mise en rayon du produit. L'idéal est d'être prévenu dès qu'un rappel est publié, pour pouvoir vérifier si vous avez le produit chez vous.</p>
<p>L'application <strong>Veille Citoyenne</strong> agrège les rappels RappelConso en temps réel et envoie une notification instantanée pour les catégories que vous avez sélectionnées. Elle permet aussi de <a href="/guides/scanner-code-barres/">scanner un code-barres</a> pour vérifier qu'un produit n'est pas rappelé.</p>
`,
  faq: [
    { q: "Combien de temps après avoir mangé un produit peut-on tomber malade ?", r: "Cela dépend du pathogène : 6 à 72 h pour une salmonelle, 2 à 5 jours pour Campylobacter, jusqu'à 10 jours pour E. coli entérohémorragique, jusqu'à 70 jours pour Listeria chez une personne vulnérable." },
    { q: "Dois-je aller aux urgences si je n'ai aucun symptôme ?", r: "Non, dans l'immense majorité des cas vous ne développerez aucun symptôme. Les urgences se consultent en cas de fièvre élevée, diarrhée sanglante, signes de déshydratation importante, ou si vous êtes enceinte, immunodéprimé, nourrisson ou personne âgée." },
    { q: "Dois-je garder le produit rappelé comme preuve ?", r: "Notez au moins le numéro de lot, la date et la marque avant de le jeter ou de le rapporter au magasin. Si vous présentez des symptômes, cette information est précieuse pour votre médecin." },
    { q: "Où signaler une intoxication alimentaire liée à un rappel ?", r: "Sur signal.conso.gouv.fr (DGCCRF) ou en appelant le Centre antipoison régional. Votre médecin peut aussi faire une déclaration obligatoire pour certaines infections (listériose, salmonellose à sérotypes typhiques)." },
  ],
  related: [
    { url: "/rappels-alimentaires/remboursement-produit-rappele/", titre: "Se faire rembourser", resume: "Procédures enseigne par enseigne" },
    { url: "/rappels-alimentaires/", titre: "Tous les rappels alimentaires", resume: "Liste à jour en temps réel" },
    { url: "/guides/scanner-code-barres/", titre: "Scanner un produit", resume: "Vérifier en 2 secondes" },
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDE 2 — Se faire rembourser un produit rappelé
// ============================================================================
const guide2 = {
  slugPage: "/rappels-alimentaires/remboursement-produit-rappele/",
  title: "Se faire rembourser un produit rappelé : procédure par enseigne",
  h1: "Se faire rembourser un produit rappelé",
  h1Highlight: "rembourser",
  description: "Comment obtenir le remboursement d'un produit rappelé ? Procédures chez Leclerc, Carrefour, Lidl, Intermarché, et en cas de perte du ticket de caisse.",
  eyebrow: "Guide pratique",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Rappels alimentaires", url: SITE + "/rappels-alimentaires/" },
    { name: "Remboursement", url: SITE + "/rappels-alimentaires/remboursement-produit-rappele/" },
  ],
  lead: "Un produit que vous avez acheté est rappelé. Vous avez le droit à un remboursement intégral, même sans ticket de caisse dans la plupart des cas. Voici comment procéder concrètement.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Se faire rembourser un produit rappelé",
  datePublished: NOW,
  dateModified: NOW,
  contentHtml: `
<h2>Vos droits en cas de rappel</h2>
<p>Un rappel de produit déclenche automatiquement une <strong>obligation de remboursement</strong> pour le vendeur, qu'il s'agisse du fabricant ou du distributeur. Cette obligation découle du Code de la consommation, de la garantie légale de conformité (articles L217-3 et suivants) et du principe de responsabilité du fait des produits défectueux.</p>
<p>En pratique, vous rapportez le produit en magasin et vous êtes remboursé, sans discussion possible. Les enseignes ne peuvent pas vous refuser le remboursement, ni vous imposer un bon d'achat à la place d'un remboursement en liquide ou par virement, sauf accord mutuel.</p>

<h2>Procédures par enseigne</h2>

<h3>Leclerc</h3>
<p>Rapportez le produit à l'accueil de l'hypermarché ou du drive. Le remboursement est fait immédiatement en liquide, par virement sur la carte bancaire utilisée pour l'achat, ou en bon d'achat selon votre préférence. Si vous n'avez plus le ticket, le magasin peut souvent retrouver l'achat avec votre carte de fidélité ou votre relevé bancaire.</p>

<h3>Carrefour (hyper, Market, City, Express)</h3>
<p>Rapportez le produit au point accueil de n'importe quel magasin Carrefour, pas forcément celui où vous l'avez acheté (vérifié pour les produits sous marque Carrefour). Pour un produit tiers rappelé, préférez le magasin d'achat pour éviter les refus. La carte Pass ou la carte de fidélité facilite la preuve d'achat.</p>

<h3>Lidl</h3>
<p>Lidl applique une politique de remboursement sans ticket très permissive. Rapportez le produit à l'accueil, précisez qu'il s'agit d'un rappel. Le remboursement est fait en liquide pour les petits montants, par virement sur carte bancaire pour les autres. Les produits rappelés sont également listés en magasin sur un panneau d'affichage dédié.</p>

<h3>Intermarché, Super U, Auchan</h3>
<p>Même procédure : accueil du magasin, remboursement obligatoire. Super U et Auchan demandent parfois un formulaire interne à remplir. Intermarché utilise souvent sa carte de fidélité pour retracer l'achat en l'absence de ticket.</p>

<h3>Monoprix, Franprix, Casino</h3>
<p>Remboursement standard à l'accueil du magasin. Les enseignes de proximité du groupe Casino appliquent la même procédure. Picard rembourse également ses produits surgelés rappelés sur simple présentation du produit.</p>

<h3>Biocoop, Naturalia, La Vie Claire</h3>
<p>Les magasins bio appliquent les mêmes règles. Les équipes sont souvent plus attentives aux rappels car leur clientèle y est sensible. Le remboursement se fait sans difficulté, même sans ticket.</p>

<h3>Amazon, marketplaces en ligne</h3>
<p>Signalez le rappel dans votre historique de commandes, section "Un problème avec cette commande". Amazon rembourse automatiquement les produits rappelés, souvent sans demander le retour du produit. Pour les autres marketplaces (Cdiscount, La Redoute, Fnac), passez par leur service client avec la référence de commande et le lien vers la fiche RappelConso.</p>

<h2>Que faire si vous n'avez plus le ticket</h2>
<p>Trois moyens de preuve sont acceptés en l'absence de ticket de caisse :</p>
<ul>
  <li><strong>Carte de fidélité</strong> : la quasi-totalité des enseignes trace vos achats sur votre carte pour 1 à 3 ans. Demandez un historique à l'accueil.</li>
  <li><strong>Relevé bancaire</strong> : montre le montant débité le jour de l'achat. C'est admissible même si le détail des articles n'apparaît pas.</li>
  <li><strong>Ticket dématérialisé</strong> : si vous avez accepté la facturation électronique, le ticket est retrouvable dans l'application ou dans votre espace client en ligne.</li>
</ul>
<div class="callout"><p><b>À noter</b> : les enseignes doivent vous rembourser même sans preuve d'achat quand le produit est identifiable comme provenant de leur magasin (marque de distributeur, emballage spécifique). En pratique, elles sont généralement arrangeantes sur ce sujet pour éviter le mécontentement.</p></div>

<h2>Délais pour demander le remboursement</h2>
<p>Il n'y a pas de délai légal strict pour un rappel. Les enseignes acceptent les retours tant que le lot concerné circule, soit en général jusqu'à la date limite indiquée sur le produit (DLC) prolongée de quelques semaines. Pour les produits avec une longue conservation (conserves, surgelés, produits d'hygiène), les remboursements sont possibles plusieurs mois après le rappel.</p>
<p>Agissez rapidement si vous avez un doute : ne consommez pas le produit, mettez-le de côté dans un sachet identifié, et faites le remboursement dans les jours qui suivent.</p>

<h2>Que faire du produit rappelé</h2>
<p>Rapportez-le en magasin : c'est à la fois le moyen de vous faire rembourser et le circuit qui permet au distributeur de tracer les quantités restant à écarter. Si vous ne souhaitez pas vous déplacer, jetez le produit dans la poubelle ménagère après l'avoir rendu inutilisable (vider le contenu, déchirer l'emballage) pour éviter qu'il soit récupéré et consommé.</p>
<p>Ne le donnez pas à une association, ne le laissez pas dans un lieu public, ne le vendez pas. La responsabilité du consommateur qui remettrait en circulation un produit rappelé pourrait être engagée.</p>
`,
  faq: [
    { q: "Je n'ai plus le ticket de caisse, puis-je être remboursé ?", r: "Oui dans la plupart des cas. Les enseignes acceptent la carte de fidélité, le relevé bancaire ou l'identification du produit comme preuve d'achat. Les marques de distributeur sont presque toujours remboursées sans preuve." },
    { q: "Le magasin peut-il me donner un bon d'achat au lieu de me rembourser ?", r: "Non, sauf si vous êtes d'accord. Vous avez légalement droit à un remboursement dans le mode de paiement utilisé lors de l'achat (liquide, virement carte bancaire)." },
    { q: "Dois-je rapporter le produit au magasin où je l'ai acheté ?", r: "C'est préférable mais pas obligatoire pour les produits sous marque de distributeur (Lidl, Carrefour, Leclerc…). Pour les marques nationales rappelées, le magasin d'achat est plus efficace." },
    { q: "Dans quel délai dois-je demander le remboursement ?", r: "Pas de délai légal strict. En pratique, agissez dès que vous avez connaissance du rappel. Les enseignes acceptent les retours tant que le lot concerné est actif dans leur système." },
  ],
  related: [
    { url: "/rappels-alimentaires/produit-rappele-consomme-que-faire/", titre: "J'ai mangé un produit rappelé", resume: "Marche à suivre" },
    { url: "/rappels-alimentaires/leclerc/", titre: "Rappels chez Leclerc", resume: "Liste à jour" },
    { url: "/rappels-alimentaires/carrefour/", titre: "Rappels chez Carrefour", resume: "Liste à jour" },
    { url: "/rappels-alimentaires/lidl/", titre: "Rappels chez Lidl", resume: "Liste à jour" },
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDE 3 — Scanner un produit pour vérifier un rappel
// ============================================================================
const guide3 = {
  slugPage: "/guides/scanner-code-barres/",
  title: "Scanner un code-barres pour vérifier un rappel : comment faire",
  h1: "Scanner un produit pour vérifier un rappel",
  h1Highlight: "vérifier",
  description: "Comment scanner un code-barres pour savoir en 2 secondes si un produit est rappelé ? Méthodes avec application et sans application.",
  eyebrow: "Guide pratique",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Guides", url: SITE + "/guides/" },
    { name: "Scanner un produit", url: SITE + "/guides/scanner-code-barres/" },
  ],
  lead: "Vous avez un doute sur un produit chez vous ? Le code-barres contient tout ce qu'il faut pour vérifier qu'il n'est pas rappelé. Voici les deux méthodes qui fonctionnent, et leurs limites.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Scanner un code-barres pour vérifier un rappel",
  datePublished: NOW,
  dateModified: NOW,
  contentHtml: `
<h2>Ce que contient le code-barres</h2>
<p>Un code-barres standard (EAN-13 ou UPC-A) identifie précisément un produit par son <strong>GTIN</strong> (Global Trade Item Number). C'est l'identifiant utilisé par RappelConso pour tracer les produits rappelés. En scannant ce code, un outil comparait le GTIN à la base officielle et renvoie une réponse en 2 secondes : rappelé ou pas.</p>
<p>Mais attention à une subtilité importante : <strong>le code-barres identifie un modèle, pas un lot</strong>. Beaucoup de rappels ne concernent pas tous les packs d'un même produit, mais uniquement certains lots. Le vrai contrôle complet demande donc aussi de vérifier le numéro de lot imprimé sur l'emballage (généralement à côté de la DLC/DDM).</p>

<h2>Méthode 1 : l'application Veille Citoyenne</h2>
<p>C'est la méthode la plus directe.</p>
<ol>
  <li>Ouvrez l'app, cliquez sur l'icône de scanner (en bas à droite).</li>
  <li>Approchez le code-barres de votre caméra. La reconnaissance est quasi instantanée.</li>
  <li>Le résultat s'affiche : soit "Pas de rappel connu pour ce produit", soit la fiche du rappel actif avec les lots concernés.</li>
  <li>Si un rappel existe, comparez le numéro de lot imprimé sur votre produit à ceux listés dans la fiche. Si votre lot n'est pas dans la liste, votre produit n'est pas concerné.</li>
</ol>
<p>L'app vérifie contre la base RappelConso officielle, donc le résultat est aussi fiable que la source gouvernementale. Elle gère aussi les alertes européennes Safety Gate (RAPEX) et les rappels ANSM pour les médicaments.</p>

<h2>Méthode 2 : rechercher le produit sur rappel.conso.gouv.fr</h2>
<p>Sans application, vous pouvez taper le nom du produit et la marque sur <a href="https://rappel.conso.gouv.fr/" target="_blank" rel="noopener">rappel.conso.gouv.fr</a>. La recherche renvoie les fiches de rappel associées. C'est fiable mais moins pratique : il faut connaître le libellé exact du produit, et on perd le lien direct code-barres.</p>
<p>Cette méthode marche bien si vous avez identifié un rappel dans l'actualité et que vous voulez vérifier si votre pot/boîte/sachet est concerné. Elle est plus laborieuse pour une vérification de routine.</p>

<h2>Que faire si le scan renvoie un rappel</h2>
<p>Le résultat positif donne la fiche officielle : marque, lot, motif, conduite à tenir, lien vers la fiche RappelConso. Trois actions :</p>
<ul>
  <li><strong>Vérifier le numéro de lot</strong> imprimé sur votre produit. Si votre lot n'est pas dans la liste, votre produit n'est pas rappelé.</li>
  <li><strong>Vérifier la DLC / DDM</strong> : certains rappels ne concernent que des dates de péremption précises.</li>
  <li><strong>Si votre produit est concerné</strong> : ne le consommez pas, rapportez-le en magasin pour le <a href="/rappels-alimentaires/remboursement-produit-rappele/">remboursement</a>, ou consultez notre <a href="/rappels-alimentaires/produit-rappele-consomme-que-faire/">guide si vous l'avez déjà consommé</a>.</li>
</ul>

<h2>Les limites du scan</h2>
<p>Trois cas où le scan ne suffit pas :</p>
<ul>
  <li><strong>Produits en vrac</strong> (fromage à la coupe, viande au comptoir, fruits et légumes) : pas de code-barres individuel, seule l'étiquette en magasin permet d'identifier le lot. Vérifiez auprès du magasin ou via RappelConso directement.</li>
  <li><strong>Produits importés hors Europe</strong> : les codes-barres étrangers ne sont pas toujours tracés par RappelConso. La fiche peut exister sans que le code-barres soit indexé.</li>
  <li><strong>Produits sans code-barres</strong> (restaurants, cantines, boulangerie artisanale) : seule une vérification manuelle du producteur et de la catégorie dans RappelConso est possible.</li>
</ul>

<h2>Pourquoi scanner régulièrement</h2>
<p>Les rappels tombent chaque jour, souvent plusieurs par jour sur la catégorie alimentaire. Le scan permet de vérifier <strong>à l'achat</strong> et <strong>à la consommation</strong>, en particulier pour :</p>
<ul>
  <li>Les produits achetés il y a plusieurs semaines et stockés au congélateur ou en placard.</li>
  <li>Les produits transmis par un tiers (colis cadeau, don alimentaire).</li>
  <li>Les produits destinés à des personnes à risque : enfants, femmes enceintes, immunodéprimés, personnes âgées.</li>
</ul>
`,
  faq: [
    { q: "Le scan fonctionne-t-il sans connexion internet ?", r: "Non, le scan a besoin d'une connexion pour interroger la base RappelConso en temps réel. L'app Veille Citoyenne garde en cache les derniers rappels pour un fonctionnement partiel hors ligne, mais la fraîcheur n'est garantie qu'en ligne." },
    { q: "Et pour les médicaments ? Le code-barres marche-t-il ?", r: "Oui, les boîtes de médicaments ont un code-barres GTIN ou un Data Matrix. L'app Veille Citoyenne interroge aussi la base ANSM pour détecter les rappels de lots de médicaments et les ruptures d'approvisionnement." },
    { q: "Je scanne, le produit n'est pas rappelé. Est-ce que je peux consommer en toute sécurité ?", r: "Oui, sous réserve que le produit soit en bon état visuel et dans ses dates (DLC/DDM). Un scan négatif à un instant T signifie qu'aucun rappel actif ne concerne ce GTIN. Un nouveau rappel pourrait tomber plus tard : d'où l'intérêt des notifications push qui vous préviennent sans attendre que vous rescanniez." },
  ],
  related: [
    { url: "/rappels-alimentaires/produit-rappele-consomme-que-faire/", titre: "J'ai mangé un produit rappelé", resume: "Marche à suivre" },
    { url: "/rappels-alimentaires/remboursement-produit-rappele/", titre: "Se faire rembourser", resume: "Procédures" },
    { url: "/rappels-alimentaires/", titre: "Tous les rappels alimentaires", resume: "Liste à jour" },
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
  title: "Activer les notifications de rappels sur iPhone et Android",
  h1: "Activer les notifications de rappels sur iPhone et Android",
  h1Highlight: "notifications",
  description: "Comment activer les notifications push pour recevoir instantanément les rappels de produits : procédure iPhone, Android, et choix des catégories à suivre.",
  eyebrow: "Guide pratique",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Guides", url: SITE + "/guides/" }, { name: "Activer les notifications", url: SITE + "/guides/activer-notifications-rappels/" }],
  lead: "Les rappels officiels tombent chaque jour, parfois plusieurs par heure sur l'alimentaire. Pour ne pas rater celui qui vous concerne, l'idéal est de recevoir une notification push dès qu'un rappel sort dans un domaine que vous suivez. Voici comment configurer ça en moins de deux minutes.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Activer les notifications",
  datePublished: NOW, dateModified: NOW,
  contentHtml: `
<h2>Prérequis</h2>
<p>Il vous faut l'application <strong>Veille Citoyenne</strong> installée (gratuite sur iOS et Android). Les notifications utilisent le système natif iOS / Android et respectent vos réglages globaux.</p>

<h2>Sur iPhone (iOS 16+)</h2>
<ol>
  <li>Ouvrez l'app Veille Citoyenne.</li>
  <li>Au premier lancement, iOS vous demande l'autorisation des notifications. Appuyez sur <strong>Autoriser</strong>. Si vous avez refusé, allez dans Réglages iOS → Notifications → Veille Citoyenne → activez "Autoriser les notifications".</li>
  <li>Dans l'app, allez dans <strong>Mon profil → Catégories suivies</strong>.</li>
  <li>Sélectionnez les domaines que vous voulez suivre : Alimentation (actif par défaut), et un domaine supplémentaire si vous êtes en version gratuite (Bébé, Médicaments, Automobile, Eau, Arnaques financières…). En Premium, tous les domaines sont actifs.</li>
  <li>C'est fait. Vous recevrez une notification push dès qu'un rappel concerne un de vos domaines, généralement en moins de 2 heures après la publication officielle.</li>
</ol>

<h2>Sur Android (12+)</h2>
<ol>
  <li>Ouvrez l'app Veille Citoyenne.</li>
  <li>Android vous demande l'autorisation des notifications. Appuyez sur <strong>Autoriser</strong>. Si refusé : Paramètres Android → Applications → Veille Citoyenne → Notifications → activez.</li>
  <li>Dans l'app, allez dans <strong>Mon profil → Catégories suivies</strong>, cochez les domaines à surveiller.</li>
  <li>Si vous utilisez un mode Économie d'énergie, assurez-vous que Veille Citoyenne a le droit de tourner en arrière-plan (Paramètres → Batterie → Veille Citoyenne → Autoriser).</li>
</ol>

<h2>Personnaliser les alertes</h2>
<p>Dans l'app, deux niveaux de filtrage sont possibles :</p>
<ul>
  <li><strong>Par domaine</strong> : alimentation, bébé, auto, médicaments, eau, air, arnaques, carburant, météo, épidémies.</li>
  <li><strong>Par gravité</strong> : vous pouvez choisir de n'être notifié que pour les rappels de niveau "critique" (contaminations bactériologiques graves, stop drive…), ou pour tous les rappels y compris les moins graves (allergènes, corps étrangers).</li>
</ul>

<h2>Suivre une marque ou un distributeur précis</h2>
<p>Au-delà des domaines, l'app permet de suivre des marques (Nestlé, Lactalis, Buitoni, Picot…) ou des enseignes (Leclerc, Carrefour, Lidl…). Vous ne recevez alors que les rappels qui concernent ces entités.</p>

<h2>Que faire si les notifications ne fonctionnent pas</h2>
<p>Trois causes fréquentes :</p>
<ol>
  <li><strong>Autorisation système refusée</strong> : vérifiez dans les réglages iOS ou Android (voir plus haut).</li>
  <li><strong>Mode Ne pas déranger actif</strong> : les notifications sont reçues mais silencieuses. Désactivez le mode, ou autorisez l'app à ignorer le Ne pas déranger pour les alertes critiques.</li>
  <li><strong>Économie d'énergie Android</strong> : l'app peut être bloquée en arrière-plan sur certains constructeurs (Samsung, Xiaomi, Huawei). Ajoutez l'app à la liste blanche.</li>
</ol>
`,
  faq: [
    { q: "Les notifications sont-elles gratuites ?", r: "Oui. Les notifications pour les catégories gratuites (alimentation + un domaine au choix) sont incluses. La version Premium (3,99 €/mois) débloque toutes les catégories et le scan complet." },
    { q: "Les notifications fonctionnent-elles hors connexion ?", r: "Non, l'appareil doit avoir une connexion internet pour recevoir les push. Dès qu'il se reconnecte, les notifications manquées sont reçues." },
    { q: "Puis-je recevoir aussi par email ?", r: "La notification push est la méthode principale. Un résumé quotidien par email est en cours de développement." },
  ],
  related: [
    { url: "/guides/scanner-code-barres/", titre: "Scanner un produit", resume: "Vérification ponctuelle" },
    { url: "/rappels-alimentaires/", titre: "Tous les rappels alimentaires", resume: "Pilier général" },
  ],
  author: AUTHOR,
};

const guide10 = {
  slugPage: "/qualite-eau-robinet/ma-commune/",
  title: "Ma commune : eau non conforme ? Vérifier le dernier relevé Hub'Eau",
  h1: "Ma commune : eau non conforme ?",
  h1Highlight: "non conforme",
  description: "Comment vérifier si l'eau du robinet de votre commune est actuellement non conforme : données Hub'Eau, polluants surveillés (PFAS, pesticides, nitrates, plomb), que faire.",
  eyebrow: "Guide local",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Qualité de l'eau", url: SITE + "/qualite-eau-robinet/" }, { name: "Ma commune", url: SITE + "/qualite-eau-robinet/ma-commune/" }],
  lead: "La qualité de l'eau du robinet en France est contrôlée par les ARS (Agences Régionales de Santé) qui publient leurs analyses sur Hub'Eau. Une commune peut être ponctuellement déclarée en non-conformité pour un polluant précis (pesticides, nitrates, PFAS, plomb). Voici comment vérifier la vôtre.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Eau non conforme ma commune",
  datePublished: NOW, dateModified: NOW,
  contentHtml: `
<h2>Les deux questions auxquelles vous voulez une réponse</h2>
<p>Quand on cherche "qualité eau ma commune", on veut savoir deux choses :</p>
<ul>
  <li><strong>Est-ce qu'il y a une alerte en cours ?</strong> (eau déclarée non conforme sur un polluant, restriction de consommation, interdiction temporaire)</li>
  <li><strong>Quel est le profil habituel de la commune ?</strong> (niveau de nitrates, pesticides, dureté, chlore…)</li>
</ul>
<p>Les deux ne se consultent pas au même endroit. Les alertes actives sont communiquées par la mairie et l'ARS. Le profil habituel est public sur Hub'Eau.</p>

<h2>Consulter Hub'Eau (dernier relevé officiel)</h2>
<ol>
  <li>Allez sur <a href="https://hubeau.eaufrance.fr/page/api-qualite-eau-potable" target="_blank" rel="noopener">hubeau.eaufrance.fr</a> ou sur le site <strong>Qualité de l'eau potable</strong> du ministère de la Santé.</li>
  <li>Entrez le nom de votre commune ou son code postal.</li>
  <li>Hub'Eau affiche les derniers prélèvements effectués, la date, et le verdict : conforme / non conforme sur chaque paramètre (bactériologique, chimique).</li>
</ol>
<p>Note : les ARS prélèvent à des fréquences très variables selon la taille de la commune. Une petite commune peut n'avoir qu'un contrôle par an ; une grande ville en a plusieurs par mois.</p>

<h2>Les polluants les plus surveillés</h2>
<ul>
  <li><strong>Nitrates</strong> : agriculture intensive, zones d'élevage. Limite 50 mg/L.</li>
  <li><strong>Pesticides et métabolites</strong> : traces d'herbicides (atrazine, chlortoluron…) souvent détectées à des niveaux faibles mais persistants.</li>
  <li><strong>PFAS (polluants éternels)</strong> : les analyses sont obligatoires depuis 2026 pour certains PFAS. Première vague de résultats en cours de publication.</li>
  <li><strong>Plomb</strong> : plutôt un enjeu de canalisation (anciens tuyaux) que de production.</li>
  <li><strong>Bactériologie</strong> : E. coli, entérocoques. Rare en France mais déclenche des interdictions immédiates.</li>
  <li><strong>CVM (chlorure de vinyle monomère)</strong> : issu de certaines canalisations PVC anciennes.</li>
</ul>

<h2>Que faire si votre commune est en alerte</h2>
<ul>
  <li><strong>Restriction de consommation pour une catégorie précise</strong> (nourrissons, femmes enceintes, immunodéprimés) : respectez la restriction tant qu'elle est active. Buvez de l'eau en bouteille pour la préparation des biberons.</li>
  <li><strong>Interdiction totale</strong> : n'utilisez pas l'eau pour boire, cuisiner, laver des légumes, se brosser les dents. Ne pas faire bouillir — cela n'élimine pas les pesticides, PFAS ou nitrates.</li>
  <li><strong>Non-conformité pesticide ou PFAS</strong> : dans la majorité des cas, la consommation reste autorisée (la non-conformité est un dépassement de seuil réglementaire qui n'implique pas un danger immédiat). Les autorités sanitaires précisent toujours la portée.</li>
</ul>

<h2>Être prévenu automatiquement</h2>
<p>Hub'Eau publie les données mais ne pousse pas d'alerte vers les habitants. L'application <strong>Veille Citoyenne</strong> combine Hub'Eau, VigiEau (sécheresse) et les communiqués ARS pour envoyer une notification dès qu'une alerte concerne votre commune. Vous entrez votre commune une fois, et vous êtes prévenu à chaque incident.</p>
`,
  faq: [
    { q: "L'eau de ma commune est déclarée non conforme, puis-je la boire ?", r: "Cela dépend du paramètre et du degré de dépassement. Pour les paramètres bactériologiques, non. Pour les nitrates et pesticides, souvent oui mais avec restrictions sur les publics sensibles (bébés, femmes enceintes). L'ARS publie systématiquement une consigne précise." },
    { q: "Pourquoi certains polluants (PFAS, pesticides) peuvent-ils être présents sans alerte ?", r: "Un polluant peut être détecté à un niveau inférieur au seuil réglementaire, ce qui n'est pas une non-conformité. Les seuils sont fixés pour éviter des effets sanitaires, mais la détection à bas niveau peut quand même alerter sur une tendance de fond." },
    { q: "Hub'Eau est-il à jour ?", r: "Les ARS publient leurs analyses quelques jours à quelques semaines après le prélèvement. La fréquence varie fortement selon la commune. Les très petites communes peuvent n'avoir qu'un contrôle annuel." },
  ],
  related: [
    { url: "/qualite-eau-robinet/", titre: "Qualité de l'eau du robinet", resume: "Pilier général" },
    { url: "/guides/activer-notifications-rappels/", titre: "Activer les notifications", resume: "Guide app" },
    { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Liste à jour" },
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
