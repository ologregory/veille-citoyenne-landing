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
  title: "Arnaques financières et liste noire AMF : guide et vérification",
  h1: "Arnaques financières : liste noire AMF et conduite à tenir",
  h1Highlight: "AMF",
  description: "Liste noire AMF, types d'arnaques financières les plus courantes (crypto, forex, faux livret, usurpation), comment vérifier un acteur avant de placer son argent.",
  eyebrow: "Dossier arnaques",
  breadcrumb: [
    { name: "Accueil", url: SITE + "/" },
    { name: "Arnaques & entreprises", url: SITE + "/arnaques-finances/" },
  ],
  lead: "L'Autorité des marchés financiers (AMF) et l'Autorité de contrôle prudentiel et de résolution (ACPR) publient en continu la liste des acteurs non autorisés qui proposent des placements, crédits ou services financiers en France. Vérifier un nom sur ces listes avant de verser un euro est le réflexe le plus efficace pour éviter l'arnaque financière.",
  heroImageUrl: SITE + "/og-image.png",
  heroImageAlt: "Veille Citoyenne — Liste noire AMF et arnaques financières",
  datePublished: NOW,
  dateModified: NOW,
  contentHtml: `
<h2>Les trois listes officielles à connaître</h2>
<p>Trois listes publiques, mises à jour chaque mois, permettent de vérifier qu'un acteur financier est autorisé à exercer en France :</p>
<ul>
  <li><strong>Liste noire AMF</strong> — acteurs non autorisés proposant des placements de type Forex, cryptoactifs, biens divers (vins, diamants, métaux rares) ou usurpant l'identité de sociétés financières autorisées. Publiée sur <a href="https://www.amf-france.org/" target="_blank" rel="noopener">amf-france.org</a>.</li>
  <li><strong>Liste noire ACPR</strong> — acteurs non autorisés proposant des crédits, de l'assurance ou des services bancaires. Publiée sur <a href="https://acpr.banque-france.fr/" target="_blank" rel="noopener">acpr.banque-france.fr</a>.</li>
  <li><strong>Registre REGAFI</strong> (ACPR) et <strong>GECO</strong> (AMF) — les listes positives, où doit figurer tout acteur légalement autorisé. Un acteur <em>absent</em> de ces registres ne peut pas légalement proposer ses services en France.</li>
</ul>
<div class="callout"><p><b>Principe simple</b> : si un nom est sur une liste noire, c'est une arnaque avérée. S'il n'est ni sur une liste noire, ni sur un registre officiel, c'est au minimum une alerte sérieuse. Ne versez pas d'argent sans réponse claire à cette question.</p></div>

<h2>Les 6 types d'arnaques financières les plus signalés</h2>

<h3>1. Faux livrets d'épargne</h3>
<p>Un site ou un démarcheur propose un livret ou un compte à terme avec un rendement anormalement élevé (3 %, 5 %, 8 % garantis, parfois plus). Des fonds sont versés sur un compte bancaire, parfois à l'étranger. L'argent est ensuite irrécupérable. Les faux livrets représentent des pertes cumulées de plusieurs centaines de millions d'euros par an en France.</p>

<h3>2. Faux conseiller bancaire</h3>
<p>Un escroc se fait passer pour un conseiller de votre banque (souvent par téléphone, après un SMS ou un email alarmant). Il vous demande de valider une opération ou de transférer vos économies vers un compte "sécurisé". Les sommes perdues peuvent dépasser 100 000 € par victime.</p>

<h3>3. Arnaques aux cryptoactifs</h3>
<p>Plateformes de trading crypto non autorisées, faux conseillers prometteurs de gains mirobolants, pig-butchering (relation amoureuse en ligne qui pousse à investir en crypto). L'AMF a ajouté en 2026 plusieurs dizaines de nouvelles plateformes crypto sur sa liste noire.</p>

<h3>4. Arnaques au trading Forex et CFD</h3>
<p>Plateformes de trading sur devises ou produits dérivés, non autorisées, qui bloquent le retrait des fonds. Très souvent démarchées par téléphone à partir de fichiers d'épargnants achetés.</p>

<h3>5. Usurpation d'identité d'acteurs financiers</h3>
<p>Un site reproduit à l'identique l'apparence d'une banque ou d'une société de gestion connue, avec le logo et le nom. Même l'URL peut ressembler (une lettre de différence). Les sommes versées partent vers des comptes contrôlés par les escrocs. L'AMF publie régulièrement des alertes nominatives sur ces cas.</p>

<h3>6. Arnaques aux biens divers</h3>
<p>Investissement dans des produits non financiers présentés comme très rentables : vins grands crus, diamants, métaux rares, panneaux solaires avec rendement garanti, cheptel bovin, EHPAD, parkings. Ces placements atypiques sont soumis à autorisation AMF depuis 2014.</p>

<h2>Comment vérifier un acteur avant de verser de l'argent</h2>
<ol>
  <li>Allez sur <strong><a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-noires-et-mises-en-garde" target="_blank" rel="noopener">le portail AMF des listes noires et mises en garde</a></strong>.</li>
  <li>Entrez le nom exact de la société ou du site qui vous démarche. Vérifiez aussi les variantes orthographiques.</li>
  <li>Consultez en parallèle <strong><a href="https://acpr.banque-france.fr/" target="_blank" rel="noopener">la liste noire ACPR</a></strong> pour les crédits et assurances.</li>
  <li>Si rien n'apparaît sur les listes noires, cherchez l'acteur sur <strong>REGAFI</strong> (ACPR) et <strong>GECO</strong> (AMF) : il doit <em>obligatoirement</em> y figurer pour être autorisé à commercialiser en France.</li>
  <li>Si l'acteur n'est ni sur une liste noire, ni sur un registre positif, considérez-le comme <strong>non autorisé</strong>. L'absence d'inscription est en soi une alerte rouge.</li>
</ol>

<h2>Que faire si vous avez déjà versé de l'argent</h2>
<p>Agissez vite. Dans l'ordre :</p>
<ul>
  <li><strong>Contactez votre banque immédiatement</strong> pour tenter de bloquer le virement (si moins de 24 h) ou de contester une opération par carte.</li>
  <li><strong>Déposez plainte</strong> en gendarmerie ou commissariat, ou en ligne via <a href="https://www.pre-plainte-en-ligne.gouv.fr" target="_blank" rel="noopener">pre-plainte-en-ligne.gouv.fr</a>.</li>
  <li><strong>Signalez à l'AMF</strong> via son service <a href="https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/epargne-info-service" target="_blank" rel="noopener">Épargne Info Service</a> au 01 53 45 62 00.</li>
  <li><strong>Signalez l'arnaque</strong> sur <a href="https://signal.conso.gouv.fr" target="_blank" rel="noopener">signal.conso.gouv.fr</a> et <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener">internet-signalement.gouv.fr</a> pour que le site soit référencé.</li>
  <li><strong>N'acceptez aucun appel ou mail</strong> d'un soi-disant "récupérateur de fonds" : c'est une seconde arnaque qui cible les victimes des premières.</li>
</ul>

<div class="warning"><p><b>Deuxième arnaque fréquente après la première</b> : les faux cabinets de recouvrement qui démarchent les victimes en promettant de récupérer les fonds moyennant une avance de frais. Ils figurent eux-mêmes régulièrement sur la liste noire AMF. Aucun professionnel sérieux ne demande d'avance pour une tentative de récupération.</p></div>

<h2>Comment être prévenu des nouvelles mises à jour de la liste noire</h2>
<p>L'AMF publie une actualisation mensuelle. L'application <strong>Veille Citoyenne</strong> ajoute cette source à son flux d'alertes financières et envoie une notification dès qu'une nouvelle société est inscrite. L'application permet aussi de vérifier instantanément un nom dans la liste noire, sans ouvrir plusieurs onglets.</p>
<p>Le domaine <strong>Arnaques financières</strong> de l'application combine la liste noire AMF, la liste noire ACPR, et les alertes consommateurs DGCCRF liées à des arnaques (faux sites marchands, SMS frauduleux, arnaques CPF).</p>
`,
  faq: [
    { q: "À quelle fréquence la liste noire AMF est-elle mise à jour ?", r: "L'AMF publie une actualisation mensuelle. Les ajouts peuvent cependant intervenir à tout moment en cas de signalement grave. La version en ligne sur amf-france.org est la plus récente." },
    { q: "Un acteur peut-il quitter la liste noire ?", r: "Oui, dans certains cas. Un site fermé définitivement peut être retiré de la liste. Un acteur régularisé peut aussi quitter la liste. Pour l'épargnant, cela ne change rien : un acteur qui a été sur la liste noire ne doit jamais inspirer confiance." },
    { q: "La liste noire AMF concerne-t-elle les cryptomonnaies ?", r: "Oui. Depuis 2020, l'AMF publie une section dédiée aux plateformes d'échange, de staking, de lending ou de trading de cryptoactifs non autorisées. Cette section s'enrichit à chaque mise à jour." },
    { q: "Je soupçonne une arnaque, à qui signaler ?", r: "Signalez à l'AMF (Épargne Info Service : 01 53 45 62 00), à l'ACPR, et sur signal.conso.gouv.fr. Pour un démarchage par SMS ou email, signalez aussi au 33700 (démarchage téléphonique abusif) et sur internet-signalement.gouv.fr." },
  ],
  related: [
    { url: "/rappels-alimentaires/produit-rappele-consomme-que-faire/", titre: "J'ai mangé un produit rappelé", resume: "Guide pratique" },
    { url: "/guides/scanner-code-barres/", titre: "Scanner un produit", resume: "Vérifier un rappel" },
    { url: "/guides/yuka-vs-veille-citoyenne/", titre: "Yuka vs Veille Citoyenne", resume: "Comparatif" },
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
    { url: "/guides/yuka-vs-veille-citoyenne/", titre: "Yuka vs Veille Citoyenne", resume: "Comparatif" },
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
  slugPage: "/alertes-medicaments/alerte-personnalisee/",
  title: "Alerte rupture médicament personnalisée : être prévenu pour votre traitement",
  h1: "Alerte rupture médicament personnalisée",
  h1Highlight: "personnalisée",
  description: "Comment configurer une alerte personnalisée pour votre traitement : surveillance ANSM, rupture d'approvisionnement, rappel de lot, prochaines disponibilités.",
  eyebrow: "Guide pratique",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Alertes médicaments", url: SITE + "/alertes-medicaments/" }, { name: "Alerte personnalisée", url: SITE + "/alertes-medicaments/alerte-personnalisee/" }],
  lead: "Les ruptures de médicaments sont devenues fréquentes en France : amoxicilline en hiver, paracétamol, antidiabétiques (Ozempic), traitements de fond. Pour les patients chroniques, dépendre d'un traitement et apprendre sa rupture via le pharmacien est un stress évitable. Voici comment être prévenu en amont.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Alerte rupture médicament personnalisée",
  datePublished: NOW, dateModified: NOW,
  contentHtml: `
<h2>Quelles ruptures sont tracées ?</h2>
<p>L'<strong>ANSM</strong> publie en continu deux listes qui concernent les médicaments :</p>
<ul>
  <li><strong>Rappels de lots</strong> : un lot précis est retiré pour défaut (contamination, erreur d'étiquetage, défaut de dosage). Rare mais ponctuel.</li>
  <li><strong>Tensions et ruptures d'approvisionnement</strong> : un médicament est en pénurie nationale ou régionale, avec conseils d'alternative publiés par les autorités sanitaires.</li>
</ul>
<p>Les deux sont des sources distinctes. Un médicament peut être en rupture sans que les lots déjà vendus soient rappelés.</p>

<h2>Configurer une alerte pour votre traitement</h2>
<ol>
  <li>Dans l'application <strong>Veille Citoyenne</strong>, allez dans <strong>Mon profil → Médicaments suivis</strong>.</li>
  <li>Entrez le nom commercial (ex. Doliprane, Ventoline, Lévothyrox, Ozempic, Jardiance) ou le principe actif (paracétamol, salbutamol, lévothyroxine, sémaglutide).</li>
  <li>Vous pouvez aussi ajouter vos ordonnances via le scan de la boîte (code-barres ou Data Matrix).</li>
  <li>Vous recevez une notification dès que :</li>
</ol>
<ul>
  <li>Un <strong>rappel de lot</strong> est publié pour votre médicament.</li>
  <li>Une <strong>rupture d'approvisionnement</strong> est annoncée au niveau national ou régional.</li>
  <li>La situation évolue (retour à la normale, alternative recommandée par l'ANSM).</li>
</ul>

<h2>Ce qu'il faut faire si votre traitement est en rupture</h2>
<ul>
  <li><strong>Ne stoppez pas votre traitement</strong> sans avis médical, même quelques jours. Certains médicaments (anticoagulants, antiépileptiques, insuline, antirejet) demandent une continuité stricte.</li>
  <li><strong>Contactez votre pharmacien</strong> dès que vous êtes au courant. Il peut souvent proposer une alternative générique, un dosage proche ou une spécialité équivalente disponible.</li>
  <li><strong>Contactez votre médecin</strong> si le pharmacien n'a pas d'équivalent. Une adaptation d'ordonnance peut être nécessaire.</li>
  <li><strong>Vérifiez le site de l'ANSM</strong> : pour les médicaments d'intérêt thérapeutique majeur (MITM), l'ANSM publie un point de situation avec les molécules de substitution recommandées.</li>
</ul>

<h2>Les ruptures récentes les plus notables</h2>
<ul>
  <li><strong>Amoxicilline</strong> (antibiotique pédiatrique) : tensions récurrentes en hiver depuis 2022, souvent liées à des problèmes d'approvisionnement mondiaux en matière première.</li>
  <li><strong>Paracétamol pédiatrique</strong> (Doliprane sirop) : tensions saisonnières en hiver.</li>
  <li><strong>Ozempic / Wegovy (sémaglutide)</strong> : rupture persistante depuis 2023, liée à une demande massive hors indication initiale (perte de poids).</li>
  <li><strong>Lévothyrox</strong> : disponibilité stabilisée depuis la nouvelle formule, mais tensions ponctuelles.</li>
  <li><strong>Insuline (certaines marques)</strong> : tensions logistiques épisodiques.</li>
</ul>

<h2>Cas particulier : les patients chroniques</h2>
<p>Pour les affections longue durée (ALD) et les traitements de fond (antidiabétiques, thyroïde, anticoagulants, immunosuppresseurs), vous pouvez demander à votre médecin une ordonnance renouvelable pour 3 mois au lieu de 1, ce qui donne un matelas de sécurité en cas de rupture ponctuelle. Vérifiez avec votre pharmacien si c'est possible pour votre traitement.</p>
`,
  faq: [
    { q: "L'application lit-elle mon ordonnance ?", r: "Non. L'application ne traite pas de données médicales personnelles, elle surveille uniquement la disponibilité des médicaments que vous avez saisis vous-même. Aucune information sur votre traitement n'est transmise à qui que ce soit." },
    { q: "Mon médicament est en rupture : puis-je le commander sur internet ?", r: "Pour les médicaments avec ordonnance, non. Seules les pharmacies en ligne autorisées (listées sur le site de l'Ordre des pharmaciens) peuvent délivrer. Toute autre source est à risque de contrefaçon." },
    { q: "Combien de temps dure une rupture en moyenne ?", r: "Variable : quelques jours pour un problème logistique local, plusieurs semaines voire mois pour une pénurie mondiale (amoxicilline, Ozempic). L'ANSM met à jour sa fiche en continu." },
  ],
  related: [
    { url: "/alertes-medicaments/", titre: "Pilier médicaments", resume: "Alertes ANSM" },
    { url: "/guides/activer-notifications-rappels/", titre: "Activer les notifications", resume: "Guide app" },
    { url: "/rappels-alimentaires/produit-rappele-consomme-que-faire/", titre: "J'ai mangé un produit rappelé", resume: "Guide pratique" },
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDES ARNAQUES (8 pages)
// ============================================================================

function makeArnaqueGuide({ slug, title, h1, h1Highlight, description, eyebrow = "Guide arnaques", crumbLabel, lead, contentHtml, faq, related }) {
  return {
    slugPage: slug, title, h1, h1Highlight, description, eyebrow,
    breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Arnaques & entreprises", url: SITE + "/arnaques-finances/" }, { name: crumbLabel, url: SITE + slug }],
    lead, heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — " + title,
    datePublished: NOW, dateModified: NOW,
    contentHtml, faq, related, author: AUTHOR,
  };
}

const guide12 = makeArnaqueGuide({
  slug: "/arnaques-finances/sentimentale/",
  title: "Arnaque sentimentale (arnaque amoureuse) : reconnaître et réagir",
  h1: "Arnaque sentimentale : comment la reconnaître",
  h1Highlight: "sentimentale",
  description: "Arnaque sentimentale (romance scam) : les signaux typiques (demande d'argent, profil idéal, drame en urgence), que faire si vous êtes victime, où signaler.",
  crumbLabel: "Arnaque sentimentale",
  lead: "L'arnaque sentimentale (romance scam ou pig-butchering dans sa variante crypto) est l'une des arnaques qui rapporte le plus en France : des centaines de milliers d'euros par victime dans les cas les plus graves. Voici comment la reconnaître.",
  contentHtml: `
<h2>Le mécanisme</h2>
<p>Un escroc crée un faux profil (souvent une personne séduisante, cadre expatrié, militaire en mission, ingénieur à l'étranger) sur un site de rencontre ou un réseau social. Après plusieurs semaines voire mois de messages tendres, apparaît une <strong>demande d'argent</strong> : un drame familial, un investissement à sécuriser, une urgence médicale, des frais de douane, une opération financière à débloquer.</p>
<p>Dans la variante <strong>pig-butchering</strong>, l'arnaqueur convainc la victime d'investir avec lui en cryptomonnaies via une plateforme (fausse) qui montre des gains fictifs. La victime verse de plus en plus, jusqu'à la rupture brutale du contact et la perte totale.</p>

<h2>Les 7 signaux à connaître</h2>
<ul>
  <li><strong>Profil trop parfait</strong> : physique, situation professionnelle, situation familiale (veuf, enfant malade, etc.).</li>
  <li><strong>Jamais de visioconférence réelle</strong>, ou alors des appels très courts avec des excuses techniques récurrentes.</li>
  <li><strong>Déclarations amoureuses très rapides</strong>, souvent dans les premières semaines.</li>
  <li><strong>Impossibilité de se rencontrer</strong> malgré des projets évoqués (visa bloqué, mission prolongée, accident, hôpital).</li>
  <li><strong>Demande d'argent</strong>, quelle que soit sa forme (virement, cryptomonnaie, cartes cadeau iTunes ou Steam, Western Union).</li>
  <li><strong>Pression émotionnelle</strong> : "si tu m'aimais vraiment, tu m'aiderais". Isolement progressif : "n'en parle pas à ta famille, ils ne comprendraient pas".</li>
  <li><strong>Plateforme d'investissement</strong> présentée comme une opportunité unique, avec des gains qui s'affichent en continu sur un tableau de bord.</li>
</ul>

<h2>Que faire si vous êtes victime</h2>
<ol>
  <li><strong>Arrêtez tout contact</strong>. Ne tentez pas de récupérer l'argent vous-même en continuant la relation.</li>
  <li><strong>Déposez plainte</strong> en gendarmerie ou commissariat. Apportez toutes les preuves (échanges, relevés bancaires, virements).</li>
  <li><strong>Contactez votre banque</strong> : si des virements sont récents (moins de 24 h), ils peuvent parfois être bloqués.</li>
  <li><strong>Signalez</strong> sur <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener">internet-signalement.gouv.fr</a> et <a href="https://signal.conso.gouv.fr" target="_blank" rel="noopener">signal.conso.gouv.fr</a>.</li>
  <li><strong>Méfiez-vous des "récupérateurs de fonds"</strong> qui vous démarcheraient ensuite en promettant de récupérer l'argent : c'est une deuxième arnaque.</li>
  <li><strong>Parlez-en</strong> : associations d'aide aux victimes, France Victimes au 116 006, votre médecin ou un psychologue. Le traumatisme est réel.</li>
</ol>

<h2>Prévention</h2>
<p>Ne versez jamais d'argent à une personne rencontrée exclusivement en ligne, quel que soit le motif. Un vrai partenaire ne demande pas de virement. Avant toute transaction, faites une recherche d'image inversée du profil (Google Images) pour vérifier que la photo n'est pas volée. Vérifiez le nom et l'identité dans les registres officiels (associations, entreprises).</p>
`,
  faq: [
    { q: "Comment vérifier qu'une photo de profil n'est pas volée ?", r: "Faites un clic droit sur la photo, enregistrez-la, puis chargez-la sur Google Images (icône appareil photo dans la barre de recherche). Si la photo apparaît sur plusieurs profils avec des noms différents, ou sur un site d'agence de mannequins, c'est très suspect." },
    { q: "Ma banque peut-elle me rembourser ?", r: "Pour un virement SEPA autorisé, la banque n'est généralement pas tenue de rembourser. Pour un paiement par carte dont vous contestez la validité, un rappel de débit (chargeback) est parfois possible sous 70 jours. Consultez votre banque sans tarder." },
    { q: "Est-ce que je risque des poursuites si j'ai transféré de l'argent pour un escroc à mon insu ?", r: "Dans certains cas (blanchiment, complicité involontaire), oui — par exemple si vous avez relayé des virements reçus. Déposez plainte vous-même rapidement : la victime qui dénonce bénéficie en général d'une approche compréhensive." },
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Pilier arnaques", resume: "Guide général" },
    { url: "/arnaques-finances/crypto/", titre: "Arnaque crypto", resume: "Variante pig-butchering" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'arnaque, que faire", resume: "Démarches" },
  ],
});

const guide13 = makeArnaqueGuide({
  slug: "/arnaques-finances/antai-fausse-amende/",
  title: "Arnaque ANTAI : fausse amende, SMS ou email à ignorer",
  h1: "Arnaque ANTAI : fausse amende, comment la reconnaître",
  h1Highlight: "fausse amende",
  description: "Arnaque ANTAI : un SMS ou email vous annonce une amende impayée à régler en urgence. Voici comment distinguer le vrai courrier de l'arnaque et que faire.",
  crumbLabel: "Arnaque ANTAI",
  lead: "L'Agence Nationale de Traitement Automatisé des Infractions (ANTAI) est l'organisme qui gère la plupart des amendes de la route en France. Son nom est massivement usurpé par des escrocs qui envoient de faux SMS ou emails annonçant une amende impayée.",
  contentHtml: `
<h2>Le mécanisme de l'arnaque</h2>
<p>Vous recevez un SMS ou un email qui ressemble à ceci : <em>"ANTAI : vous avez une amende impayée de 35€. Majoration dans 48h. Réglez ici : antai-amende[.]fr/paiement"</em>. Le site ressemble au site officiel de l'ANTAI, avec un logo, une Marianne, les couleurs du gouvernement. Vous entrez vos coordonnées bancaires pour payer. L'argent part vers un compte frauduleux et vos coordonnées bancaires peuvent être réutilisées pour d'autres fraudes.</p>

<h2>Comment reconnaître une vraie amende</h2>
<ul>
  <li><strong>Un courrier papier</strong> est la règle pour les amendes forfaitaires. L'ANTAI envoie des avis de contravention par la Poste, à l'adresse indiquée sur la carte grise.</li>
  <li><strong>L'URL officielle</strong> est <strong>antai.gouv.fr</strong> ou <strong>stationnement.gouv.fr</strong>. Jamais antai-amende.fr, amende-antai.com, impayee-gov.fr, etc.</li>
  <li><strong>Les SMS officiels de l'ANTAI sont rares</strong> et ne demandent jamais de paiement dans l'immédiat.</li>
  <li><strong>Un vrai avis contient le numéro de contravention, la date, le lieu, le véhicule</strong>. Un SMS générique "amende impayée" sans détails est forcément faux.</li>
  <li><strong>Un vrai mail de relance</strong> provient de @dgfip.finances.gouv.fr ou @antai.gouv.fr, pas d'une adresse gmail ou d'un nom de domaine proche.</li>
</ul>

<h2>Ce qu'il faut faire</h2>
<ol>
  <li><strong>Ne cliquez sur aucun lien</strong> dans le SMS ou l'email.</li>
  <li><strong>Supprimez le message</strong>.</li>
  <li><strong>Signalez</strong> le SMS au 33700 (gratuit) en le transférant.</li>
  <li><strong>Signalez</strong> le site sur <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener">internet-signalement.gouv.fr</a>.</li>
  <li><strong>Si vous avez un doute</strong> sur une vraie amende : allez vous-même sur <a href="https://www.antai.gouv.fr" target="_blank" rel="noopener">antai.gouv.fr</a>, section "Consulter mon dossier", et connectez-vous avec FranceConnect.</li>
</ol>

<h2>Si vous avez déjà payé</h2>
<ol>
  <li><strong>Contactez votre banque immédiatement</strong> pour faire opposition sur votre carte bancaire. Changez vos codes.</li>
  <li><strong>Déposez plainte</strong> (en ligne ou en commissariat).</li>
  <li><strong>Surveillez vos comptes</strong> pendant les semaines qui suivent : d'autres prélèvements frauduleux peuvent arriver.</li>
  <li><strong>Demandez un rappel de débit</strong> à votre banque si le paiement s'est fait par carte (chargeback). Sous conditions, la banque peut rembourser.</li>
</ol>
`,
  faq: [
    { q: "Comment l'ANTAI a-t-elle obtenu mon numéro de téléphone ?", r: "Elle ne l'a pas. Les escrocs envoient leurs SMS en masse sur des numéros aléatoires ou issus de fuites de données. Recevoir ce SMS ne signifie pas que vous avez une vraie amende." },
    { q: "Je viens de payer, puis-je récupérer l'argent ?", r: "C'est possible mais rarement rapide. Prévenez votre banque dans les premières heures. Pour un paiement carte, le chargeback peut aboutir dans un délai de 70 jours. Déposez plainte même si la somme est petite — elle contribue à l'enquête." },
    { q: "Pourquoi tant de gens tombent-ils dans le piège ?", r: "L'arnaque joue sur deux ressorts : la peur d'une majoration légale, et la familiarité avec le logo officiel. Le SMS arrive souvent au moment où la personne est pressée. Le site reproduit l'habillage institutionnel pour endormir la vigilance." },
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Pilier arnaques", resume: "Guide général" },
    { url: "/arnaques-finances/sms-frauduleux/", titre: "Arnaque SMS colis", resume: "Autre variante" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'arnaque, que faire", resume: "Démarches" },
  ],
});

const guide14 = makeArnaqueGuide({
  slug: "/arnaques-finances/cpf/",
  title: "Arnaque CPF : démarchage téléphonique et faux organismes de formation",
  h1: "Arnaque au CPF (Compte Personnel de Formation)",
  h1Highlight: "CPF",
  description: "Arnaque CPF : comment la reconnaître (démarchage téléphonique, formations fictives, vol de droits CPF), nouvelles règles depuis 2023, que faire.",
  crumbLabel: "Arnaque CPF",
  lead: "Depuis 2019, l'arnaque au Compte Personnel de Formation (CPF) a coûté des centaines de millions d'euros à l'État français. Des organismes frauduleux soutirent les droits CPF des salariés via un démarchage téléphonique abusif ou de fausses inscriptions. Voici où en sont les règles depuis la loi 2022-1587.",
  contentHtml: `
<h2>Les deux formes d'arnaque CPF</h2>

<h3>1. Le démarchage trompeur</h3>
<p>Un appel ou un SMS vous informe que vos droits CPF vont expirer, ou vous propose une formation "100% financée par le CPF" (anglais, bureautique, permis). L'organisme mobilise vos droits CPF sans que vous suiviez réellement la formation. L'État paie, l'organisme encaisse, vous perdez vos droits.</p>

<h3>2. Le vol d'identité CPF</h3>
<p>Après avoir obtenu vos identifiants (numéro de sécurité sociale, coordonnées) par phishing ou démarchage, l'escroc crée un dossier à votre nom, inscrit à une formation fictive et récupère la somme. Vous pouvez ne pas vous en rendre compte avant plusieurs mois.</p>

<h2>Les règles depuis 2023</h2>
<p>La <strong>loi du 19 décembre 2022</strong> a apporté trois changements majeurs :</p>
<ul>
  <li><strong>Interdiction totale du démarchage CPF</strong> par téléphone, SMS, email, réseaux sociaux. Si on vous appelle pour une formation CPF, c'est illégal, donc suspect.</li>
  <li><strong>Reste à charge de 100 €</strong> depuis mai 2024 pour la plupart des formations financées par le CPF (hors publics spécifiques). L'organisme qui prétend un financement "à 100% CPF" sans reste à charge est hors cadre.</li>
  <li><strong>Authentification obligatoire via FranceConnect+</strong> pour accéder à son compte MonCompteFormation. Plus difficile de voler une identité.</li>
</ul>

<h2>Comment reconnaître une arnaque</h2>
<ul>
  <li><strong>Un appel ou SMS vous propose une formation CPF</strong> : illégal depuis 2023, donc arnaque certaine.</li>
  <li><strong>On vous propose une formation "financée 100% CPF sans reste à charge"</strong> : hors cadre légal pour la plupart des cas depuis 2024.</li>
  <li><strong>Un intermédiaire vous demande vos identifiants CPF</strong> ou votre numéro de sécurité sociale.</li>
  <li><strong>On vous propose un cadeau</strong> (iPhone, bon d'achat, voyage) en échange d'une inscription CPF.</li>
  <li><strong>Un organisme inconnu vous propose un permis de conduire "à 1€ via le CPF"</strong>.</li>
</ul>

<h2>Que faire</h2>
<ul>
  <li><strong>Ne donnez jamais d'information par téléphone</strong>. Raccrochez.</li>
  <li><strong>Vérifiez vous-même vos droits</strong> sur <a href="https://www.moncompteformation.gouv.fr" target="_blank" rel="noopener">moncompteformation.gouv.fr</a>, avec FranceConnect+. C'est le seul site officiel.</li>
  <li><strong>Vérifiez l'organisme de formation</strong> dans le registre public <strong>Qualiopi</strong>.</li>
  <li><strong>Signalez le démarchage</strong> au <strong>33700</strong> (envoi du SMS gratuit) ou sur la plateforme <strong>SignalConso</strong>.</li>
  <li><strong>Si vos droits ont été utilisés à votre insu</strong>, contactez immédiatement la Caisse des Dépôts et déposez plainte.</li>
</ul>
`,
  faq: [
    { q: "On m'a inscrit à une formation CPF sans mon accord, que faire ?", r: "Signalez immédiatement à la Caisse des Dépôts via moncompteformation.gouv.fr. Déposez plainte. Vos droits peuvent être restaurés après enquête." },
    { q: "Les formations en langues ou bureautique sont-elles toutes des arnaques ?", r: "Non. Elles sont massivement proposées par des organismes légitimes. L'arnaque n'est pas la formation elle-même mais le démarchage illégal ou la fausse inscription. Un organisme Qualiopi qui vous propose spontanément une formation sans que vous l'ayez contacté est toujours à vérifier." },
    { q: "Je dois payer 100 € de reste à charge, est-ce normal ?", r: "Oui, depuis mai 2024 le reste à charge est de 100 € pour la plupart des formations CPF, sauf exonérations (demandeur d'emploi, bilan de compétences, VAE). Un organisme qui vous dit l'inverse est hors cadre." },
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Pilier arnaques", resume: "Guide général" },
    { url: "/arnaques-finances/sentimentale/", titre: "Arnaque sentimentale", resume: "Autre variante" },
    { url: "/arnaques-finances/sms-frauduleux/", titre: "Arnaque SMS", resume: "Autre variante" },
  ],
});

const guide15 = makeArnaqueGuide({
  slug: "/arnaques-finances/sms-frauduleux/",
  title: "Arnaque SMS : colis, Ameli, amende, carte vitale — les pièges courants",
  h1: "Arnaque SMS : colis, Ameli, amende, carte vitale",
  h1Highlight: "SMS",
  description: "Les arnaques par SMS les plus fréquentes en France : faux colis, faux Ameli, fausse amende ANTAI, fausse carte vitale. Comment les reconnaître et signaler.",
  crumbLabel: "Arnaque SMS",
  lead: "L'arnaque par SMS (smishing) est devenue l'arnaque numérique la plus fréquente en France. Un faux message sur un colis, votre Ameli, votre carte vitale ou une amende, suivi d'un lien piégé. Voici les variantes à connaître et les réflexes à avoir.",
  contentHtml: `
<h2>Les principales variantes</h2>

<h3>1. Faux colis</h3>
<p><em>"Votre colis n'a pas pu être livré, cliquez pour reprogrammer : la-poste-livraison-colis[.]com"</em>. Le site demande vos informations personnelles et un paiement de "frais de dédouanement" ou "frais de re-livraison" de quelques euros. Vos coordonnées bancaires sont capturées.</p>

<h3>2. Faux Ameli / CPAM</h3>
<p><em>"Nouvelle attestation Vitale disponible. Mettez à jour vos informations avant [date] pour conserver vos droits : ameli-verification[.]fr"</em>. Le site récupère numéro de sécu, RIB, carte bancaire.</p>

<h3>3. Fausse amende ANTAI</h3>
<p>Voir le guide dédié <a href="/arnaques-finances/antai-fausse-amende/">Arnaque ANTAI</a>.</p>

<h3>4. Fausse carte vitale</h3>
<p><em>"Votre nouvelle carte Vitale est prête, renseignez votre adresse pour la recevoir : carte-vitale-gouv[.]fr"</em>. Même mécanisme : récupération d'informations personnelles + frais de "traitement" prélevés.</p>

<h3>5. Faux impôts</h3>
<p><em>"Remboursement en attente de 384€. Confirmez vos coordonnées : impots-remboursement[.]fr"</em>. L'ADMINISTRATION fiscale ne demande jamais une confirmation par SMS.</p>

<h3>6. Faux appels bancaires (vishing + smishing)</h3>
<p>Un SMS vous prévient d'une opération suspecte, puis vous êtes rappelé par un "conseiller" qui vous demande de valider des opérations réelles dépouillant votre compte.</p>

<h2>Comment reconnaître</h2>
<ul>
  <li><strong>URL douteuse</strong> : l'URL officielle est courte (laposte.fr, ameli.fr, antai.gouv.fr, impots.gouv.fr). Toute URL avec un tiret, un suffixe inhabituel ou un domaine .com/.info/.fr suspect est un indicateur fort.</li>
  <li><strong>Urgence imposée</strong> : "sous 24h", "dernière chance", "sinon vos droits sont perdus".</li>
  <li><strong>Demande de paiement d'une petite somme</strong> (2€, 3€, 5€) : un prétexte pour capturer la carte bancaire.</li>
  <li><strong>Fautes de français</strong>, formulations bizarres.</li>
  <li><strong>Expéditeur inconnu ou numéro court étranger</strong>.</li>
</ul>

<h2>Que faire</h2>
<ol>
  <li><strong>Ne cliquez pas</strong>. Supprimez.</li>
  <li><strong>Transférez le SMS au 33700</strong> (gratuit). Si on vous demande le numéro de l'expéditeur, envoyez-le aussi.</li>
  <li><strong>Signalez</strong> sur <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener">internet-signalement.gouv.fr</a>.</li>
  <li><strong>Si vous avez un doute</strong> sur un vrai message, allez vous-même sur le site officiel (jamais via le lien du SMS).</li>
</ol>

<h2>Si vous avez déjà cliqué et saisi des informations</h2>
<ol>
  <li><strong>Faites opposition</strong> sur votre carte bancaire immédiatement.</li>
  <li><strong>Changez vos mots de passe</strong> si vous les avez saisis sur le faux site.</li>
  <li><strong>Déposez plainte</strong>.</li>
  <li><strong>Surveillez vos comptes</strong> pendant plusieurs semaines.</li>
</ol>
`,
  faq: [
    { q: "Pourquoi tant de SMS frauduleux ces dernières années ?", r: "Le smishing est bon marché à envoyer (quelques centimes par SMS) et rapporte vite : il suffit que 1 personne sur 10 000 cliquer et paie pour que l'opération soit rentable. Les escrocs opèrent souvent depuis l'étranger avec des numéros virtuels." },
    { q: "Mon numéro a-t-il fuité quelque part ?", r: "Probablement, mais souvent sans lien avec votre comportement. Les bases de numéros sont vendues sur le dark web après des fuites de données massives (grandes entreprises, assureurs, opérateurs). Changer de numéro ne règle pas le problème à long terme." },
    { q: "Le 33700 est-il efficace ?", r: "Oui, à condition que beaucoup de personnes signalent le même numéro. Les opérateurs identifient les numéros utilisés pour du smishing et les bloquent. Signaler reste utile même si vous n'avez pas cliqué." },
  ],
  related: [
    { url: "/arnaques-finances/antai-fausse-amende/", titre: "Arnaque ANTAI", resume: "Variante spécifique" },
    { url: "/arnaques-finances/", titre: "Pilier arnaques", resume: "Guide général" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'arnaque", resume: "Démarches" },
  ],
});

const guide16 = makeArnaqueGuide({
  slug: "/arnaques-finances/faux-conseiller-bancaire/",
  title: "Arnaque au faux conseiller bancaire : spoofing et manipulation",
  h1: "Arnaque au faux conseiller bancaire",
  h1Highlight: "faux conseiller",
  description: "Arnaque au faux conseiller bancaire : spoofing du numéro, prétexte d'opération suspecte, manipulation pour transférer vos fonds sur un \"compte sécurisé\". Que faire.",
  crumbLabel: "Faux conseiller bancaire",
  lead: "L'arnaque au faux conseiller bancaire est l'une des plus dommageables en France : pertes moyennes autour de 15 000 € par victime, jusqu'à plusieurs centaines de milliers d'euros dans les cas graves. L'escroc se fait passer pour votre banque et manipule avec un sang-froid remarquable.",
  contentHtml: `
<h2>Le mécanisme</h2>
<ol>
  <li><strong>Préparation</strong> : l'escroc dispose de vos données (nom, banque, parfois numéros de compte) obtenues par une fuite ou un précédent phishing.</li>
  <li><strong>Mise en scène</strong> : vous recevez un SMS ou un email alarmant ("opération suspecte sur votre compte"). Peu après, votre téléphone sonne. Le numéro affiché est celui de votre banque (spoofing : la technique falsifie l'identifiant d'appelant).</li>
  <li><strong>Persuasion</strong> : le "conseiller" vous explique calmement qu'une opération frauduleuse est en cours et qu'il faut la bloquer avec vous. Il connaît votre nom, votre banque, des détails vraisemblables.</li>
  <li><strong>Action</strong> : il vous demande de valider des opérations sur votre application bancaire — soi-disant pour "annuler" les mouvements suspects. En réalité, vous validez des virements vers des comptes qu'il contrôle, ou l'ajout de bénéficiaires frauduleux.</li>
  <li><strong>Pression temporelle</strong> : "ne raccrochez pas, c'est urgent", "ne contactez personne, l'enquête est en cours".</li>
</ol>

<h2>Ce qui doit vous alerter immédiatement</h2>
<ul>
  <li><strong>Le conseiller vous demande de valider une opération</strong> via votre application sécurisée ou de communiquer un code reçu par SMS.</li>
  <li><strong>On vous demande vos codes d'accès</strong> (jamais un vrai conseiller ne le fait).</li>
  <li><strong>On vous demande de virer de l'argent vers un "compte sécurisé"</strong> ou un "compte tampon". Ce compte n'existe pas dans les banques : les vraies banques ne font pas transiter de l'argent pour "le mettre à l'abri".</li>
  <li><strong>Pression extrême</strong> à ne raccrocher sous aucun prétexte, à ne pas contacter la famille, un avocat, la police.</li>
  <li><strong>Discours anormalement calme</strong> et professionnel, mais insistant.</li>
</ul>

<h2>La bonne réaction</h2>
<ol>
  <li><strong>Raccrochez</strong>. Dites simplement "je vais vous rappeler" et coupez.</li>
  <li><strong>Appelez vous-même votre banque</strong> via le numéro imprimé au dos de votre carte bancaire. Ne rappelez pas le numéro qui vient de vous appeler.</li>
  <li><strong>Vérifiez</strong> avec le vrai conseiller. Dans 99% des cas, aucun incident n'est en cours.</li>
</ol>

<h2>Si vous avez déjà validé une opération</h2>
<ol>
  <li><strong>Contactez immédiatement votre banque</strong> par téléphone et par email, avec preuve. Demandez l'annulation urgente des virements.</li>
  <li><strong>Déposez plainte</strong> le jour même. Un délai rapide aide pour une éventuelle procédure de retour des fonds.</li>
  <li><strong>Le droit au remboursement bancaire</strong> : si vous avez été victime d'une fraude dont la cause est un détournement de vos codes (spoofing), votre banque doit en principe vous rembourser. Depuis 2024, les banques ont une obligation renforcée sur ce point. Si votre banque refuse, saisissez le <strong>Médiateur de l'ACPR</strong>.</li>
  <li><strong>Changez tous vos mots de passe bancaires</strong>, demandez une nouvelle carte, activez l'authentification forte sur tous vos comptes.</li>
</ol>
`,
  faq: [
    { q: "Comment le voleur connaît-il mon nom et ma banque ?", r: "Souvent par une fuite de données antérieure (banque, assureur, grande enseigne). Cela ne signifie pas que votre banque est complice : c'est une donnée volée ailleurs et achetée sur des marchés illégaux." },
    { q: "Ma banque doit-elle me rembourser ?", r: "Oui dans la plupart des cas de spoofing suivi de fraude non autorisée, en vertu de l'article L.133-18 du Code monétaire et financier et de la directive DSP2. Si votre banque refuse ou tarde, saisissez le Médiateur de l'ACPR, gratuit et compétent." },
    { q: "Que faire si la banque prétend que \"j'ai validé l'opération\" ?", r: "C'est précisément le mécanisme de l'arnaque : la validation a été faite mais obtenue par tromperie. Ce n'est pas de la négligence si vous avez été manipulé par un spoofing crédible. Insistez, saisissez le médiateur, consultez une association de consommateurs." },
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Pilier arnaques", resume: "Guide général" },
    { url: "/arnaques-finances/sms-frauduleux/", titre: "Arnaque SMS", resume: "Phase initiale" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'arnaque", resume: "Démarches" },
  ],
});

const guide17 = makeArnaqueGuide({
  slug: "/arnaques-finances/victime-que-faire/",
  title: "J'ai été victime d'une arnaque financière : les démarches urgentes",
  h1: "Victime d'une arnaque : les démarches",
  h1Highlight: "démarches",
  description: "Victime d'une arnaque financière : les 8 démarches à faire dans les 72 premières heures pour maximiser les chances de récupérer les fonds et sanctionner l'escroc.",
  crumbLabel: "Victime : que faire",
  lead: "Vous venez de réaliser que vous avez été victime d'une arnaque financière. La rapidité des premières démarches conditionne fortement vos chances de récupérer tout ou partie de l'argent. Voici la marche à suivre.",
  contentHtml: `
<h2>Les 72 premières heures sont cruciales</h2>
<p>Les procédures bancaires de recouvrement sont rapides mais fenêtrées. Un virement SEPA peut parfois être bloqué s'il n'est pas encore exécuté. Un paiement carte peut faire l'objet d'un rappel de débit (chargeback) dans un délai court.</p>

<h2>Étape 1 : opposition et sécurisation</h2>
<ul>
  <li><strong>Carte bancaire</strong> : opposition immédiate via votre application bancaire, ou le numéro d'opposition imprimé au dos de la carte (24/7).</li>
  <li><strong>Virement SEPA</strong> : contactez votre banque, demandez le gel si le virement n'est pas encore exécuté.</li>
  <li><strong>Codes d'accès</strong> : changez tous vos mots de passe (banque, impôts, Ameli, messagerie). Activez l'authentification forte partout.</li>
</ul>

<h2>Étape 2 : déposer plainte</h2>
<ul>
  <li>Allez au commissariat ou en gendarmerie avec toutes les preuves (échanges, captures d'écran, relevés, preuves de virement).</li>
  <li>Ou utilisez <a href="https://www.pre-plainte-en-ligne.gouv.fr" target="_blank" rel="noopener">pre-plainte-en-ligne.gouv.fr</a> pour préparer le dossier à l'avance.</li>
  <li>Un récépissé de plainte vous est remis : conservez-le, vous en aurez besoin pour la banque et votre assurance.</li>
</ul>

<h2>Étape 3 : signaler à l'autorité compétente</h2>
<ul>
  <li><strong>Arnaque à l'investissement</strong> (faux livret, crypto, Forex, placement atypique) : signalez à l'<strong>AMF</strong> (Épargne Info Service : 01 53 45 62 00).</li>
  <li><strong>Arnaque bancaire / crédit</strong> : signalez à l'<strong>ACPR</strong>.</li>
  <li><strong>Arnaque à la consommation</strong> (faux site, SMS, démarchage) : <a href="https://signal.conso.gouv.fr" target="_blank" rel="noopener">signal.conso.gouv.fr</a>.</li>
  <li><strong>Contenu internet illicite</strong> : <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener">internet-signalement.gouv.fr</a>.</li>
  <li><strong>Démarchage téléphonique</strong> : <strong>33700</strong> ou Bloctel.</li>
</ul>

<h2>Étape 4 : écrire à votre banque en recommandé</h2>
<p>Au-delà du contact téléphonique, envoyez un courrier recommandé avec accusé de réception. Rappelez les faits, joignez le récépissé de plainte, demandez explicitement le remboursement.</p>
<p>Depuis la DSP2 et le Code monétaire et financier, la banque doit vous rembourser les opérations non autorisées sauf négligence grave de votre part. Un spoofing crédible n'est pas une négligence grave.</p>

<h2>Étape 5 : saisir le médiateur si la banque refuse</h2>
<ul>
  <li><strong>Médiateur bancaire</strong> interne à votre banque (coordonnées sur votre convention de compte).</li>
  <li><strong>Médiateur de l'ACPR</strong> si celui de la banque ne répond pas ou refuse.</li>
  <li><strong>Médiateur national de la consommation</strong>.</li>
</ul>
<p>La médiation est gratuite. L'avis du médiateur n'est pas contraignant mais influence fortement la décision.</p>

<h2>Étape 6 : protéger votre identité</h2>
<p>Si l'escroc a obtenu votre numéro de sécurité sociale, votre pièce d'identité ou des documents personnels :</p>
<ul>
  <li>Signalez un vol d'identité à la gendarmerie.</li>
  <li>Alertez votre Caisse d'Assurance Maladie, votre employeur, votre banque.</li>
  <li>Surveillez les ouvertures de compte à votre nom (demandez un extrait du FICOBA auprès du fisc).</li>
</ul>

<h2>Étape 7 : attention aux "récupérateurs de fonds"</h2>
<p>Dans les semaines qui suivent, vous pourriez être démarché par un "cabinet de récupération de fonds" ou un "avocat" qui promet de récupérer l'argent moyennant une avance. <strong>C'est une deuxième arnaque qui cible les victimes</strong>. Aucun professionnel sérieux ne demande d'avance. Si vous voulez vous faire assister, prenez conseil auprès d'une association reconnue (France Victimes au 116 006, UFC-Que Choisir, Fédération Française des Usagers de la Banque).</p>

<h2>Étape 8 : soutien psychologique</h2>
<p>Le choc financier et moral est réel. France Victimes (116 006) offre un soutien gratuit. Parlez-en à votre entourage, votre médecin, un psychologue. La honte est une réaction normale mais ne doit pas vous isoler.</p>
`,
  faq: [
    { q: "Dans quel délai dois-je agir ?", r: "Le plus vite possible. L'opposition bancaire doit être faite dans les heures qui suivent. La plainte doit être déposée dans les 48-72 heures idéalement. Pour les paiements par carte, la contestation peut être faite jusqu'à 70 jours après le débit." },
    { q: "Ma banque refuse de me rembourser, est-ce normal ?", r: "Non. En cas d'opération non autorisée (spoofing, fraude), la banque doit rembourser sauf négligence grave prouvée. Si elle refuse, saisissez systématiquement le médiateur. 60 % des médiations aboutissent favorablement à la victime." },
    { q: "Vais-je récupérer l'argent ?", r: "Dans les cas de fraude bancaire (faux conseiller, spoofing), les chances sont réelles. Dans les cas d'arnaque à l'investissement (crypto, forex) où vous avez volontairement transféré l'argent, le recouvrement est très rare mais pas impossible via la justice internationale, sur le long terme." },
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Pilier arnaques", resume: "Guide général" },
    { url: "/arnaques-finances/faux-conseiller-bancaire/", titre: "Faux conseiller bancaire", resume: "Cas spécifique" },
    { url: "/arnaques-finances/sentimentale/", titre: "Arnaque sentimentale", resume: "Cas spécifique" },
  ],
});

const guide18 = makeArnaqueGuide({
  slug: "/arnaques-finances/crypto/",
  title: "Arnaque crypto : plateforme bidon, pig-butchering, faux trading",
  h1: "Arnaque crypto : les pièges courants",
  h1Highlight: "crypto",
  description: "Arnaques aux cryptomonnaies : faux brokers, pig-butchering, faux rug pull, faux experts. Comment reconnaître et vérifier via la liste noire AMF.",
  crumbLabel: "Arnaque crypto",
  lead: "L'arnaque aux cryptomonnaies représente aujourd'hui les plus grosses pertes financières individuelles signalées à l'AMF en France : parfois des centaines de milliers d'euros par victime. Voici les mécanismes les plus répandus et comment les éviter.",
  contentHtml: `
<h2>Les quatre arnaques crypto les plus fréquentes</h2>

<h3>1. Faux broker ou fausse plateforme de trading</h3>
<p>Un site d'apparence professionnelle promet des rendements rapides et élevés en Bitcoin, Ethereum ou altcoin. Les gains sont fictifs (un faux tableau de bord montre votre portefeuille qui grossit). Au retrait, des "frais de déblocage" vous sont demandés. Ils ne débloquent rien. Finalement le contact disparaît.</p>

<h3>2. Pig-butchering (variante crypto de l'arnaque sentimentale)</h3>
<p>Une relation en ligne (Tinder, Bumble, WhatsApp) débouche progressivement sur un "conseil d'investissement" en crypto via une plateforme recommandée par la personne. L'arnaqueur vous accompagne, les premiers "gains" sont retirables pour vous rassurer, puis des versements de plus en plus importants sont encouragés. À la fin, la plateforme est inaccessible et la "relation" disparaît.</p>

<h3>3. Faux expert crypto sur les réseaux sociaux</h3>
<p>Un influenceur ou un faux "trader" sur TikTok, Instagram, YouTube promeut un token obscur ou invite à rejoindre un groupe Telegram payant. Dans la plupart des cas, il s'agit soit d'un pump-and-dump (le token est manipulé, l'influenceur vend quand les abonnés achètent), soit d'un faux broker promu contre commission.</p>

<h3>4. Rug pull et faux memecoin</h3>
<p>Un token viral est créé, les créateurs communiquent intensément pour attirer les acheteurs, puis retirent brutalement toute la liquidité du pool et disparaissent. Le token devient invendable et vaut zéro.</p>

<h2>Comment vérifier avant d'investir</h2>
<ul>
  <li><strong>Vérifiez la plateforme sur la liste noire AMF</strong> : <a href="https://www.amf-france.org/" target="_blank" rel="noopener">amf-france.org</a>, section Listes noires. La section dédiée aux cryptoactifs s'enrichit chaque mois.</li>
  <li><strong>Vérifiez que l'acteur est enregistré PSAN</strong> (Prestataire de Services sur Actifs Numériques) en France, via la liste positive de l'AMF.</li>
  <li><strong>Méfiez-vous de tout rendement garanti</strong> en crypto : la volatilité rend impossible une promesse de rendement.</li>
  <li><strong>Méfiez-vous des "coachs" qui vous guident vers une plateforme spécifique</strong> : le coach gagne à vous faire verser.</li>
</ul>

<h2>Que faire si vous êtes victime</h2>
<p>Voir le guide détaillé <a href="/arnaques-finances/victime-que-faire/">Victime d'arnaque : les démarches</a>. Spécifiquement pour la crypto :</p>
<ul>
  <li><strong>Le traçage est possible</strong> pour les transactions sur blockchain publique (Bitcoin, Ethereum), mais long et coûteux. Les enquêteurs spécialisés existent (gendarmerie C3N).</li>
  <li><strong>Déposez plainte avec le maximum de preuves</strong> : historique des transactions, adresses de wallet concernées, échanges avec l'escroc.</li>
  <li><strong>Signalez à l'AMF</strong> et sur <a href="https://signal.conso.gouv.fr" target="_blank" rel="noopener">signal.conso.gouv.fr</a>.</li>
  <li><strong>Attention aux faux récupérateurs</strong> qui prétendent retracer vos bitcoins contre avance : deuxième arnaque.</li>
</ul>
`,
  faq: [
    { q: "Le bitcoin est-il une arnaque ?", r: "Non. Le bitcoin est un actif numérique volatile mais parfaitement légal. L'arnaque n'est pas la cryptomonnaie, mais la manière dont certains acteurs manipulent les épargnants pour qu'ils achètent via eux ou via de fausses plateformes." },
    { q: "Comment récupérer des cryptomonnaies perdues ?", r: "Techniquement, c'est très difficile. Si les fonds ont transité par une plateforme d'échange régulée, celle-ci peut parfois geler et restituer après décision de justice. Sinon, le dépôt de plainte reste utile mais le recouvrement est rare." },
    { q: "Quelles plateformes crypto sont sûres en France ?", r: "Les Prestataires de Services sur Actifs Numériques (PSAN) enregistrés auprès de l'AMF. La liste positive est publique sur amf-france.org. Un acteur enregistré PSAN n'est pas une garantie de sécurité ou de gain, mais c'est le minimum réglementaire." },
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Pilier arnaques", resume: "Guide général" },
    { url: "/arnaques-finances/sentimentale/", titre: "Arnaque sentimentale", resume: "Variante pig-butchering" },
    { url: "/arnaques-finances/victime-que-faire/", titre: "Victime d'arnaque", resume: "Démarches" },
  ],
});

const guide19 = makeArnaqueGuide({
  slug: "/arnaques-finances/verifier-societe-autorisee/",
  title: "Vérifier qu'une société financière est autorisée avant de placer",
  h1: "Vérifier qu'une société financière est autorisée",
  h1Highlight: "autorisée",
  description: "Comment vérifier qu'une société qui vous propose un placement, un crédit ou de l'assurance est autorisée à exercer en France : REGAFI, GECO, ORIAS.",
  crumbLabel: "Vérifier une société autorisée",
  lead: "Avant de confier le moindre euro à une société financière démarchée (placement, crédit, assurance, courtier), vérifiez qu'elle est autorisée à exercer en France. Trois registres publics permettent de le faire gratuitement en moins d'une minute.",
  contentHtml: `
<h2>Les trois registres à utiliser</h2>

<h3>REGAFI (ACPR) — banques, sociétés de crédit, assurances</h3>
<p><strong>Qui</strong> : banques, sociétés de crédit, établissements de paiement, assureurs.<br>
<strong>Accès</strong> : <a href="https://acpr.banque-france.fr/" target="_blank" rel="noopener">acpr.banque-france.fr</a>, section "REGAFI".<br>
<strong>Comment vérifier</strong> : entrez le nom de la société. Si elle y apparaît, elle est autorisée. Vérifiez aussi l'adresse et le dirigeant indiqués, qui doivent correspondre à ce que vous a dit le démarcheur.</p>

<h3>GECO (AMF) — gestion d'actifs, fonds, conseils en investissement</h3>
<p><strong>Qui</strong> : sociétés de gestion, fonds d'investissement, conseillers en investissements financiers (CIF), PSAN (prestataires crypto).<br>
<strong>Accès</strong> : <a href="https://www.amf-france.org/" target="_blank" rel="noopener">amf-france.org</a>, section "Protéger son épargne".<br>
<strong>Comment vérifier</strong> : saisissez le nom. L'AMF indique si la société est agréée, enregistrée, ou absente.</p>

<h3>ORIAS — intermédiaires en assurance et finances</h3>
<p><strong>Qui</strong> : courtiers en assurance, courtiers en crédit, courtiers en opérations de banque, intermédiaires en financement participatif.<br>
<strong>Accès</strong> : <a href="https://www.orias.fr" target="_blank" rel="noopener">orias.fr</a>.<br>
<strong>Comment vérifier</strong> : le courtier doit figurer dans l'ORIAS avec le numéro qui lui est attribué. Toute société qui se présente comme courtier sans numéro ORIAS exerce illégalement.</p>

<h2>Signaux complémentaires à vérifier</h2>
<ul>
  <li><strong>Immatriculation INSEE</strong> : vérifiez sur <a href="https://annuaire-entreprises.data.gouv.fr" target="_blank" rel="noopener">annuaire-entreprises.data.gouv.fr</a> que la société existe légalement, avec son SIREN, sa date de création, sa forme juridique. Attention : avoir un SIREN ne suffit pas pour exercer une activité financière réglementée.</li>
  <li><strong>Site web</strong> : regardez le certificat SSL, la date de création du domaine (via whois), la cohérence des mentions légales, l'adresse postale réelle. Un site récent (créé il y a quelques semaines) pour une activité financière est suspect.</li>
  <li><strong>Avis en ligne</strong> : vérifiez Google, Trustpilot, les forums spécialisés. Attention aux faux avis élogieux, souvent générés en masse.</li>
  <li><strong>Liste noire AMF</strong> : vérifiez en parallèle que la société n'y figure pas (c'est différent de REGAFI/GECO : la liste noire concerne les acteurs <em>non autorisés</em>, REGAFI/GECO les <em>autorisés</em>).</li>
</ul>

<h2>Que faire si la société est absente des registres</h2>
<p>Si une société vous propose un placement, un crédit ou de l'assurance et qu'elle n'apparaît ni sur REGAFI, ni sur GECO, ni sur ORIAS, <strong>elle est très probablement non autorisée et ne doit pas commercialiser son offre en France</strong>.</p>
<ul>
  <li><strong>Ne versez aucun euro</strong>.</li>
  <li><strong>Signalez</strong> à l'AMF (Épargne Info Service : 01 53 45 62 00) ou à l'ACPR selon le type d'offre.</li>
  <li><strong>Signalez</strong> sur <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener">internet-signalement.gouv.fr</a>.</li>
</ul>

<h2>Cas particuliers des sociétés étrangères</h2>
<p>Une société basée dans un autre pays de l'Union européenne peut commercialiser en France sous le régime de la libre prestation de services (LPS). Elle doit alors être autorisée dans son pays <em>et</em> notifiée en France. Cette notification apparaît également dans REGAFI ou GECO. Une société basée hors UE qui démarche des Français est, dans la quasi-totalité des cas, hors du cadre légal français.</p>
`,
  faq: [
    { q: "Une société étrangère peut-elle commercialiser légalement en France ?", r: "Oui, si elle est agréée dans un pays de l'Union européenne et a notifié son activité à l'AMF ou l'ACPR française (libre prestation de services). Hors UE, c'est rarement le cas. Vérifiez toujours la présence dans les registres français." },
    { q: "La société est dans REGAFI mais me propose un rendement de 8 %, est-ce fiable ?", r: "L'enregistrement REGAFI ne garantit ni le rendement, ni l'absence de risque. C'est une condition nécessaire mais non suffisante. Croisez avec d'autres signaux (ancienneté, notoriété, avis, cohérence du discours). Un rendement garanti élevé reste un drapeau rouge, même pour une société agréée." },
    { q: "Je soupçonne une société non autorisée, qui prévenir ?", r: "L'AMF ou l'ACPR selon le type d'offre. Signalez aussi sur signal.conso.gouv.fr et internet-signalement.gouv.fr. Même si vous n'avez pas été victime, le signalement aide à constituer un dossier d'enquête." },
  ],
  related: [
    { url: "/arnaques-finances/", titre: "Pilier arnaques", resume: "Guide général" },
    { url: "/arnaques-finances/crypto/", titre: "Arnaque crypto", resume: "Variante" },
    { url: "/arnaques-finances/sentimentale/", titre: "Arnaque sentimentale", resume: "Variante" },
  ],
});

// ============================================================================
// GUIDES ODISSÉ (3 pages)
// ============================================================================

const guide20 = {
  slugPage: "/epidemies/grippe-cette-semaine/",
  title: "Grippe en France cette semaine : bulletin épidémiologique",
  h1: "Grippe en France cette semaine",
  h1Highlight: "cette semaine",
  description: "Point sur la circulation de la grippe en France cette semaine : niveau épidémique, régions les plus touchées, symptômes à surveiller, conseils de prévention.",
  eyebrow: "Épidémies",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Épidémies", url: SITE + "/epidemies/" }, { name: "Grippe cette semaine", url: SITE + "/epidemies/grippe-cette-semaine/" }],
  lead: "Santé Publique France publie chaque semaine un bulletin sur la circulation des virus respiratoires en France (grippe, bronchiolite, Covid). Voici où consulter les données et comment les interpréter.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Grippe cette semaine",
  datePublished: NOW, dateModified: NOW,
  contentHtml: `
<div class="callout"><p><b>Page à mise à jour hebdomadaire</b> — Les chiffres et la phase épidémique évoluent chaque semaine. Consultez le dernier bulletin officiel sur <a href="https://www.santepubliquefrance.fr/" target="_blank" rel="noopener">santepubliquefrance.fr</a> pour le point à jour.</p></div>

<h2>Comment lire le bulletin grippe</h2>
<p>Chaque semaine, Santé Publique France publie le <strong>Bulletin Infections Respiratoires Aiguës</strong> qui synthétise :</p>
<ul>
  <li><strong>Le niveau épidémique</strong> en France entière et par région : pré-épidémique, épidémique, post-épidémique.</li>
  <li><strong>Les indicateurs de recours aux soins</strong> : taux d'incidence des consultations pour syndrome grippal, passages aux urgences, hospitalisations, admissions en soins critiques, décès.</li>
  <li><strong>Les virus circulants</strong> : grippe A (H1N1, H3N2), grippe B, Covid-19, VRS (bronchiolite).</li>
</ul>

<h2>Les 4 phases de l'épidémie</h2>
<ul>
  <li><strong>Pré-épidémique</strong> : circulation de virus mais peu de cas. Vaccination préventive encore utile.</li>
  <li><strong>Épidémie</strong> : dépassement des seuils d'alerte dans plusieurs régions. Pic attendu dans les semaines qui viennent.</li>
  <li><strong>Post-épidémique</strong> : décrue, mais virus encore présent. Cas individuels possibles.</li>
  <li><strong>Hors saison</strong> : circulation sporadique faible, surtout en été.</li>
</ul>

<h2>Symptômes de la grippe</h2>
<ul>
  <li>Début brutal (quelques heures).</li>
  <li>Fièvre forte (souvent au-dessus de 38,5 °C) avec frissons.</li>
  <li>Courbatures, maux de tête intenses, grande fatigue.</li>
  <li>Toux sèche, mal de gorge.</li>
  <li>Durée typique : 5 à 7 jours pour les symptômes aigus, suivis d'une fatigue qui peut persister 1 à 2 semaines.</li>
</ul>

<h2>Quand consulter</h2>
<p>Consultez votre médecin ou le 15 si :</p>
<ul>
  <li>Difficulté respiratoire, essoufflement anormal.</li>
  <li>Douleur thoracique.</li>
  <li>Fièvre élevée persistante au-delà de 3 jours.</li>
  <li>Signes de déshydratation.</li>
  <li>Aggravation brutale de l'état général, surtout chez les personnes à risque : plus de 65 ans, femmes enceintes, immunodéprimés, affections chroniques (diabète, insuffisance cardiaque, BPCO).</li>
  <li>Chez le nourrisson ou l'enfant : fièvre très élevée, refus de boire, somnolence anormale, difficulté respiratoire.</li>
</ul>

<h2>Prévention</h2>
<ul>
  <li><strong>Vaccination</strong> : la campagne annuelle commence à l'automne et est particulièrement recommandée pour les personnes à risque et les soignants.</li>
  <li><strong>Gestes barrières</strong> : lavage des mains, mouchoirs à usage unique, port du masque en période épidémique si vous êtes symptomatique ou en contact avec une personne fragile.</li>
  <li><strong>Aération</strong> des pièces plusieurs fois par jour.</li>
  <li><strong>Limiter les contacts</strong> avec les personnes fragiles si vous êtes malade.</li>
</ul>

<h2>Être prévenu de l'évolution</h2>
<p>L'application Veille Citoyenne, via la source <strong>Odissé</strong> de Santé Publique France, envoie une notification hebdomadaire sur l'évolution des virus respiratoires, et une alerte dès qu'une région passe en phase épidémique. Les parents d'enfants en bas âge peuvent configurer un suivi spécifique pour la bronchiolite.</p>
`,
  faq: [
    { q: "La grippe est-elle grave ?", r: "Pour une personne en bonne santé, généralement non — elle dure 5 à 7 jours et guérit spontanément. Pour les personnes à risque (plus de 65 ans, immunodéprimés, pathologies chroniques, femmes enceintes), elle peut provoquer des complications graves (pneumonie, décompensation d'une maladie chronique). Plusieurs milliers de décès lui sont attribués chaque année en France." },
    { q: "Dois-je me faire vacciner ?", r: "La vaccination est particulièrement recommandée pour les personnes à risque et les soignants. Pour les autres, c'est un choix individuel qui protège aussi les proches fragiles. Le vaccin ne provoque pas la grippe mais peut donner des effets secondaires mineurs (fièvre modérée, courbatures)." },
    { q: "Comment savoir si c'est une grippe ou un simple rhume ?", r: "La grippe débute brutalement avec une fièvre élevée et des courbatures intenses. Le rhume commence progressivement avec le nez qui coule, sans forte fièvre. En cas de doute, consultez : seul un médecin peut trancher, et pour certains cas un test rapide est disponible." },
  ],
  related: [
    { url: "/epidemies/bronchiolite-nourrisson/", titre: "Bronchiolite du nourrisson", resume: "Signes à surveiller" },
    { url: "/epidemies/pollen-allergie/", titre: "Pollen et allergie", resume: "Carte en direct" },
    { url: "/guides/activer-notifications-rappels/", titre: "Activer les notifications", resume: "Guide app" },
  ],
  author: AUTHOR,
};

const guide21 = {
  slugPage: "/epidemies/bronchiolite-nourrisson/",
  title: "Bronchiolite du nourrisson : signes, conduite à tenir, urgences",
  h1: "Bronchiolite du nourrisson : les signes à surveiller",
  h1Highlight: "nourrisson",
  description: "Bronchiolite du nourrisson : virus VRS, symptômes, signes de gravité, quand aller aux urgences, nouveaux traitements préventifs (Beyfortus, nirsévimab).",
  eyebrow: "Épidémies",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Épidémies", url: SITE + "/epidemies/" }, { name: "Bronchiolite", url: SITE + "/epidemies/bronchiolite-nourrisson/" }],
  lead: "La bronchiolite est une infection respiratoire virale qui touche massivement les nourrissons chaque hiver en France. Dans la majorité des cas elle est bénigne, mais certains signes doivent amener à consulter rapidement. Voici ce qu'il faut surveiller.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Bronchiolite du nourrisson",
  datePublished: NOW, dateModified: NOW,
  contentHtml: `
<h2>Le virus VRS, cause principale</h2>
<p>La bronchiolite est le plus souvent due au <strong>virus respiratoire syncytial (VRS)</strong>, très contagieux, qui circule surtout de novembre à février. L'infection se fait par gouttelettes (toux, éternuement) ou par contact (mains, surfaces). Elle enflamme les petites bronches (les bronchioles), ce qui provoque une gêne respiratoire chez le très jeune enfant.</p>

<h2>Les symptômes</h2>
<p>La bronchiolite commence souvent par un simple rhume, puis évolue en 2-3 jours vers :</p>
<ul>
  <li><strong>Toux</strong> souvent sèche puis grasse.</li>
  <li><strong>Respiration sifflante</strong>, parfois audible à distance.</li>
  <li><strong>Difficulté à respirer</strong> : nourrisson qui respire vite, qui tire sur ses côtes à chaque inspiration.</li>
  <li><strong>Difficulté à s'alimenter</strong> : il boit moins, s'arrête souvent pour respirer pendant la tétée ou le biberon.</li>
  <li><strong>Fièvre modérée</strong> en général (moins de 39 °C).</li>
</ul>

<h2>Les 5 signes qui doivent amener aux urgences</h2>
<div class="warning"><p><b>Allez aux urgences ou appelez le 15 sans attendre si vous observez :</b></p></div>
<ol>
  <li><strong>Difficulté respiratoire importante</strong> : le nourrisson creuse ses côtes, son thorax ou son cou à chaque respiration ("tirage").</li>
  <li><strong>Teint gris, pâleur anormale, bleuissement des lèvres ou autour de la bouche</strong>.</li>
  <li><strong>Respiration anormalement rapide</strong> (plus de 60/minute chez le nourrisson) ou au contraire <strong>pauses respiratoires</strong>.</li>
  <li><strong>Impossibilité de boire ou de s'alimenter</strong>, ou vomissements répétés.</li>
  <li><strong>Somnolence anormale</strong> ou au contraire agitation intense.</li>
</ol>
<p>Ces signes sont d'autant plus graves que l'enfant est petit (moins de 3 mois) ou prématuré.</p>

<h2>Que faire à la maison pour une forme légère</h2>
<ul>
  <li><strong>Désobstruction nasale</strong> : nettoyage régulier du nez au sérum physiologique, particulièrement avant les repas et avant le coucher. C'est la mesure la plus utile.</li>
  <li><strong>Hydratation</strong> : proposer des tétées ou des biberons plus fréquents et plus petits.</li>
  <li><strong>Position</strong> : légèrement surélevée dans le lit.</li>
  <li><strong>Ambiance</strong> : chambre pas trop chauffée (19 °C), aérée plusieurs fois par jour, pas de tabac.</li>
  <li><strong>Antibiotiques</strong> : inutiles (c'est un virus). Les sirops contre la toux sont déconseillés chez le nourrisson.</li>
</ul>

<h2>Les traitements préventifs récents</h2>
<p>Depuis la saison 2023-2024, un traitement préventif par anticorps monoclonal — <strong>Beyfortus (nirsévimab)</strong> — est proposé à tous les nourrissons entrant dans leur premier hiver. Une seule injection protège toute la saison. L'efficacité est élevée (>70% de réduction des hospitalisations pour bronchiolite).</p>
<p>Un <strong>vaccin maternel</strong> (Abrysvo) est aussi disponible pour les femmes enceintes à partir du 7e mois de grossesse : il transfère des anticorps protecteurs au bébé.</p>
<p>Demandez à votre médecin ou votre pédiatre lequel est adapté à votre situation.</p>

<h2>Prévention au quotidien</h2>
<ul>
  <li>Se laver les mains avant de manipuler le bébé.</li>
  <li>Éviter le contact avec des personnes enrhumées, en particulier les jeunes enfants qui sont très contagieux.</li>
  <li>Ne pas fumer dans son entourage (le tabagisme passif aggrave les bronchiolites).</li>
  <li>Allaiter si possible : le lait maternel apporte des défenses immunitaires.</li>
  <li>Éviter les lieux très fréquentés (centres commerciaux, transports) pendant le pic épidémique.</li>
</ul>
`,
  faq: [
    { q: "La bronchiolite est-elle contagieuse ?", r: "Oui, très. Le virus se transmet par les gouttelettes et par contact. Les adultes et grands enfants peuvent être porteurs avec peu de symptômes (simple rhume) tout en contaminant les nourrissons." },
    { q: "Mon bébé a eu une bronchiolite : peut-il en avoir une seconde cette saison ?", r: "Oui, c'est possible. L'immunité acquise n'est pas totale, surtout chez les très jeunes enfants. Les gestes de prévention restent utiles." },
    { q: "Le Beyfortus est-il recommandé pour tous les nourrissons ?", r: "La Haute Autorité de Santé le recommande pour tous les nourrissons nés après le 1er février de l'année en cours, entrant dans leur premier hiver. Les prématurés et nourrissons à risque sont prioritaires. Discutez-en avec votre pédiatre." },
  ],
  related: [
    { url: "/epidemies/grippe-cette-semaine/", titre: "Grippe cette semaine", resume: "Bulletin hebdo" },
    { url: "/rappels-bebe-enfant/", titre: "Rappels bébé & enfant", resume: "Pilier général" },
    { url: "/guides/activer-notifications-rappels/", titre: "Activer les notifications", resume: "Guide app" },
  ],
  author: AUTHOR,
};

const guide22 = {
  slugPage: "/epidemies/pollen-allergie/",
  title: "Pollen et allergie : carte en direct des niveaux de risque",
  h1: "Pollen et allergie : les niveaux de risque",
  h1Highlight: "allergie",
  description: "Carte des pollens en France : graminées, bouleau, ambroisie, cyprès, olivier. Comment réduire l'exposition, traitements de fond et traitements de crise.",
  eyebrow: "Épidémies",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Épidémies", url: SITE + "/epidemies/" }, { name: "Pollen & allergie", url: SITE + "/epidemies/pollen-allergie/" }],
  lead: "Environ 30 % de la population française est allergique à au moins un pollen. Le Réseau National de Surveillance Aérobiologique (RNSA) publie en direct la carte des risques par département et par pollen. Voici comment anticiper et agir.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Pollen et allergie",
  datePublished: NOW, dateModified: NOW,
  contentHtml: `
<h2>Les principaux pollens allergisants en France</h2>
<ul>
  <li><strong>Cyprès et cèdre</strong> (janvier à mars) : surtout dans le sud-est et le pourtour méditerranéen.</li>
  <li><strong>Bouleau</strong> (mars à mai) : moitié nord de la France, très allergisant.</li>
  <li><strong>Graminées</strong> (mai à juillet) : partout en France, allergie la plus répandue.</li>
  <li><strong>Olivier</strong> (avril à juin) : pourtour méditerranéen.</li>
  <li><strong>Ambroisie</strong> (août à octobre) : Rhône-Alpes-Auvergne principalement, mais en extension géographique.</li>
</ul>

<h2>Consulter la carte en direct</h2>
<p>Le <a href="https://www.pollens.fr/" target="_blank" rel="noopener">Réseau National de Surveillance Aérobiologique (RNSA)</a> publie la carte France des risques polliniques. Pour chaque département et chaque pollen, le risque est noté de 0 (nul) à 5 (très élevé). La carte est mise à jour hebdomadairement, et quotidiennement en période de pic.</p>

<h2>Les symptômes d'allergie pollinique</h2>
<ul>
  <li>Éternuements en salves.</li>
  <li>Nez qui coule (rhinorrhée) claire, abondante.</li>
  <li>Nez bouché.</li>
  <li>Démangeaisons du nez, de la gorge, des yeux, du palais.</li>
  <li>Yeux rouges, qui pleurent (conjonctivite allergique).</li>
  <li>Fatigue générale.</li>
  <li>Toux sèche, parfois gêne respiratoire ou crise d'asthme chez les sujets prédisposés.</li>
</ul>

<h2>Réduire son exposition</h2>
<ul>
  <li><strong>Fermer les fenêtres</strong> aux heures de pic (milieu de journée pour les graminées, matin pour le bouleau).</li>
  <li><strong>Aérer tôt le matin ou en soirée</strong> par temps sec, après la pluie.</li>
  <li><strong>Se rincer les cheveux</strong> et se changer en rentrant du dehors.</li>
  <li><strong>Lunettes de soleil</strong> à l'extérieur : protègent les yeux des pollens.</li>
  <li><strong>Éviter le linge à sécher dehors</strong> en période de pic.</li>
  <li><strong>Éviter les activités intenses en plein air</strong> en pic pollinique.</li>
  <li><strong>Voiture</strong> : fenêtres fermées, climatisation avec filtre pollen (à faire remplacer régulièrement).</li>
</ul>

<h2>Les traitements</h2>
<p>Trois niveaux de prise en charge, à discuter avec votre médecin ou allergologue :</p>
<ul>
  <li><strong>Traitements de crise</strong> : antihistaminiques oraux (cétirizine, loratadine, desloratadine), collyres antiallergiques, sprays nasaux (corticoïdes locaux, antihistaminiques, chromoglicate). Disponibles en pharmacie (certains sans ordonnance).</li>
  <li><strong>Traitements de fond</strong> : pris régulièrement pendant la saison pour les allergies récurrentes modérées à sévères.</li>
  <li><strong>Désensibilisation (immunothérapie allergénique)</strong> : traitement sur 3 à 5 ans qui vise à faire tolérer l'allergène. Efficace sur pollens de graminées, bouleau, acariens. Prescription allergologue.</li>
</ul>

<h2>Signes qui doivent amener à consulter rapidement</h2>
<ul>
  <li>Crise d'asthme (gêne respiratoire sifflante, essoufflement au repos).</li>
  <li>Œdème du visage, gonflement des lèvres ou de la langue.</li>
  <li>Difficulté à avaler ou à respirer.</li>
  <li>Fièvre associée aux symptômes allergiques (signe d'une surinfection).</li>
</ul>
`,
  faq: [
    { q: "Mes allergies ont empiré ces dernières années, est-ce normal ?", r: "Oui, c'est un constat général. Plusieurs facteurs : extension géographique des espèces pollinisantes (ambroisie, cyprès), rallongement de la saison pollinique (changement climatique), pollution atmosphérique qui rend les pollens plus allergisants. Environ 30 % de la population française est désormais touchée." },
    { q: "Dois-je faire une désensibilisation ?", r: "Elle est à envisager si vos allergies sont récurrentes, sévères, altèrent votre qualité de vie ou si vous avez tendance à développer un asthme. La désensibilisation est efficace surtout sur les pollens de graminées, de bouleau et les acariens, et sur une personne jeune." },
    { q: "Les antihistaminiques en vente libre sont-ils efficaces ?", r: "Oui pour la majorité des allergies modérées. Les antihistaminiques de 2e génération (cétirizine, loratadine) sont peu sédatifs et bien tolérés. Pour les formes plus sévères, consultez un médecin : des corticoïdes nasaux ou une prise en charge allergologique peuvent être nécessaires." },
  ],
  related: [
    { url: "/epidemies/grippe-cette-semaine/", titre: "Grippe cette semaine", resume: "Bulletin hebdo" },
    { url: "/epidemies/bronchiolite-nourrisson/", titre: "Bronchiolite du nourrisson", resume: "Signes à surveiller" },
    { url: "/guides/activer-notifications-rappels/", titre: "Activer les notifications", resume: "Guide app" },
  ],
  author: AUTHOR,
};

// ============================================================================
// GUIDES MÉDICAMENTS (3 pages)
// ============================================================================

const guide23 = {
  slugPage: "/alertes-medicaments/rappel-doliprane/",
  title: "Rappel Doliprane : lots concernés et marche à suivre",
  h1: "Rappel Doliprane : lots concernés",
  h1Highlight: "Doliprane",
  description: "Doliprane (paracétamol) : rappels de lots récents, raisons des rappels, que faire si vous avez une boîte concernée, alternatives en cas de rupture.",
  eyebrow: "Alertes médicaments",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Alertes médicaments", url: SITE + "/alertes-medicaments/" }, { name: "Rappel Doliprane", url: SITE + "/alertes-medicaments/rappel-doliprane/" }],
  lead: "Le Doliprane (paracétamol, laboratoire Opella Healthcare) est le médicament le plus consommé en France. Ponctuellement, l'ANSM ordonne le rappel de certains lots pour défaut de conformité (étiquetage, dosage, pipette). Voici où vérifier et que faire si votre boîte est concernée.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Rappel Doliprane",
  datePublished: NOW, dateModified: NOW,
  contentHtml: `
<div class="callout"><p><b>Consulter les rappels actifs</b> : la liste à jour des lots rappelés est sur <a href="https://ansm.sante.fr/" target="_blank" rel="noopener">ansm.sante.fr</a> et sur notre page <a href="/alertes-medicaments/">Alertes médicaments</a>. L'application Veille Citoyenne envoie une notification en temps réel.</p></div>

<h2>Les formes de Doliprane concernées historiquement</h2>
<ul>
  <li><strong>Doliprane 500 mg et 1000 mg comprimés</strong> pour adulte : rappels très occasionnels, généralement pour défauts d'étiquetage ou de blister.</li>
  <li><strong>Doliprane sachets</strong> : rappels rares.</li>
  <li><strong>Doliprane sirop pour enfant (2,4 %, 100 mg/ml)</strong> : rappels plus fréquents, souvent pour un défaut de la pipette ou un problème d'étiquetage de dosage. Important à surveiller car le dosage pédiatrique est critique.</li>
  <li><strong>Doliprane suppositoires</strong> : rappels possibles pour conformité.</li>
</ul>

<h2>Comment vérifier si votre boîte est concernée</h2>
<ol>
  <li>Prenez votre boîte de Doliprane.</li>
  <li>Repérez le <strong>numéro de lot</strong> (gravé sur la boîte ou le sachet, souvent à côté de la date de péremption).</li>
  <li>Comparez avec la liste des lots rappelés sur <a href="https://ansm.sante.fr/" target="_blank" rel="noopener">ansm.sante.fr</a> ou en scannant le code-barres via l'application Veille Citoyenne.</li>
  <li>Si votre lot n'est pas dans la liste, vous n'êtes pas concerné, même si la forme (sirop, comprimés) l'est.</li>
</ol>

<h2>Que faire si votre lot est concerné</h2>
<ol>
  <li><strong>Arrêtez immédiatement l'utilisation</strong>.</li>
  <li><strong>Rapportez la boîte en pharmacie</strong>, qui vous proposera un échange ou un remboursement et renverra le lot au laboratoire.</li>
  <li><strong>En attendant</strong> : si votre enfant est en traitement, demandez conseil au pharmacien pour une solution de remplacement immédiate (autre forme de paracétamol, autre marque).</li>
</ol>

<h2>Si votre enfant a déjà consommé le produit rappelé</h2>
<p>Dans la majorité des rappels Doliprane, la raison concerne un défaut d'emballage ou d'étiquetage et non une dangerosité immédiate du principe actif. Si vous avez donné le produit à votre enfant sans conséquence visible, surveillez simplement les 24-48 heures. En cas de doute :</p>
<ul>
  <li>Contactez votre médecin ou pharmacien.</li>
  <li>Appelez le <strong>Centre antipoison régional</strong> (01 40 05 48 48 pour Paris, ou autres numéros régionaux).</li>
  <li>En cas de symptômes anormaux, consultez les urgences.</li>
</ul>

<h2>Cas spécifique du Doliprane sirop (pipette)</h2>
<p>Plusieurs rappels récents ont concerné la pipette de dosage du Doliprane sirop pour enfant, dont les graduations pouvaient s'effacer avec le temps ou présenter un défaut de lisibilité. Le dosage pédiatrique étant critique (lié au poids de l'enfant), un défaut de pipette doit toujours être pris au sérieux.</p>
<p><strong>Conseil</strong> : vérifiez la lisibilité de votre pipette à chaque utilisation. En cas de doute, demandez une nouvelle pipette à votre pharmacien.</p>

<h2>En cas de rupture</h2>
<p>Le paracétamol a connu des tensions d'approvisionnement ces dernières années, particulièrement sur les formes pédiatriques en hiver. Les alternatives en cas d'indisponibilité :</p>
<ul>
  <li><strong>Autres marques de paracétamol</strong> : Dafalgan, Efferalgan, Paracétamol générique (Mylan, Biogaran, Teva, Sandoz…). Même principe actif.</li>
  <li><strong>Autres formes</strong> : si le sirop est en rupture, demander les sachets ou suppositoires.</li>
  <li><strong>Autres antipyrétiques</strong> : ibuprofène sous conditions (enfant de plus de 3 mois, avis médical). <strong>Jamais d'aspirine chez l'enfant</strong> (risque de syndrome de Reye).</li>
</ul>
`,
  faq: [
    { q: "J'ai donné du Doliprane rappelé à mon enfant, dois-je m'inquiéter ?", r: "Dans la majorité des rappels, la raison est un défaut d'emballage ou d'étiquetage et non une toxicité du principe actif. Si votre enfant va bien, surveillez simplement 24-48 heures. En cas de doute ou de symptômes inhabituels, consultez un médecin ou appelez le Centre antipoison." },
    { q: "Dafalgan et Doliprane, quelle différence ?", r: "Aucune sur le principe actif : les deux sont du paracétamol à la même dose. La différence est la marque et la forme pharmaceutique (sachets, comprimés, sirop). Vous pouvez remplacer l'un par l'autre sans problème à dosage équivalent." },
    { q: "Puis-je donner du paracétamol générique au lieu du Doliprane ?", r: "Oui, à dosage équivalent. Les génériques contiennent la même quantité de paracétamol, avec les mêmes contrôles qualité. Le prix est en général inférieur et le remboursement identique." },
  ],
  related: [
    { url: "/alertes-medicaments/", titre: "Pilier médicaments", resume: "Alertes ANSM" },
    { url: "/alertes-medicaments/alerte-personnalisee/", titre: "Alerte rupture personnalisée", resume: "Guide app" },
    { url: "/alertes-medicaments/penurie-amoxicilline/", titre: "Pénurie amoxicilline", resume: "Point situation" },
  ],
  author: AUTHOR,
};

const guide24 = {
  slugPage: "/alertes-medicaments/penurie-amoxicilline/",
  title: "Pénurie d'amoxicilline : où en est-on, quelles alternatives",
  h1: "Pénurie d'amoxicilline : point de situation",
  h1Highlight: "amoxicilline",
  description: "Pénurie d'amoxicilline en France : chronologie, causes, point de situation actuel, alternatives recommandées par l'ANSM, priorité donnée aux formes pédiatriques.",
  eyebrow: "Alertes médicaments",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Alertes médicaments", url: SITE + "/alertes-medicaments/" }, { name: "Pénurie amoxicilline", url: SITE + "/alertes-medicaments/penurie-amoxicilline/" }],
  lead: "Depuis l'hiver 2022, l'amoxicilline — l'antibiotique le plus prescrit en France, notamment en pédiatrie — connaît des tensions d'approvisionnement récurrentes chaque hiver. Voici l'état de la situation et ce que recommande l'ANSM.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Pénurie amoxicilline",
  datePublished: NOW, dateModified: NOW,
  contentHtml: `
<div class="callout"><p><b>Page à mise à jour régulière</b> — La situation évolue chaque semaine. Consultez la page officielle de l'ANSM "Tensions sur l'amoxicilline" pour le point à jour : <a href="https://ansm.sante.fr/" target="_blank" rel="noopener">ansm.sante.fr</a>.</p></div>

<h2>Pourquoi cette pénurie</h2>
<p>La pénurie d'amoxicilline a plusieurs causes combinées :</p>
<ul>
  <li><strong>Forte demande hivernale</strong> liée aux infections respiratoires, otites, angines bactériennes de l'enfant.</li>
  <li><strong>Concentration mondiale de la production</strong> : l'essentiel du principe actif amoxicilline est produit dans quelques usines, notamment en Chine et en Inde, créant une dépendance logistique.</li>
  <li><strong>Incidents industriels</strong> : fermetures ponctuelles d'usines (maintenance, incidents qualité) qui désorganisent la chaîne mondiale.</li>
  <li><strong>Marché français peu rentable</strong> pour les laboratoires, qui orientent leur production vers d'autres pays.</li>
  <li><strong>Épidémies plus intenses</strong> de bronchiolite, grippe, scarlatine ces derniers hivers.</li>
</ul>

<h2>Les mesures mises en place par l'ANSM</h2>
<ul>
  <li><strong>Priorisation des formes pédiatriques</strong> (poudre pour suspension buvable) : réservées aux enfants, non substituables par les comprimés chez l'adulte.</li>
  <li><strong>Importation de médicaments étrangers</strong> : l'ANSM autorise la vente temporaire de boîtes d'amoxicilline destinées à l'origine à d'autres marchés européens, avec une notice en français ajoutée.</li>
  <li><strong>Encadrement de la prescription</strong> : rappel aux médecins du bon usage, pour limiter les prescriptions non nécessaires (infections virales ne nécessitant pas d'antibiotique).</li>
  <li><strong>Suivi en continu</strong> des stocks par les grossistes et pharmacies, avec une page de situation publique.</li>
</ul>

<h2>Les alternatives en cas d'indisponibilité</h2>
<p>Discutez systématiquement avec votre médecin ou votre pharmacien. Les alternatives possibles selon l'indication :</p>
<ul>
  <li><strong>Infections ORL simples de l'enfant</strong> : céfuroxime axétil ou amoxicilline importée (notice étrangère).</li>
  <li><strong>Angine à streptocoque</strong> : cefpodoxime ou alternative selon antibiogramme.</li>
  <li><strong>Pneumopathie communautaire</strong> : macrolides (clarithromycine, azithromycine) selon le contexte.</li>
  <li><strong>Amoxicilline + acide clavulanique (Augmentin)</strong> : parfois disponible quand l'amoxicilline seule ne l'est pas.</li>
</ul>
<p>L'ANSM publie des <strong>fiches de substitution par indication</strong>, consultables par les prescripteurs.</p>

<h2>Que faire si votre enfant a besoin d'amoxicilline et que la pharmacie n'en a pas</h2>
<ol>
  <li><strong>Demandez au pharmacien de rechercher via son logiciel</strong> les pharmacies voisines qui ont du stock.</li>
  <li><strong>Demandez si une forme importée</strong> est disponible (boîtes avec notice en français ajoutée).</li>
  <li><strong>Contactez votre médecin</strong> pour éventuellement adapter la prescription vers une alternative.</li>
  <li><strong>En cas d'urgence sanitaire</strong> (infection évolutive), ne restez pas sans traitement : contactez le 15 ou SOS Médecins.</li>
</ol>

<h2>Prévenir à long terme</h2>
<p>Les ruptures récurrentes d'amoxicilline ont motivé un plan national :</p>
<ul>
  <li><strong>Réindustrialisation partielle</strong> : relocalisation en France d'une partie de la production d'antibiotiques génériques via le plan "Médicaments d'intérêt thérapeutique majeur".</li>
  <li><strong>Obligation de stock</strong> pour les laboratoires : les MITM doivent maintenir un stock de sécurité de plusieurs mois.</li>
  <li><strong>Bon usage des antibiotiques</strong> : campagnes grand public pour rappeler que les antibiotiques ne servent pas pour les infections virales.</li>
</ul>
`,
  faq: [
    { q: "Pourquoi encore une pénurie après celle de l'hiver 2022-2023 ?", r: "Les causes structurelles (concentration mondiale de la production, dépendance à quelques usines) ne se résolvent pas en un an. Des mesures sont en cours (relocalisation, stocks de sécurité) mais prendront plusieurs années à produire leurs effets." },
    { q: "L'amoxicilline importée est-elle aussi efficace ?", r: "Oui. C'est le même principe actif, produit par les mêmes laboratoires, destiné à l'origine à d'autres marchés européens. Seule la notice est adaptée en français. Efficacité et sécurité identiques." },
    { q: "Dois-je garder un stock d'amoxicilline au cas où ?", r: "Non. L'amoxicilline est un antibiotique qui ne s'utilise que sur prescription médicale et pour une indication précise. Un stock personnel favoriserait un mauvais usage (auto-médication, résistances bactériennes). Ne conservez jamais d'antibiotique entamé." },
  ],
  related: [
    { url: "/alertes-medicaments/", titre: "Pilier médicaments", resume: "Alertes ANSM" },
    { url: "/alertes-medicaments/alerte-personnalisee/", titre: "Alerte rupture personnalisée", resume: "Guide app" },
    { url: "/alertes-medicaments/rappel-doliprane/", titre: "Rappel Doliprane", resume: "Lots concernés" },
  ],
  author: AUTHOR,
};

const guide25 = {
  slugPage: "/alertes-medicaments/rupture-ozempic/",
  title: "Rupture Ozempic (sémaglutide) : où en est-on, alternatives",
  h1: "Rupture Ozempic : point de situation",
  h1Highlight: "Ozempic",
  description: "Ozempic (sémaglutide) : causes de la rupture persistante depuis 2023, priorité aux patients diabétiques, alternatives thérapeutiques, actions des autorités.",
  eyebrow: "Alertes médicaments",
  breadcrumb: [{ name: "Accueil", url: SITE + "/" }, { name: "Alertes médicaments", url: SITE + "/alertes-medicaments/" }, { name: "Rupture Ozempic", url: SITE + "/alertes-medicaments/rupture-ozempic/" }],
  lead: "L'Ozempic (sémaglutide) est un médicament injectable du laboratoire Novo Nordisk, initialement indiqué pour le diabète de type 2. Il connaît depuis 2023 une rupture d'approvisionnement persistante liée à une explosion de la demande, notamment pour un usage hors indication en perte de poids.",
  heroImageUrl: SITE + "/og-image.png", heroImageAlt: "Veille Citoyenne — Rupture Ozempic",
  datePublished: NOW, dateModified: NOW,
  contentHtml: `
<h2>Les causes de la rupture</h2>
<ul>
  <li><strong>Demande massive</strong> : le sémaglutide a été popularisé pour son effet sur la perte de poids, provoquant une explosion de prescriptions hors indication en Europe et en Amérique du Nord.</li>
  <li><strong>Capacité industrielle limitée</strong> : Novo Nordisk dispose d'un nombre restreint d'usines produisant le sémaglutide. Les investissements en nouvelles unités de production prennent plusieurs années.</li>
  <li><strong>Priorité européenne</strong> : l'EMA (Agence européenne du médicament) a demandé la priorisation du médicament pour les patients diabétiques, mais la demande continue de dépasser l'offre.</li>
</ul>

<h2>Les mesures en France</h2>
<p>L'ANSM a pris plusieurs décisions :</p>
<ul>
  <li><strong>Priorité absolue aux patients diabétiques</strong> en initiation ou en renouvellement de traitement.</li>
  <li><strong>Restriction des prescriptions hors indication</strong> (perte de poids sans diabète). L'Assurance Maladie ne rembourse l'Ozempic que pour l'indication diabète.</li>
  <li><strong>Sensibilisation des pharmacies</strong> : les patients non-diabétiques ne doivent pas être servis en priorité au détriment des patients diabétiques.</li>
  <li><strong>Suivi hebdomadaire de la situation</strong>, publié sur ansm.sante.fr.</li>
</ul>

<h2>Les alternatives thérapeutiques</h2>
<p>Pour un patient diabétique, à discuter avec votre médecin :</p>
<ul>
  <li><strong>Autres analogues du GLP-1</strong> : Trulicity (dulaglutide), Victoza (liraglutide), Rybelsus (sémaglutide oral, même molécule mais forme différente). Disponibilités variables.</li>
  <li><strong>Autres classes thérapeutiques</strong> : inhibiteurs du SGLT2 (empagliflozine, dapagliflozine), metformine en premier choix, insulines selon le stade.</li>
  <li><strong>Mounjaro (tirzépatide)</strong> : analogue GLP-1/GIP du laboratoire Lilly, approuvé en Europe. Disponibilité en cours de déploiement.</li>
</ul>
<p>L'adaptation du traitement doit être discutée avec votre diabétologue ou médecin traitant. Un changement de molécule peut nécessiter un ajustement du suivi glycémique dans les semaines qui suivent.</p>

<h2>Ce qu'il faut savoir sur l'usage hors indication</h2>
<p>L'utilisation du sémaglutide pour la perte de poids chez un patient non-diabétique est encadrée en France. Le Wegovy (sémaglutide à dose spécifique pour la perte de poids) est désormais disponible, mais avec des restrictions :</p>
<ul>
  <li>Prescription par un médecin.</li>
  <li>Indication officielle : obésité (IMC ≥ 30) ou surpoids (IMC ≥ 27) avec au moins une comorbidité, en complément d'une diététique et d'une activité physique.</li>
  <li>Non remboursé par l'Assurance Maladie en 2026 (coût à la charge du patient : plusieurs centaines d'euros par mois).</li>
</ul>

<h2>Ne pas utiliser certains "substituts" en vente en ligne</h2>
<div class="warning"><p><b>Attention aux contrefaçons</b>. L'ANSM a signalé plusieurs cas d'Ozempic contrefait vendu en ligne. Les faux stylos peuvent contenir de l'insuline (risque d'hypoglycémie grave), une substance inefficace, ou pire. N'achetez jamais de l'Ozempic ailleurs qu'en pharmacie française autorisée.</p></div>

<h2>Perspectives</h2>
<p>Novo Nordisk a annoncé des investissements massifs pour tripler sa capacité de production d'ici 2027. Les tensions devraient progressivement se résorber, mais la demande continue d'augmenter en parallèle. La situation ne devrait pas se normaliser avant plusieurs années.</p>
`,
  faq: [
    { q: "Je suis diabétique sous Ozempic, puis-je encore l'obtenir ?", r: "Oui, mais avec des difficultés d'approvisionnement ponctuelles. Les patients diabétiques sont prioritaires. Si votre pharmacie n'en a pas, demandez-lui de consulter les stocks régionaux, ou envisagez une alternative thérapeutique avec votre médecin." },
    { q: "Puis-je prendre de l'Ozempic pour maigrir ?", r: "L'Ozempic est indiqué pour le diabète de type 2, pas pour la perte de poids. Pour cette indication, c'est le Wegovy (même molécule, dosage différent) qui est autorisé, sur prescription, en cas d'obésité ou surpoids avec comorbidité, avec un coût non remboursé." },
    { q: "Pourquoi ne pas acheter de l'Ozempic en ligne moins cher ?", r: "Risque élevé de contrefaçon. Des faux stylos ont été signalés par l'ANSM contenant d'autres substances dangereuses. Achetez uniquement en pharmacie française autorisée sur présentation d'une ordonnance." },
  ],
  related: [
    { url: "/alertes-medicaments/", titre: "Pilier médicaments", resume: "Alertes ANSM" },
    { url: "/alertes-medicaments/alerte-personnalisee/", titre: "Alerte rupture personnalisée", resume: "Guide app" },
    { url: "/alertes-medicaments/penurie-amoxicilline/", titre: "Pénurie amoxicilline", resume: "Point situation" },
  ],
  author: AUTHOR,
};

// === Main ===
const guides = [guide1, guide2, guide3, guide4, guide5, guide6, guide7, guide8, guide9, guide10, guide11, guide12, guide13, guide14, guide15, guide16, guide17, guide18, guide19, guide20, guide21, guide22, guide23, guide24, guide25];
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
