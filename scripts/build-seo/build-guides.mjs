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
    { url: "/guides/yuka-vs-veille-citoyenne/", titre: "Yuka vs Veille Citoyenne", resume: "Le comparatif" },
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
  lead: "Vous avez un doute sur un produit chez vous ? Le code-barres contient tout ce qu'il faut pour vérifier qu'il n'est pas rappelé. Voici les trois méthodes qui fonctionnent, et leurs limites.",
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

<h2>Méthode 3 : les apps généralistes qui NE vérifient PAS les rappels</h2>
<p>Yuka, OpenFoodFacts, ScanUp, Siga... ces applications scannent le même code-barres mais répondent à une autre question : "ce produit est-il bon pour la santé selon tels critères nutritionnels ?". Elles n'interrogent <strong>pas</strong> la base RappelConso et ne vous diront <strong>pas</strong> qu'un produit est rappelé.</p>
<p>Un produit peut avoir un excellent score Yuka et être rappelé en même temps pour contamination. L'inverse est vrai aussi. Ce sont deux évaluations indépendantes.</p>
<div class="callout"><p><b>À retenir</b> : pour vérifier un rappel, il faut un outil branché sur RappelConso. Les applications nutritionnelles ne jouent pas ce rôle, même quand elles ont la fonction scan.</p></div>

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
    { q: "Yuka vérifie-t-il les rappels ?", r: "Non. Yuka évalue la qualité nutritionnelle et la présence d'additifs selon ses propres critères. L'application ne consulte pas la base RappelConso et ne vous dira pas qu'un produit est rappelé. Pour la vérification des rappels, utilisez Veille Citoyenne ou le site rappel.conso.gouv.fr." },
    { q: "Le scan fonctionne-t-il sans connexion internet ?", r: "Non, le scan a besoin d'une connexion pour interroger la base RappelConso en temps réel. L'app Veille Citoyenne garde en cache les derniers rappels pour un fonctionnement partiel hors ligne, mais la fraîcheur n'est garantie qu'en ligne." },
    { q: "Et pour les médicaments ? Le code-barres marche-t-il ?", r: "Oui, les boîtes de médicaments ont un code-barres GTIN ou un Data Matrix. L'app Veille Citoyenne interroge aussi la base ANSM pour détecter les rappels de lots de médicaments et les ruptures d'approvisionnement." },
    { q: "Je scanne, le produit n'est pas rappelé. Est-ce que je peux consommer en toute sécurité ?", r: "Oui, sous réserve que le produit soit en bon état visuel et dans ses dates (DLC/DDM). Un scan négatif à un instant T signifie qu'aucun rappel actif ne concerne ce GTIN. Un nouveau rappel pourrait tomber plus tard : d'où l'intérêt des notifications push qui vous préviennent sans attendre que vous rescanniez." },
  ],
  related: [
    { url: "/guides/yuka-vs-veille-citoyenne/", titre: "Yuka vs Veille Citoyenne", resume: "Le comparatif" },
    { url: "/rappels-alimentaires/produit-rappele-consomme-que-faire/", titre: "J'ai mangé un produit rappelé", resume: "Marche à suivre" },
    { url: "/rappels-alimentaires/remboursement-produit-rappele/", titre: "Se faire rembourser", resume: "Procédures" },
    { url: "/rappels-alimentaires/", titre: "Tous les rappels alimentaires", resume: "Liste à jour" },
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDE 4 — Yuka vs Veille Citoyenne : comparatif factuel
// ============================================================================
const guide4 = {
  slugPage: "/guides/yuka-vs-veille-citoyenne/",
  title: "Yuka vs Veille Citoyenne : quelle application pour quels besoins",
  h1: "Yuka vs Veille Citoyenne : le comparatif",
  h1Highlight: "comparatif",
  description: "Yuka et Veille Citoyenne scannent toutes deux des codes-barres, mais répondent à des questions différentes. Comparatif factuel des deux applications.",
  eyebrow: "Comparatif",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Guides", url: SITE + "/guides/" },
    { name: "Yuka vs Veille Citoyenne", url: SITE + "/guides/yuka-vs-veille-citoyenne/" },
  ],
  lead: "Les deux applications scannent le même code-barres, mais elles ne répondent pas à la même question. Yuka évalue la qualité nutritionnelle. Veille Citoyenne vérifie si un produit est officiellement rappelé. Comparatif détaillé.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Comparatif Yuka vs Veille Citoyenne",
  datePublished: NOW,
  dateModified: NOW,
  contentHtml: `
<h2>Ce que chaque application fait</h2>
<p><strong>Yuka</strong> est une application d'évaluation nutritionnelle. Elle scanne un produit alimentaire ou un cosmétique et renvoie un score de 0 à 100 basé sur trois critères pondérés : qualité nutritionnelle (Nutri-Score, 60 % de la note), présence d'additifs (30 %) et dimension biologique (10 %). Elle propose aussi des alternatives mieux notées.</p>
<p><strong>Veille Citoyenne</strong> est une application d'alerte citoyenne basée sur les sources officielles. Elle agrège 17 flux officiels français et européens (RappelConso, ANSM, AMF, BODACC, Safety Gate, Hub'Eau, Vigicrues, Météo France, Atmo France, VigiEau, Odissé, Prix Carburants, et d'autres) pour vous alerter en temps réel quand un sujet que vous suivez est concerné : rappel produit, rupture de médicament, arnaque signalée, eau non conforme, pic de pollution, vigilance météo.</p>

<h2>Questions auxquelles chacune répond</h2>

<h3>Avec Yuka vous savez</h3>
<ul>
  <li>Si un aliment a un bon profil nutritionnel selon le Nutri-Score.</li>
  <li>S'il contient des additifs considérés comme "à risque" par leur équipe éditoriale.</li>
  <li>Si un cosmétique contient des substances évaluées comme controversées (perturbateurs endocriniens, allergènes).</li>
  <li>Quelle alternative choisir pour un meilleur score.</li>
</ul>

<h3>Avec Veille Citoyenne vous savez</h3>
<ul>
  <li>Si un produit est <strong>officiellement rappelé</strong> par RappelConso (DGCCRF), sur la base du code-barres et du lot.</li>
  <li>Si un médicament de votre armoire est en <strong>rupture d'approvisionnement</strong> ou rappelé (base ANSM).</li>
  <li>Si une société financière est signalée par <strong>l'AMF comme arnaque</strong> (liste noire officielle).</li>
  <li>Si <strong>votre commune</strong> a une alerte eau non conforme, un pic de pollution de l'air, une vigilance météo, une restriction sécheresse.</li>
  <li>Si une entreprise est en <strong>liquidation judiciaire</strong> (BODACC).</li>
</ul>

<h2>Points où les deux se complètent, pas où elles se concurrencent</h2>
<p>Un produit peut avoir un excellent score Yuka et être rappelé en même temps pour contamination bactérienne. L'inverse est vrai aussi : un produit avec un mauvais Nutri-Score n'est pas rappelé pour autant. Les deux évaluations couvrent des dimensions indépendantes :</p>
<ul>
  <li><strong>Qualité habituelle</strong> du produit (Yuka) : vrai en permanence, dépend de la recette.</li>
  <li><strong>État du lot</strong> (Veille Citoyenne) : vrai à l'instant T, dépend des contrôles.</li>
</ul>
<p>Pour une famille qui veut à la fois bien manger et éviter les dangers avérés, les deux apps sont utilisables simultanément. Elles ne scannent pas la même chose, elles répondent chacune à un moitié du problème.</p>

<h2>Tableau comparatif</h2>
<table style="width:100%;border-collapse:collapse;margin:20px 0;font-size:.98rem">
  <thead>
    <tr style="background:var(--primary-soft);color:var(--ink)">
      <th style="text-align:left;padding:14px 10px;border-radius:12px 0 0 0">Critère</th>
      <th style="text-align:left;padding:14px 10px">Yuka</th>
      <th style="text-align:left;padding:14px 10px;border-radius:0 12px 0 0">Veille Citoyenne</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid var(--line)"><td style="padding:12px 10px"><b>Ce qu'elle scanne</b></td><td style="padding:12px 10px">Aliments, cosmétiques</td><td style="padding:12px 10px">Aliments, médicaments, et plus largement produits non alimentaires</td></tr>
    <tr style="border-bottom:1px solid var(--line)"><td style="padding:12px 10px"><b>Source principale</b></td><td style="padding:12px 10px">OpenFoodFacts (community) + base Yuka interne</td><td style="padding:12px 10px">RappelConso + ANSM + AMF + BODACC + 13 autres sources officielles</td></tr>
    <tr style="border-bottom:1px solid var(--line)"><td style="padding:12px 10px"><b>Alertes en temps réel</b></td><td style="padding:12px 10px">Non</td><td style="padding:12px 10px">Oui, notifications push dès qu'un sujet suivi est concerné</td></tr>
    <tr style="border-bottom:1px solid var(--line)"><td style="padding:12px 10px"><b>Rappels officiels</b></td><td style="padding:12px 10px">Non traités</td><td style="padding:12px 10px">Oui, c'est le cœur du produit</td></tr>
    <tr style="border-bottom:1px solid var(--line)"><td style="padding:12px 10px"><b>Domaines couverts</b></td><td style="padding:12px 10px">Alimentation, cosmétiques</td><td style="padding:12px 10px">Alimentation, santé, finance, environnement, habitat, automobile</td></tr>
    <tr style="border-bottom:1px solid var(--line)"><td style="padding:12px 10px"><b>Local (commune, département)</b></td><td style="padding:12px 10px">Non</td><td style="padding:12px 10px">Oui (eau, air, carburant, sécheresse, météo, grippe)</td></tr>
    <tr><td style="padding:12px 10px"><b>Modèle économique</b></td><td style="padding:12px 10px">Freemium (Pro à partir de 15 €/an)</td><td style="padding:12px 10px">Freemium (Premium à 3,99 €/mois ou 35,88 €/an)</td></tr>
  </tbody>
</table>

<h2>Dans quel cas choisir l'une plutôt que l'autre</h2>
<p><strong>Yuka est plus adaptée</strong> si votre préoccupation principale est de choisir des produits avec un bon profil nutritionnel ou avec moins d'additifs. C'est un outil d'aide à l'achat en rayon, pas un outil d'alerte.</p>
<p><strong>Veille Citoyenne est plus adaptée</strong> si vous voulez être prévenu dès qu'un produit déjà chez vous devient dangereux (rappel), si vous avez un proche médicamenteux dépendant de disponibilité (ruptures), si vous êtes épargnant et voulez vérifier des courtiers, si vous êtes propriétaire et voulez vérifier un artisan, ou si vous surveillez la qualité de l'eau ou de l'air chez vous.</p>
<p>Les deux ne s'excluent pas : utiliser Yuka en rayon et Veille Citoyenne en veille passive est une combinaison cohérente pour une famille attentive.</p>

<h2>Ce que Veille Citoyenne apporte en plus du scan</h2>
<p>Au-delà du scan ponctuel, l'app envoie une notification instantanée dès qu'un produit du type que vous suivez est rappelé. Vous n'avez pas besoin de rescan : si vous avez acheté du lait infantile X il y a trois semaines et qu'il est rappelé demain, l'app vous le dit sans que vous fassiez quoi que ce soit.</p>
<p>Les 17 sources officielles couvrent une largeur que les scanners ne peuvent pas atteindre : pénurie d'amoxicilline, alerte nouvelle arnaque AMF, dépassement PFAS dans votre commune, vigilance crue sur votre département. Ce n'est pas un scanner nutritionnel qui peut couvrir ça, c'est un agrégateur d'alertes.</p>
`,
  faq: [
    { q: "Yuka détecte-t-il les rappels de produits ?", r: "Non. Yuka évalue la qualité nutritionnelle et la présence d'additifs. L'application ne consulte pas RappelConso et ne vous dira pas qu'un produit est officiellement rappelé pour contamination, allergène non déclaré ou corps étranger." },
    { q: "Veille Citoyenne note-t-elle aussi la qualité nutritionnelle ?", r: "Non. Veille Citoyenne se concentre sur les alertes officielles émises par les autorités (DGCCRF, ANSM, AMF, etc.). Pour la qualité nutritionnelle, le Nutri-Score ou Yuka restent les références." },
    { q: "Puis-je utiliser les deux applications en parallèle ?", r: "Oui, elles sont complémentaires. Yuka vous aide à choisir en rayon, Veille Citoyenne vous alerte si un produit déjà acheté devient dangereux. Elles ne scannent pas pour la même raison." },
    { q: "Veille Citoyenne couvre-t-elle aussi les cosmétiques ?", r: "Oui, les cosmétiques sont couverts via RappelConso (catégorie Hygiène-Beauté) et via le système européen Safety Gate. Les rappels cosmétiques récents (crèmes solaires, déodorants, produits capillaires) sont inclus." },
  ],
  related: [
    { url: "/guides/scanner-code-barres/", titre: "Scanner un produit", resume: "Comment ça marche" },
    { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Liste à jour" },
    { url: "/rappels-alimentaires/produit-rappele-consomme-que-faire/", titre: "J'ai mangé un produit rappelé", resume: "Que faire" },
    { url: "/rappels-alimentaires/remboursement-produit-rappele/", titre: "Se faire rembourser", resume: "Procédures" },
  ],
  author: AUTHOR,
};

// === Main ===
const guides = [guide1, guide2, guide3, guide4];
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
