// Config des 7 silos "liste auto (données)" alimentés par le cron GitHub Action
// Chaque silo : slug URL, label, filtre (fonction), contenu éditorial (intro, FAQ, related)
// Les pages éditoriales pures (guides, dossiers, comparatifs Yuka) ne sont PAS ici — elles sont écrites à la main.

// Helpers de filtrage
const txt = (s) => String(s ?? "").toLowerCase();
const contient = (s, mots) => mots.some((m) => txt(s).includes(m));

const SILOS = [
  // --- 3 piliers "liste auto" ---
  {
    key: "pilier-alimentaire",
    slug: "/rappels-alimentaires/",
    isPilier: true,
    silo: { label: "Rappels alimentaires", slug: "/rappels-alimentaires/", parentLabel: "Rappels alimentaires", parentSlug: "/rappels-alimentaires/" },
    sujet: "produits alimentaires",
    titreSujet: "Rappels de produits alimentaires",
    heroImageAlt: "Veille Citoyenne — Rappels de produits alimentaires en cours",
    filtre: (a) => a.domaine === "alimentation",
    intro: "Cette page recense les rappels de produits alimentaires en cours en France, d'après les avis officiels publiés sur RappelConso (DGCCRF). Chaque fiche indique la marque, les lots, les dates de péremption et les magasins concernés. Les rappels les plus fréquents concernent les contaminations bactériologiques (listeria, salmonelle, E. coli), les allergènes non déclarés et les corps étrangers.",
    faq: [
      { q: "J'ai acheté un produit alimentaire rappelé, que faire ?", r: "Ne le consommez pas. Rapportez-le au magasin où vous l'avez acheté pour être remboursé, ou jetez-le. Si vous en avez déjà mangé et que vous ne vous sentez pas bien, consultez un médecin en lui signalant cette consommation." },
      { q: "Pourquoi autant de rappels alimentaires en France ?", r: "La France a l'un des systèmes de contrôle les plus denses d'Europe. Un rappel ne signifie pas que la nourriture est globalement dangereuse, mais que tel lot précis a été écarté par précaution. La plateforme RappelConso centralise depuis 2021 toutes ces alertes." },
      { q: "Comment être prévenu dès qu'un rappel sort ?", r: "L'application Veille Citoyenne surveille les rappels à votre place et vous envoie une notification pour les catégories que vous avez choisies." },
    ],
    related: [
      { url: "/rappels-alimentaires/fromages/", titre: "Rappels de fromages", resume: "Liste à jour" },
      { url: "/rappels-alimentaires/leclerc/", titre: "Rappels chez Leclerc", resume: "Dernières alertes" },
      { url: "/rappels-alimentaires/carrefour/", titre: "Rappels chez Carrefour", resume: "Dernières alertes" },
      { url: "/rappels-bebe-enfant/", titre: "Rappels bébé & enfant", resume: "Pilier dédié" },
    ],
  },
  {
    key: "pilier-bebe-enfant",
    slug: "/rappels-bebe-enfant/",
    isPilier: true,
    silo: { label: "Rappels bébé & enfant", slug: "/rappels-bebe-enfant/", parentLabel: "Rappels bébé & enfant", parentSlug: "/rappels-bebe-enfant/" },
    sujet: "produits bébé et enfant",
    titreSujet: "Rappels de produits bébé & enfant",
    heroImageAlt: "Veille Citoyenne — Rappels de produits bébé et enfant",
    filtre: (a) => a.domaine === "bebe" || contient(a.categorie_raw, ["bébés-enfants"]),
    intro: "Cette page recense les rappels de produits destinés aux bébés et aux enfants : laits infantiles, petits pots, jouets, sièges auto, poussettes, puériculture. Les motifs les plus fréquents sont les contaminations bactériologiques sur les laits, les risques d'étouffement sur les jouets avec petites pièces ou aimants, et les défauts de sécurité sur les équipements de puériculture.",
    faq: [
      { q: "Mon enfant a utilisé ou consommé un produit rappelé, que faire ?", r: "Arrêtez immédiatement l'usage du produit. Pour un aliment rappelé (lait, petit pot), surveillez les symptômes et contactez votre médecin ou pharmacien si quelque chose vous inquiète. Rapportez le produit au magasin pour être remboursé." },
      { q: "Les jouets de Noël sont-ils particulièrement contrôlés ?", r: "Novembre et décembre concentrent une forte part des alertes jouets, parce que la DGCCRF intensifie les contrôles avant les fêtes. Les jouets vendus sur marketplaces (Temu, Shein, AliExpress) sont les plus souvent rappelés." },
      { q: "Comment être prévenu dès qu'un rappel concerne mon enfant ?", r: "L'application Veille Citoyenne envoie une notification dès qu'un produit du domaine « Bébé & enfant » est rappelé, en temps réel." },
    ],
    related: [
      { url: "/rappels-alimentaires/", titre: "Tous les rappels alimentaires", resume: "Pilier général" },
      { url: "/rappels-maison-hygiene-mode/", titre: "Rappels maison & hygiène", resume: "Y compris cosmétiques bébé" },
    ],
  },
  {
    key: "pilier-maison-hygiene-mode",
    slug: "/rappels-maison-hygiene-mode/",
    isPilier: true,
    silo: { label: "Rappels maison, hygiène & mode", slug: "/rappels-maison-hygiene-mode/", parentLabel: "Rappels maison, hygiène & mode", parentSlug: "/rappels-maison-hygiene-mode/" },
    sujet: "produits non alimentaires",
    titreSujet: "Rappels de produits non alimentaires",
    heroImageAlt: "Veille Citoyenne — Rappels maison, hygiène et mode",
    filtre: (a) => ["maison", "hygiene", "mode"].includes(a.domaine),
    intro: "Cette page recense les rappels de produits non alimentaires en cours en France : électroménager, cosmétiques, produits ménagers, vêtements, bijoux, articles de sport. Les motifs les plus fréquents sont les risques électriques (chauffages, chargeurs, friteuses), les substances chimiques non autorisées dans les cosmétiques et les détections de nickel ou plomb dans les bijoux et vêtements.",
    faq: [
      { q: "Comment vérifier si un produit non alimentaire est rappelé ?", r: "Consultez RappelConso ou cette page. Pour un vérification rapide par code-barres, l'application Veille Citoyenne vous donne la réponse en scannant l'étiquette du produit." },
      { q: "Les rappels Safety Gate européens sont-ils inclus ?", r: "RappelConso reprend les alertes européennes Safety Gate (RAPEX) quand le produit est distribué en France. Cette page montre donc aussi les produits signalés au niveau européen." },
      { q: "Je retourne un produit rappelé en magasin : remboursement garanti ?", r: "Oui. La procédure de remboursement est obligatoire pour le distributeur, même sans ticket de caisse dans la plupart des cas. Le fabricant peut vous demander simplement une photo du produit." },
    ],
    related: [
      { url: "/rappels-alimentaires/", titre: "Rappels alimentaires", resume: "Pilier général" },
      { url: "/rappels-bebe-enfant/", titre: "Rappels bébé & enfant", resume: "Y compris jouets" },
    ],
  },
  // --- 3 enseignes ---
  {
    key: "enseigne-leclerc",
    slug: "/rappels-alimentaires/leclerc/",
    isEnseigne: true,
    enseigne: "Leclerc",
    silo: { label: "Rappels alimentaires", slug: "/rappels-alimentaires/", parentLabel: "Rappels alimentaires", parentSlug: "/rappels-alimentaires/" },
    sujet: "produits chez Leclerc",
    titreSujet: "Rappels produits Leclerc",
    heroImageAlt: "Veille Citoyenne — Rappels produits chez Leclerc",
    filtre: (a) => contient(a.distributeurs_raw, ["leclerc"]),
    intro: "Cette page recense les produits rappelés vendus dans les magasins Leclerc, d'après les avis officiels publiés sur RappelConso. Leclerc est la première enseigne de grande distribution en France, ce qui la rend fréquemment présente dans les rappels alimentaires et non alimentaires. Chaque fiche indique le lot concerné, la marque, le motif et la conduite à tenir.",
    faq: [
      { q: "Comment me faire rembourser un produit rappelé chez Leclerc ?", r: "Rapportez le produit à l'accueil ou au comptoir du magasin où vous l'avez acheté, idéalement avec le ticket de caisse. Si vous ne l'avez pas, le magasin accepte le plus souvent une simple preuve d'achat (relevé bancaire). Le remboursement est obligatoire pour l'enseigne." },
      { q: "Est-ce que les rappels concernent aussi les drives Leclerc ?", r: "Oui. Les produits livrés via Leclerc Drive sont soumis aux mêmes procédures de rappel. Le magasin de retrait vous rembourse de la même manière." },
      { q: "Comment être prévenu des prochains rappels chez Leclerc ?", r: "L'application Veille Citoyenne vous alerte dès qu'un rappel concerne vos distributeurs habituels. Ajoutez Leclerc à votre liste pour être prévenu en temps réel." },
    ],
    related: [
      { url: "/rappels-alimentaires/carrefour/", titre: "Rappels chez Carrefour", resume: "Dernières alertes" },
      { url: "/rappels-alimentaires/lidl/", titre: "Rappels chez Lidl", resume: "Dernières alertes" },
      { url: "/rappels-alimentaires/", titre: "Tous les rappels alimentaires", resume: "Pilier général" },
    ],
  },
  {
    key: "enseigne-carrefour",
    slug: "/rappels-alimentaires/carrefour/",
    isEnseigne: true,
    enseigne: "Carrefour",
    silo: { label: "Rappels alimentaires", slug: "/rappels-alimentaires/", parentLabel: "Rappels alimentaires", parentSlug: "/rappels-alimentaires/" },
    sujet: "produits chez Carrefour",
    titreSujet: "Rappels produits Carrefour",
    heroImageAlt: "Veille Citoyenne — Rappels produits chez Carrefour",
    filtre: (a) => contient(a.distributeurs_raw, ["carrefour"]),
    intro: "Cette page recense les produits rappelés vendus dans les magasins Carrefour (hypermarchés, supermarchés, Carrefour Market, City, Express), d'après les avis officiels publiés sur RappelConso. Chaque fiche indique le lot concerné, la marque (produit distributeur ou marque tierce), le motif et la conduite à tenir.",
    faq: [
      { q: "Comment me faire rembourser un produit rappelé chez Carrefour ?", r: "Rapportez le produit à l'accueil du magasin où vous l'avez acheté. Le remboursement est obligatoire pour l'enseigne. Si vous n'avez plus le ticket, votre relevé bancaire ou votre carte de fidélité Carrefour sert de preuve d'achat." },
      { q: "Les rappels Carrefour concernent-ils aussi Market, City et Express ?", r: "Oui, tous les formats du groupe Carrefour sont concernés. Les rappels mentionnent généralement \"Carrefour\" sans préciser le format, ce qui couvre tous les types de magasins." },
      { q: "Comment être prévenu des prochains rappels chez Carrefour ?", r: "L'application Veille Citoyenne vous alerte en temps réel. Ajoutez Carrefour à votre liste de distributeurs suivis." },
    ],
    related: [
      { url: "/rappels-alimentaires/leclerc/", titre: "Rappels chez Leclerc", resume: "Dernières alertes" },
      { url: "/rappels-alimentaires/lidl/", titre: "Rappels chez Lidl", resume: "Dernières alertes" },
      { url: "/rappels-alimentaires/", titre: "Tous les rappels alimentaires", resume: "Pilier général" },
    ],
  },
  {
    key: "enseigne-lidl",
    slug: "/rappels-alimentaires/lidl/",
    isEnseigne: true,
    enseigne: "Lidl",
    silo: { label: "Rappels alimentaires", slug: "/rappels-alimentaires/", parentLabel: "Rappels alimentaires", parentSlug: "/rappels-alimentaires/" },
    sujet: "produits chez Lidl",
    titreSujet: "Rappels produits Lidl",
    heroImageAlt: "Veille Citoyenne — Rappels produits chez Lidl",
    filtre: (a) => contient(a.distributeurs_raw, ["lidl"]),
    intro: "Cette page recense les produits rappelés vendus dans les magasins Lidl France, d'après les avis officiels publiés sur RappelConso. Lidl commercialise beaucoup de produits sous marque de distributeur (Milbona, Chef Select, Deluxe, Vemondo), qui apparaissent fréquemment dans les rappels. Chaque fiche indique le lot, la marque et la conduite à tenir.",
    faq: [
      { q: "Comment me faire rembourser un produit rappelé chez Lidl ?", r: "Rapportez le produit à l'accueil d'un magasin Lidl. Le remboursement est obligatoire, avec ou sans ticket de caisse selon la politique du magasin. Lidl rembourse en liquide, par virement ou en bon d'achat selon le montant." },
      { q: "Les produits sous marques Lidl (Milbona, Chef Select, Deluxe, Vemondo, Pilos) sont-ils inclus ?", r: "Oui. Les rappels couvrent tous les produits distribués par Lidl, y compris ses marques distributeur. Elles sont souvent les plus concernées puisque Lidl en distribue le volume le plus important." },
      { q: "Comment être prévenu des prochains rappels chez Lidl ?", r: "L'application Veille Citoyenne vous alerte en temps réel. Ajoutez Lidl à votre liste de distributeurs suivis dans l'app." },
    ],
    related: [
      { url: "/rappels-alimentaires/leclerc/", titre: "Rappels chez Leclerc", resume: "Dernières alertes" },
      { url: "/rappels-alimentaires/carrefour/", titre: "Rappels chez Carrefour", resume: "Dernières alertes" },
      { url: "/rappels-alimentaires/", titre: "Tous les rappels alimentaires", resume: "Pilier général" },
    ],
  },
  // --- Page test de référence (déjà en place, régénérée à chaque run) ---
  {
    key: "type-fromages",
    slug: "/rappels-alimentaires/fromages/",
    isType: true,
    silo: { label: "Rappels alimentaires", slug: "/rappels-alimentaires/", parentLabel: "Rappels alimentaires", parentSlug: "/rappels-alimentaires/" },
    sujet: "fromages",
    titreSujet: "Rappels de fromages",
    heroImageAlt: "Veille Citoyenne — Rappels de fromages en cours",
    filtre: (a) => a.domaine === "alimentation" && (
      contient(a.sous_categorie, ["fromage"]) ||
      contient(a.produit, ["fromage", "reblochon", "camembert", "brie", "roquefort", "chèvre", "chevre", "mozzarella", "comté", "comte", "cantal", "gruyère", "gruyere", "emmental", "raclette", "tomme"])
    ),
    intro: "Cette page recense les rappels de fromages en cours en France, d'après les avis officiels publiés sur RappelConso. Les fromages au lait cru et à pâte molle sont les plus souvent concernés, en général pour une suspicion de Listeria, de salmonelle ou d'E. coli. Chaque fiche indique la marque, les lots, les dates et les magasins concernés.",
    faq: [
      { q: "J'ai acheté un fromage rappelé, que faire ?", r: "Ne le consommez pas. Rapportez-le au magasin où vous l'avez acheté pour être remboursé, ou jetez-le. Si vous en avez déjà mangé et que vous ne vous sentez pas bien, consultez un médecin en lui signalant cette consommation." },
      { q: "Pourquoi les fromages au lait cru sont-ils souvent rappelés ?", r: "Le lait cru n'est pas chauffé avant la fabrication. Les bactéries éventuellement présentes dans le lait ne sont donc pas éliminées, ce qui explique des contrôles plus fréquents et des rappels par précaution." },
      { q: "Comment être prévenu sans consulter cette page ?", r: "L'application Veille Citoyenne surveille les rappels à votre place et vous envoie une notification pour les catégories que vous avez choisies." },
    ],
    related: [
      { url: "/rappels-alimentaires/", titre: "Tous les rappels alimentaires", resume: "Pilier général" },
      { url: "/rappels-alimentaires/leclerc/", titre: "Rappels chez Leclerc", resume: "Dernières alertes" },
      { url: "/rappels-alimentaires/carrefour/", titre: "Rappels chez Carrefour", resume: "Dernières alertes" },
      { url: "/rappels-alimentaires/lidl/", titre: "Rappels chez Lidl", resume: "Dernières alertes" },
    ],
  },
];

export default SILOS;
