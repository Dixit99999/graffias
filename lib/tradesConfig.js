/**
 * Configuration centralisée des maquettes clients Graffias (13 métiers).
 * Source unique de vérité pour :
 * - POST /api/demos/create (normalisation du métier avant insert Supabase)
 * - GET /d/[slug] et GET /demo/[metier] (rendu SSR du template maître)
 */

export const DEFAULT_FALLBACK_TRADE = 'multiservices';

export const TRADES = {
  plombier: {
    slug: 'plombier',
    label: 'Plombier-Chauffagiste',
    defaultNom: 'Dupont Plomberie Chauffage',
    colors: {
      accent: '#ea580c',
      accentHover: '#c2410c',
      accentSoft: '#fff7ed',
      badgeText: '#fdba74',
    },
    badge: 'Artisan Plombier-Chauffagiste • {ville} et alentours',
    seoTitle: '{nom} — Plombier-Chauffagiste à {ville}',
    h1: '{nom} — Votre plombier-chauffagiste à {ville}',
    heroDesc:
      'Installation chauffage & pompe à chaleur, rénovation de salle de bain clé en main et dépannage rapide. Travail soigné, tarifs clairs et devis gratuit.',
    heroCtaSecondary: 'Demander un devis gratuit',
    trust: [
      {
        title: 'Assurance Décennale',
        text: 'Travaux garantis 10 ans pour une sérénité totale.',
      },
      {
        title: 'Devis clair & gratuit',
        text: 'Tarif détaillé avant intervention, zéro surprise.',
      },
      {
        title: 'Artisan local',
        text: 'Intervention rapide à {ville} et 30 km autour.',
      },
      {
        title: 'Matériel de marque',
        text: 'Atlantic, De Dietrich, Grohe, Frisquet, Daikin.',
      },
    ],
    servicesHeading: 'Nos prestations plomberie & chauffage',
    servicesSub:
      "Un seul interlocuteur de confiance pour vos projets de rénovation, d'installation ou de dépannage à {ville}.",
    services: [
      {
        tag: 'Haute performance',
        title: 'Chauffage & Pompes à Chaleur',
        desc: 'Installation et remplacement de chaudières (gaz, fioul, granulés), pompes à chaleur air/eau et chauffe-eau thermodynamiques.',
      },
      {
        tag: 'Sur mesure',
        title: 'Salle de Bain clé en main',
        desc: "Création et rénovation complète : douche à l'italienne, remplacement de baignoire, meuble vasque, WC suspendu et robinetterie.",
      },
      {
        tag: 'Intervention rapide',
        title: 'Dépannage & Recherche de fuite',
        desc: "Intervention rapide pour fuites d'eau, pannes de chauffage, chauffe-eau hors service, débouchage et remplacement d'éléments défectueux.",
      },
      {
        tag: 'Sécurité & économies',
        title: 'Entretien annuel & Désembouage',
        desc: "Entretien obligatoire de votre chaudière ou pompe à chaleur, détartrage et désembouage du circuit pour réduire vos factures d'énergie.",
      },
    ],
    reviews: [
      {
        text: 'Remplacement de notre ancienne chaudière par une pompe à chaleur. Travail hyper propre, délais respectés et explications claires. Je recommande {nom} sans hésiter.',
        author: 'Laurent M.',
        location: '{ville}',
      },
      {
        text: 'Intervention rapide pour une fuite sous évier un vendredi soir. Tarif annoncé avant travaux et aucune mauvaise surprise sur la facture. Très sérieux.',
        author: 'Sophie D.',
        location: 'Secteur {ville}',
      },
      {
        text: "Rénovation complète de notre salle de bain avec douche à l'italienne. Chantier laissé nickel chaque soir, finitions impeccables.",
        author: 'Marc & Céline B.',
        location: '{ville}',
      },
    ],
    contactHeading: "Besoin d'un devis à {ville} ?",
    contactZoneText:
      '{nom} intervient à {ville} et dans un rayon de 30 km pour tous vos travaux de chauffage, climatisation, salle de bain et plomberie.',
    contactSteps: [
      'Réponse rapide et visite sur place si nécessaire',
      'Devis détaillé, gratuit et sans engagement',
      'Intervention directe par votre artisan local',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Chauffage / Pompe à chaleur',
      'Rénovation de salle de bain',
      "Dépannage / Fuite d'eau",
      'Entretien chaudière',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  electricien: {
    slug: 'electricien',
    label: 'Électricien',
    defaultNom: 'Martin Électricité Générale',
    colors: {
      accent: '#2563eb',
      accentHover: '#1d4ed8',
      accentSoft: '#eff6ff',
      badgeText: '#93c5fd',
    },
    badge: 'Artisan Électricien Qualifié • {ville} et alentours',
    seoTitle: '{nom} — Électricien à {ville}',
    h1: '{nom} — Votre artisan électricien à {ville}',
    heroDesc:
      'Mise aux normes NF C 15-100, remplacement de tableau électrique, rénovation complète, éclairage LED, domotique et dépannage rapide. Devis clair et gratuit.',
    heroCtaSecondary: 'Demander un devis gratuit',
    trust: [
      {
        title: 'Assurance Décennale',
        text: 'Installations garanties 10 ans conformes NF C 15-100.',
      },
      {
        title: 'Devis clair & gratuit',
        text: 'Chiffrage précis avant travaux, aucune mauvaise surprise.',
      },
      {
        title: 'Artisan local',
        text: 'Intervention rapide à {ville} et 30 km autour.',
      },
      {
        title: 'Matériel professionnel',
        text: 'Legrand, Schneider Electric, Hager, Somfy.',
      },
    ],
    servicesHeading: "Nos prestations d'électricité générale",
    servicesSub:
      'Sécurité, confort et économies pour vos installations électriques en neuf comme en rénovation à {ville}.',
    services: [
      {
        tag: 'Sécurité habitat',
        title: 'Tableau Électrique & Mise aux Normes',
        desc: "Remplacement d'anciens tableaux à fusibles par un tableau moderne Legrand ou Schneider avec protection différentielle 30 mA.",
      },
      {
        tag: 'Intervention rapide',
        title: 'Dépannage & Recherche de Panne',
        desc: 'Diagnostic rapide sur coupure de courant, disjoncteur qui saute, court-circuit, prise défectueuse ou panne de chauffage électrique.',
      },
      {
        tag: 'Neuf & rénovation',
        title: 'Rénovation Électrique, LED & VMC',
        desc: 'Création de lignes dédiées (cuisine, électroménager), prises RJ45, éclairage spots LED basse consommation et VMC hygroréglable.',
      },
      {
        tag: 'Mobilité & confort',
        title: 'Borne de Recharge, Portail & Interphonie',
        desc: 'Pose de prise renforcée et borne de recharge véhicule électrique, motorisation de volets/portails et visiophone connecté.',
      },
    ],
    reviews: [
      {
        text: 'Remplacement complet de notre vieux tableau électrique. Tous les circuits ont été repérés et étiquetés proprement. Je recommande {nom} les yeux fermés.',
        author: 'Laurent G.',
        location: '{ville}',
      },
      {
        text: 'Intervention très rapide suite à notre différentiel qui sautait sans arrêt. Diagnostic précis, explications claires et tarif tout à fait honnête.',
        author: 'Céline D.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Création des prises pour notre nouvelle cuisine et pose de spots LED dans le séjour. Délais respectés et chantier rendu impeccable.',
        author: 'Marc & Julie P.',
        location: '{ville}',
      },
    ],
    contactHeading: "Besoin d'un devis électrique à {ville} ?",
    contactZoneText:
      "{nom} intervient à {ville} et dans un rayon de 30 km pour vos travaux de mise en sécurité, rénovation électrique, dépannage et bornes de recharge.",
    contactSteps: [
      'Diagnostic rapide sur place ou par téléphone',
      'Devis détaillé, gratuit et conforme NF C 15-100',
      'Travaux soignés par votre électricien local',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Tableau électrique / Mise aux normes',
      'Dépannage / Panne de courant',
      'Rénovation électrique complète',
      'Borne de recharge / Domotique',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  chauffagiste: {
    slug: 'chauffagiste',
    label: 'Chauffagiste & Climatisation',
    defaultNom: 'Confort Thermique & Clim',
    colors: {
      accent: '#0284c7',
      accentHover: '#0369a1',
      accentSoft: '#f0f9ff',
      badgeText: '#7dd3fc',
    },
    badge: 'Spécialiste Chauffage, PAC & Climatisation • {ville}',
    seoTitle: '{nom} — Chauffagiste & Climatisation à {ville}',
    h1: '{nom} — Chauffage, pompe à chaleur & clim à {ville}',
    heroDesc:
      "Installation de pompes à chaleur Air/Eau, climatisation réversible silencieuse, entretien annuel réglementaire et dépannage multi-marques. Bilan thermique gratuit.",
    heroCtaSecondary: 'Demander un bilan gratuit',
    trust: [
      {
        title: 'Assurance Décennale',
        text: 'Installations couvertes 10 ans & mise en service certifiée.',
      },
      {
        title: 'Bilan & devis gratuits',
        text: 'Dimensionnement thermique précis adapté à votre logement.',
      },
      {
        title: 'Spécialiste local',
        text: 'Intervention et suivi SAV à {ville} et 30 km autour.',
      },
      {
        title: 'Grandes marques',
        text: 'Daikin, Mitsubishi Electric, Atlantic, Hitachi, Bosch.',
      },
    ],
    servicesHeading: 'Nos solutions de chauffage & climatisation',
    servicesSub:
      "Confort hiver comme été et réduction durable de vos factures d'énergie à {ville} et ses environs.",
    services: [
      {
        tag: 'Confort 4 saisons',
        title: 'Climatisation Réversible (Chaud / Froid)',
        desc: 'Pose de systèmes muraux, consoles ou gainables silencieux pour chauffer économiquement en hiver et rafraîchir en été.',
      },
      {
        tag: 'Économies durables',
        title: 'Pompe à Chaleur Air/Eau & Thermodynamique',
        desc: 'Remplacement de chaudière fioul ou gaz par une pompe à chaleur haute performance raccordée sur vos radiateurs ou plancher chauffant.',
      },
      {
        tag: 'Suivi réglementaire',
        title: 'Entretien Annuel & Désinfection',
        desc: "Nettoyage complet des unités, vérification d'étanchéité du circuit, réglages de rendement et attestation officielle d'entretien.",
      },
      {
        tag: 'SAV réactif',
        title: 'Dépannage Chauffage & Climatisation',
        desc: 'Diagnostic de panne, remplacement de pièces, pompe de relevage ou remise en route rapide de votre installation.',
      },
    ],
    reviews: [
      {
        text: "Installation d'une climatisation réversible dans le séjour et les chambres par {nom}. Pose très discrète sans goulotte apparente et appareil ultra silencieux.",
        author: 'Patrick & Nadine F.',
        location: '{ville}',
      },
      {
        text: 'Remplacement de notre vieille chaudière par une pompe à chaleur Air/Eau. Très bons conseils sur le dimensionnement et vraies économies dès le premier hiver.',
        author: 'Guillaume V.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Entretien annuel réalisé avec beaucoup de sérieux : démontage, nettoyage complet et contrôle minutieux. Artisan ponctuel et professionnel.',
        author: 'Valérie S.',
        location: '{ville}',
      },
    ],
    contactHeading: "Projet chauffage ou climatisation à {ville} ?",
    contactZoneText:
      "{nom} intervient à {ville} et dans un rayon de 30 km pour l'installation, l'entretien annuel et le dépannage de vos pompes à chaleur et climatisations.",
    contactSteps: [
      'Visite technique et bilan thermique à domicile',
      'Devis détaillé, gratuit et sans engagement',
      'Pose soignée, mise en service et suivi annuel',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Climatisation réversible',
      'Pompe à chaleur Air/Eau',
      'Entretien annuel PAC / Chaudière',
      'Dépannage chauffage ou clim',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  peintre: {
    slug: 'peintre',
    label: 'Peintre en Bâtiment',
    defaultNom: 'Atelier Couleurs & Finitions',
    colors: {
      accent: '#0d9488',
      accentHover: '#0f766e',
      accentSoft: '#f0fdfa',
      badgeText: '#5eead4',
    },
    badge: 'Artisan Peintre & Façadier • {ville} et alentours',
    seoTitle: '{nom} — Peintre en Bâtiment à {ville}',
    h1: '{nom} — Votre artisan peintre & façadier à {ville}',
    heroDesc:
      'Peinture intérieure soignée, préparation complète des supports, remise en état après dégât des eaux, ravalement de façade et pose de sols souples ou parquets.',
    heroCtaSecondary: 'Demander un devis gratuit',
    trust: [
      {
        title: 'Assurance Décennale',
        text: 'Travaux intérieurs et façades couverts pendant 10 ans.',
      },
      {
        title: 'Chantier protégé',
        text: 'Bâchage intégral des meubles & ponçage sans poussière.',
      },
      {
        title: 'Artisan local',
        text: 'Déplacement et devis gratuits à {ville} et 30 km autour.',
      },
      {
        title: 'Peintures pro A+',
        text: 'Seigneurie Gauthier, Tollens, Zolpan, Unikalo.',
      },
    ],
    servicesHeading: 'Nos prestations peinture, façade & sols',
    servicesSub:
      'Des préparations minutieuses et des finitions durables pour valoriser votre maison ou vos locaux à {ville}.',
    services: [
      {
        tag: 'Haute finition',
        title: 'Peinture Intérieure & Enduits Lisses',
        desc: 'Protection intégrale, rebouchage, ratissage enduit, ponçage aspiré et application de peintures professionnelles mates, velours ou satinées.',
      },
      {
        tag: 'Protection durable',
        title: 'Ravalement & Peinture de Façade',
        desc: 'Nettoyage, réparation des microfissures, sous-couche fixatrice et peinture extérieure microporeuse haute résistance aux intempéries.',
      },
      {
        tag: 'Agrément sinistre',
        title: 'Remise en État après Dégât des Eaux',
        desc: 'Traitement anti-auréoles, reprise des plafonds et cloisons endommagés, avec devis détaillé conforme aux attentes de votre assurance.',
      },
      {
        tag: 'Décoration complète',
        title: 'Revêtements de Sols, Parquets & Papiers Peints',
        desc: 'Ragréage, pose de parquet flottant, lames PVC clipsables grand passage, toile de verre et papiers peints décoratifs.',
      },
    ],
    reviews: [
      {
        text: 'Un travail de préparation remarquable par {nom} ! Les murs anciens sont redevenus parfaitement lisses et aucune trace de peinture au sol.',
        author: 'Isabelle R.',
        location: '{ville}',
      },
      {
        text: 'Ravalement complet de notre façade et mise en peinture des volets. Très bons conseils sur le choix des teintes et délais parfaitement tenus.',
        author: 'Stéphane D.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Réfection du plafond et du séjour après un dégât des eaux. Devis rapide pour notre assurance et rendu impeccable.',
        author: 'Camille L.',
        location: '{ville}',
      },
    ],
    contactHeading: "Besoin d'un devis peinture à {ville} ?",
    contactZoneText:
      '{nom} intervient à {ville} et dans un rayon de 30 km pour vos travaux de peinture intérieure, décoration, ravalement de façade et revêtements de sols.',
    contactSteps: [
      'Visite sur place, métrés précis et conseils teintes',
      'Devis détaillé, gratuit et sans engagement',
      'Protection complète des lieux et finitions soignées',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Peinture intérieure / Rénovation',
      'Ravalement / Peinture de façade',
      'Suite dégât des eaux / Assurance',
      'Pose de parquet / Sol souple',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  couvreur: {
    slug: 'couvreur',
    label: 'Couvreur-Zingueur',
    defaultNom: 'Toitures & Zinguerie Tradition',
    colors: {
      accent: '#b45309',
      accentHover: '#92400e',
      accentSoft: '#fffbeb',
      badgeText: '#fcd34d',
    },
    badge: 'Artisan Couvreur-Zingueur • {ville} et alentours',
    seoTitle: '{nom} — Couvreur-Zingueur à {ville}',
    h1: '{nom} — Votre artisan couvreur-zingueur à {ville}',
    heroDesc:
      'Réparation de fuite toiture, réfection complète en tuiles ou ardoises, zinguerie sur mesure, pose de Velux et entretien démoussage hydrofuge. Diagnostic gratuit.',
    heroCtaSecondary: 'Demander un contrôle gratuit',
    trust: [
      {
        title: 'Assurance Décennale',
        text: 'Couverture, étanchéité et zinguerie garanties 10 ans.',
      },
      {
        title: 'Diagnostic gratuit',
        text: 'Inspection toiture avec photos avant/après fournies.',
      },
      {
        title: 'Artisan local',
        text: 'Mise hors d’eau et chantiers à {ville} et 30 km autour.',
      },
      {
        title: 'Matériaux durables',
        text: 'Terreal, Edilians, VMZINC, Velux, Isover.',
      },
    ],
    servicesHeading: 'Nos travaux de couverture & zinguerie',
    servicesSub:
      'Protégez durablement votre habitation contre les infiltrations et valorisez votre patrimoine à {ville}.',
    services: [
      {
        tag: 'Urgence fuite',
        title: 'Recherche de Fuite & Réparation Toiture',
        desc: 'Remplacement de tuiles ou ardoises déplacées, reprise de faîtage, solins de cheminée et mise hors d’eau rapide après intempéries.',
      },
      {
        tag: 'Garantie 10 ans',
        title: 'Réfection Complète de Toiture',
        desc: 'Rénovation intégrale de couverture (tuiles, ardoises, bac acier), écran sous-toiture respirant HPV, liteaunage et traitement des bois.',
      },
      {
        tag: 'Sur mesure',
        title: 'Zinguerie, Gouttières & Fenêtres Velux',
        desc: 'Pose et remplacement de gouttières zinc, alu ou PVC, chéneaux, habillage de bandeaux et création de fenêtres de toit Velux.',
      },
      {
        tag: 'Entretien doux',
        title: 'Nettoyage & Démoussage Hydrofuge',
        desc: 'Démoussage basse pression sans agresser les tuiles, traitement fongicide professionnel et application d’hydrofuge protecteur.',
      },
    ],
    reviews: [
      {
        text: 'Très réactif après les fortes pluies. {nom} nous a montré les photos avant et après réparation sur le toit en toute transparence. Travail sérieux.',
        author: 'Philippe M.',
        location: '{ville}',
      },
      {
        text: 'Démoussage complet de notre toiture et remplacement des gouttières en zinc. Équipe ponctuelle et abords de la maison laissés impeccables.',
        author: 'Françoise & Alain R.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Pose de deux fenêtres Velux avec volets solaires dans nos combles. Étanchéité parfaite et finitions très propres.',
        author: 'David T.',
        location: '{ville}',
      },
    ],
    contactHeading: "Besoin d'un couvreur à {ville} ?",
    contactZoneText:
      '{nom} intervient à {ville} et dans un rayon de 30 km pour toute réparation de fuite, rénovation de toiture, zinguerie, pose de Velux et entretien.',
    contactSteps: [
      'Inspection de votre toiture avec appui photo',
      'Devis détaillé, gratuit et attestation décennale',
      'Intervention soignée par votre couvreur local',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Fuite toiture / Réparation urgente',
      'Rénovation complète de couverture',
      'Gouttières / Zinguerie / Velux',
      'Nettoyage & démoussage toiture',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  menuisier: {
    slug: 'menuisier',
    label: 'Menuisier',
    defaultNom: 'Menuiserie Bois & Alu',
    colors: {
      accent: '#92400e',
      accentHover: '#78350f',
      accentSoft: '#fef3c7',
      badgeText: '#fde68a',
    },
    badge: 'Artisan Menuisier Sur-Mesure • {ville} et alentours',
    seoTitle: '{nom} — Menuisier à {ville}',
    h1: '{nom} — Votre artisan menuisier à {ville}',
    heroDesc:
      "Pose de fenêtres Alu/PVC/Bois, portes d'entrée, volets roulants, portails, terrasses bois et agencements intérieurs sur mesure. Prise de cotes et devis gratuits.",
    heroCtaSecondary: 'Demander un devis gratuit',
    trust: [
      {
        title: 'Assurance Décennale',
        text: 'Pose soignée dans les règles de l’art garantie 10 ans.',
      },
      {
        title: 'Prise de cotes gratuite',
        text: 'Étude personnalisée à domicile et devis détaillé.',
      },
      {
        title: 'Artisan local',
        text: 'Pose et réglages SAV assurés à {ville} et 30 km autour.',
      },
      {
        title: 'Qualité & isolation',
        text: 'Menuiseries haute performance thermique & acoustique.',
      },
    ],
    servicesHeading: 'Nos réalisations de menuiserie intérieure & extérieure',
    servicesSub:
      'Isolation, sécurité et esthétique sur mesure pour valoriser durablement votre logement à {ville}.',
    services: [
      {
        tag: 'Isolation thermique',
        title: 'Fenêtres, Baies Vitrées & Portes d’Entrée',
        desc: 'Fourniture et pose en rénovation ou dépose totale de menuiseries Aluminium, PVC ou Bois double et triple vitrage.',
      },
      {
        tag: 'Confort & sécurité',
        title: 'Volets Roulants, Portails & Portes de Garage',
        desc: 'Installation et motorisation de volets roulants électriques ou solaires, volets battants, portails alu et portes sectionnelles.',
      },
      {
        tag: 'Sur mesure',
        title: 'Dressings, Escaliers & Agencement Intérieur',
        desc: 'Conception de placards sous pente, bibliothèques, verrières, portes intérieures et pose de parquets massifs ou contrecollés.',
      },
      {
        tag: 'Extérieur',
        title: 'Terrasses Bois, Pergolas & Carports',
        desc: 'Création de terrasses en bois naturel ou composite durable pour profiter pleinement de votre jardin.',
      },
    ],
    reviews: [
      {
        text: 'Remplacement de toutes nos fenêtres et de la porte d’entrée par {nom}. Pose impeccable sans abîmer nos murs intérieurs, on sent tout de suite la différence d’isolation.',
        author: 'Nicolas & Sarah H.',
        location: '{ville}',
      },
      {
        text: 'Création d’un grand dressing sur mesure sous combles. Ajustements au millimètre, finitions superbes et artisan très à l’écoute.',
        author: 'Bernard C.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Installation de volets roulants solaires sur toute la maison. Rapide, propre, aucun câble visible et fonctionnement très silencieux.',
        author: 'Valérie M.',
        location: '{ville}',
      },
    ],
    contactHeading: "Projet de menuiserie à {ville} ?",
    contactZoneText:
      '{nom} intervient à {ville} et dans un rayon de 30 km pour vos fenêtres, volets, fermetures, terrasses bois et aménagements intérieurs sur mesure.',
    contactSteps: [
      'Visite conseil et prise de mesures au laser',
      'Devis gratuit, clair et adapté à votre budget',
      'Pose soignée et suivi SAV de proximité',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      "Fenêtres / Baies / Porte d'entrée",
      'Volets roulants / Portail / Garage',
      'Dressing / Parquet / Agencement',
      'Terrasse bois / Extérieur',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  macon: {
    slug: 'macon',
    label: 'Maçonnerie Générale',
    defaultNom: 'Bâti & Maçonnerie Locale',
    colors: {
      accent: '#c2410c',
      accentHover: '#9a3412',
      accentSoft: '#fff7ed',
      badgeText: '#fdba74',
    },
    badge: 'Artisan Maçon Neuf & Rénovation • {ville} et alentours',
    seoTitle: '{nom} — Maçonnerie Générale à {ville}',
    h1: '{nom} — Votre artisan maçon à {ville}',
    heroDesc:
      'Ouverture de mur porteur, extension de maison, dalle béton, terrasse, muret de clôture et rénovation de la pierre. Ouvrages durables couverts par garantie décennale.',
    heroCtaSecondary: 'Demander un devis gratuit',
    trust: [
      {
        title: 'Assurance Décennale',
        text: 'Gros œuvre et structure garantis 10 ans normes DTU.',
      },
      {
        title: 'Étude & devis gratuits',
        text: 'Visite sur place et chiffrage détaillé sans surprise.',
      },
      {
        title: 'Artisan local',
        text: 'Chantiers suivis de A à Z à {ville} et 30 km autour.',
      },
      {
        title: 'Neuf & bâti ancien',
        text: 'Béton armé, brique, parpaing, pierre et enduit chaux.',
      },
    ],
    servicesHeading: 'Nos travaux de maçonnerie générale & rénovation',
    servicesSub:
      'Solidité, précision et respect des règles de l’art pour tous vos projets intérieurs et extérieurs à {ville}.',
    services: [
      {
        tag: 'Structure & rénovation',
        title: 'Ouverture de Mur Porteur & Pose IPN',
        desc: 'Étayage sécurisé, création d’ouverture sur mur en pierre, brique ou parpaing et scellement de poutrelle métallique IPN / HEA.',
      },
      {
        tag: 'Aménagement extérieur',
        title: 'Dalles Béton, Terrasses & Allées',
        desc: 'Terrassement, ferraillage et coulage de dalle béton pour terrasse, garage, abri de jardin, plage de piscine ou cour.',
      },
      {
        tag: 'Agrandissement',
        title: 'Extensions, Murs de Clôture & Piliers',
        desc: 'Élévation de murs, agrandissement de maison, création de garage, muret périphérique enduit et seuil de portail.',
      },
      {
        tag: 'Savoir-faire traditionnel',
        title: 'Rénovation Pierre & Jointoiement Chaux',
        desc: 'Piquage, rejointoiement de murs en pierre à la chaux naturelle, reprise de façades anciennes et assainissement des soubassements.',
      },
    ],
    reviews: [
      {
        text: 'Ouverture d’un mur porteur entre la cuisine et le salon réalisée par {nom}. Étayage impeccable, chantier bien protégé et résultat parfait.',
        author: 'Jean-Paul & Martine B.',
        location: '{ville}',
      },
      {
        text: 'Coulage d’une terrasse béton de 45 m² et création du muret de clôture. Artisan ponctuel, de bon conseil et finitions très propres.',
        author: 'Olivier K.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Magnifique travail de rejointoiement à la chaux sur notre grange en pierre. Le cachet de l’ancien a été pleinement respecté.',
        author: 'Hélène S.',
        location: '{ville}',
      },
    ],
    contactHeading: "Travaux de maçonnerie à {ville} ?",
    contactZoneText:
      '{nom} intervient à {ville} et dans un rayon de 30 km pour vos travaux de gros œuvre, ouvertures de murs porteurs, dalles, extensions et rénovation pierre.',
    contactSteps: [
      'Visite technique gratuite sur votre chantier',
      'Devis clair et détaillé avec garantie décennale',
      'Réalisation soignée dans le respect des délais',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Ouverture mur porteur / Rénovation',
      'Dalle béton / Terrasse extérieure',
      'Extension / Garage / Gros œuvre',
      'Mur de clôture / Rénovation pierre',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  carreleur: {
    slug: 'carreleur',
    label: 'Carreleur',
    defaultNom: 'Atelier Carrelage & Création',
    colors: {
      accent: '#0369a1',
      accentHover: '#075985',
      accentSoft: '#f0f9ff',
      badgeText: '#7dd3fc',
    },
    badge: 'Artisan Carreleur-Mosaïste • {ville} et alentours',
    seoTitle: '{nom} — Carreleur à {ville}',
    h1: '{nom} — Votre artisan carreleur à {ville}',
    heroDesc:
      "Pose de carrelage grand format, faïence murale, création de douche à l'italienne étanche, chape, ragréage et terrasses extérieures. Alignement et finitions soignées.",
    heroCtaSecondary: 'Demander un devis gratuit',
    trust: [
      {
        title: 'Assurance Décennale',
        text: 'Étanchéité SPEC et pose garanties pendant 10 ans.',
      },
      {
        title: 'Devis gratuit 48h',
        text: 'Prise de mesures sur place et conseils calepinage.',
      },
      {
        title: 'Artisan local',
        text: 'Interventions en neuf et rénovation à {ville} et 30 km.',
      },
      {
        title: 'Tous formats',
        text: 'Grès cérame, grands formats, imitation parquet, pierre.',
      },
    ],
    servicesHeading: 'Nos prestations de carrelage & faïence',
    servicesSub:
      'Une préparation plane des supports et des joints réguliers pour sublimer vos pièces de vie et salles d’eau à {ville}.',
    services: [
      {
        tag: 'Précision laser',
        title: 'Carrelage Intérieur & Grands Formats',
        desc: 'Pose collée double encollage de grès cérame (60x60, 80x80, 120x120), carreaux imitation bois ou pierre naturelle et plinthes assorties.',
      },
      {
        tag: 'Étanchéité garantie',
        title: "Salle de Bain & Douche à l'Italienne",
        desc: 'Système d’étanchéité sous carrelage (SPEC), receveur à carreler avec pente intégrée, faïence toute hauteur et niches murales.',
      },
      {
        tag: 'Extérieur durable',
        title: 'Terrasses, Plages de Piscine & Escaliers',
        desc: 'Pose de dalles antidérapantes sur plots ou collées sur dalle béton, margelles et nez de marche résistants au gel.',
      },
      {
        tag: 'Supports parfaits',
        title: 'Ragréage, Chape & Dépose Ancien Sol',
        desc: 'Dépose d’ancien carrelage, remise à niveau par ragréage fibré ou chape fluide, compatible plancher chauffant.',
      },
    ],
    reviews: [
      {
        text: 'Pose de carrelage grand format 80x80 dans toute notre pièce de vie par {nom}. Planéité parfaite, joints ultra fins et chantier très propre.',
        author: 'Thomas & Julie V.',
        location: '{ville}',
      },
      {
        text: "Création complète de notre douche à l'italienne avec faïence murale. Les découpes autour des niches et robinets sont d'une grande précision.",
        author: 'Sandrine P.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Terrasse extérieure carrelée sur plots réalisée dans les délais annoncés. Artisan sérieux, minutieux et de très bon conseil.',
        author: 'Éric M.',
        location: '{ville}',
      },
    ],
    contactHeading: "Projet carrelage à {ville} ?",
    contactZoneText:
      "{nom} intervient à {ville} et dans un rayon de 30 km pour vos travaux de carrelage intérieur, faïence de salle de bain, douches à l'italienne et terrasses.",
    contactSteps: [
      'Visite sur place, métrés et conseils esthétiques',
      'Devis détaillé, gratuit et sans engagement',
      'Préparation rigoureuse des sols et pose soignée',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Carrelage intérieur / Pièce de vie',
      "Salle de bain / Douche à l'italienne",
      'Terrasse extérieure / Piscine',
      'Ragréage / Rénovation ancien sol',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  plaquiste: {
    slug: 'plaquiste',
    label: 'Plaquiste & Isolation',
    defaultNom: 'Plâtrerie & Isolation Habitat',
    colors: {
      accent: '#059669',
      accentHover: '#047857',
      accentSoft: '#ecfdf5',
      badgeText: '#6ee7b7',
    },
    badge: 'Artisan Plaquiste & Isolation • {ville} et alentours',
    seoTitle: '{nom} — Plaquiste & Isolation à {ville}',
    h1: '{nom} — Votre artisan plaquiste & isolation à {ville}',
    heroDesc:
      'Cloisons sèches, doublages thermiques et phoniques, faux plafonds, aménagement complet de combles et bandes à joints prêtes à peindre. Devis gratuit.',
    heroCtaSecondary: 'Demander un devis gratuit',
    trust: [
      {
        title: 'Assurance Décennale',
        text: 'Plâtrerie sèche et isolation couvertes pendant 10 ans.',
      },
      {
        title: 'Bandes impeccables',
        text: 'Joints soignés prêts à recevoir vos peintures.',
      },
      {
        title: 'Artisan local',
        text: 'Chantiers neufs et rénovations à {ville} et 30 km.',
      },
      {
        title: 'Confort thermique',
        text: 'Placo, Isover, Knauf, Rockwool haute performance.',
      },
    ],
    servicesHeading: 'Nos travaux de plâtrerie sèche & isolation',
    servicesSub:
      'Redistribuez vos volumes, gagnez en confort thermique et réduisez vos nuisances sonores à {ville}.',
    services: [
      {
        tag: 'Agencement intérieur',
        title: 'Cloisons Placo, Portes à Galandage & Volumes',
        desc: 'Création et modification de pièces, pose de plaques hydrofuges (salle de bain) ou phoniques et intégration de châssis à galandage.',
      },
      {
        tag: 'Économies chauffage',
        title: 'Isolation Thermique & Phonique des Murs',
        desc: 'Doublage sur ossature métallique en laine de verre, laine de roche ou biosourcé avec membrane pare-vapeur continue.',
      },
      {
        tag: 'Gain de surface',
        title: 'Aménagement de Combles & Rampants',
        desc: 'Isolation haute performance sous toiture, habillage complet des rampants et création de chambres ou bureau lumineux.',
      },
      {
        tag: 'Finitions nettes',
        title: 'Faux Plafonds & Bandes à Joints',
        desc: 'Plafonds suspendus pour passage de gaines et spots LED, rattrapage de niveaux et réalisation soignée des bandes à joints.',
      },
    ],
    reviews: [
      {
        text: 'Aménagement complet de nos combles réalisé par {nom} (isolation + placo + bandes). Notre peintre nous a même félicités pour la qualité des joints !',
        author: 'Romain & Chloé G.',
        location: '{ville}',
      },
      {
        text: 'Création de deux chambres avec cloisons phoniques et portes à galandage. Travail droit, propre et réalisé pile dans le planning prévu.',
        author: 'Fabien L.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Faux plafond isolé dans tout le rez-de-chaussée d’une maison ancienne. Énorme gain de chaleur cet hiver et chantier très sérieux.',
        author: 'Nadine B.',
        location: '{ville}',
      },
    ],
    contactHeading: "Travaux de placo ou d'isolation à {ville} ?",
    contactZoneText:
      "{nom} intervient à {ville} et dans un rayon de 30 km pour vos cloisons, faux plafonds, aménagements de combles et travaux d'isolation intérieure.",
    contactSteps: [
      'Visite sur place et étude de vos plans ou volumes',
      'Devis détaillé, gratuit et sans engagement',
      'Pose rigoureuse et bandes prêtes à peindre',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Cloisons / Création de pièces',
      'Isolation thermique ou phonique',
      'Aménagement de combles',
      'Faux plafond / Bandes à joints',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  paysagiste: {
    slug: 'paysagiste',
    label: 'Paysagiste',
    defaultNom: 'Jardins & Espaces Verts',
    colors: {
      accent: '#16a34a',
      accentHover: '#15803d',
      accentSoft: '#f0fdf4',
      badgeText: '#86efac',
    },
    badge: 'Artisan Paysagiste & Jardins • {ville} et alentours',
    seoTitle: '{nom} — Paysagiste à {ville}',
    h1: '{nom} — Votre artisan paysagiste à {ville}',
    heroDesc:
      'Création de jardins, taille de haies, élagage sécurisé, pose de clôtures rigides, engazonnement et entretien régulier avec évacuation complète des déchets verts.',
    heroCtaSecondary: 'Demander un devis gratuit',
    trust: [
      {
        title: 'Assurance RC Pro',
        text: 'Interventions couvertes et travail en toute sécurité.',
      },
      {
        title: 'Déchets évacués',
        text: 'Nettoyage complet et évacuation des végétaux inclus.',
      },
      {
        title: 'Paysagiste local',
        text: 'Intervention rapide à {ville} et 30 km autour.',
      },
      {
        title: 'Devis gratuit 48h',
        text: 'Intervention ponctuelle ou contrat d’entretien annuel.',
      },
    ],
    servicesHeading: "Nos prestations d'entretien & création paysagère",
    servicesSub:
      'Profitez d’un extérieur soigné toute l’année grâce à un professionnel équipé et autonome à {ville}.',
    services: [
      {
        tag: 'Jardin impeccable',
        title: 'Taille de Haies, Tonte & Remise au Propre',
        desc: 'Taille soignée de haies toutes hauteurs, tonte, débroussaillage de terrains, ramassage des feuilles et évacuation intégrale.',
      },
      {
        tag: 'Sécurité',
        title: 'Élagage, Étêtage & Abattage Délicat',
        desc: 'Taille raisonnée de vos arbres, démontage sécurisé près des habitations ou clôtures, broyage et rognage de souches.',
      },
      {
        tag: 'Délimitation durable',
        title: 'Clôtures Rigides, Brise-Vue & Terrasses',
        desc: 'Pose scellée de panneaux rigides avec soubassement béton, occultants, portillons et aménagements d’accès.',
      },
      {
        tag: 'Sur mesure',
        title: 'Création de Jardins, Massifs & Gazon',
        desc: 'Engazonnement en semis ou rouleaux, massifs minéraux faciles à entretenir, bordures, plantations et arrosage.',
      },
    ],
    reviews: [
      {
        text: 'Taille de 60 mètres de haies hautes réalisée par {nom}. Alignement impeccable et pas une seule branche laissée sur la pelouse au départ !',
        author: 'Chantal & Gérard D.',
        location: '{ville}',
      },
      {
        text: 'Pose d’une clôture rigide anthracite avec soubassement béton. Travail solide, propre et équipe très ponctuelle.',
        author: 'Julien M.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Création de massifs minéraux et engazonnement devant la maison. De super idées pour avoir un beau jardin avec peu d’entretien.',
        author: 'Anne-Sophie B.',
        location: '{ville}',
      },
    ],
    contactHeading: "Besoin d'un paysagiste à {ville} ?",
    contactZoneText:
      '{nom} intervient à {ville} et dans un rayon de 30 km pour la création de jardins, la taille de haies, l’élagage, la pose de clôtures et l’entretien.',
    contactSteps: [
      'Visite gratuite de votre jardin ou terrain',
      'Devis clair avec évacuation des végétaux incluse',
      'Intervention soignée avec matériel professionnel',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Taille de haies / Entretien jardin',
      'Élagage / Abattage / Débroussaillage',
      'Pose de clôture / Brise-vue',
      'Création paysagère / Gazon / Massifs',
      'Autre demande',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },

  garage: {
    slug: 'garage',
    label: 'Garage Automobile',
    defaultNom: 'Garage Auto Conseil',
    colors: {
      accent: '#1d4ed8',
      accentHover: '#1e40af',
      accentSoft: '#eff6ff',
      badgeText: '#93c5fd',
    },
    badge: 'Garage Automobile Multimarques • {ville}',
    seoTitle: '{nom} — Garage Automobile à {ville}',
    h1: '{nom} — Votre garage automobile de confiance à {ville}',
    heroDesc:
      'Révision constructeur, diagnostic électronique, freinage, pneumatiques, embrayage, distribution et climatisation toutes marques. Devis clair validé avant chaque réparation.',
    heroCtaSecondary: 'Demander un devis / RDV',
    trust: [
      {
        title: 'Garantie préservée',
        text: 'Entretien conforme au carnet constructeur toutes marques.',
      },
      {
        title: 'Devis avant travaux',
        text: 'Aucune pièce remplacée sans votre accord préalable.',
      },
      {
        title: 'Atelier à {ville}',
        text: 'Accueil de proximité, conseils clairs et prise en charge rapide.',
      },
      {
        title: 'Pièces certifiées',
        text: 'Bosch, Valeo, Michelin, Continental, Brembo, Luk.',
      },
    ],
    servicesHeading: 'Entretien & mécanique automobile toutes marques',
    servicesSub:
      'Un atelier équipé pour entretenir et réparer votre véhicule en toute transparence à {ville}.',
    services: [
      {
        tag: 'Garantie constructeur',
        title: 'Révision, Vidange & Entretien Courant',
        desc: 'Vidange huile homologuée, remplacement des filtres, mise à niveau des fluides, contrôle sécurité et remise à zéro du témoin.',
      },
      {
        tag: 'Sécurité route',
        title: 'Freinage, Pneumatiques & Amortisseurs',
        desc: 'Remplacement de plaquettes et disques de frein, montage et équilibrage de pneus, géométrie / parallélisme et trains roulants.',
      },
      {
        tag: 'Mécanique lourde',
        title: 'Distribution, Embrayage & Moteur',
        desc: 'Kit courroie de distribution et pompe à eau, embrayage, volant moteur, alternateur, démarreur et système de refroidissement.',
      },
      {
        tag: 'Valise multimarques',
        title: 'Diagnostic Électronique, Clim & Pré-Contrôle',
        desc: 'Lecture et recherche de panne voyant moteur, recharge climatisation et vérification pré-contrôle technique.',
      },
    ],
    reviews: [
      {
        text: 'Enfin un garagiste honnête et transparent ! {nom} m’a expliqué clairement les réparations urgentes et celles qui pouvaient attendre. Tarif respecté au centime.',
        author: 'Sébastien R.',
        location: '{ville}',
      },
      {
        text: 'Remplacement du kit distribution et révision complète. Voiture rendue à l’heure prévue et accueil très professionnel à l’atelier.',
        author: 'Claire M.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Prise en charge rapide suite à un voyant moteur avant un départ en vacances. Diagnostic précis et réparation efficace sans pousser à la dépense.',
        author: 'Karim B.',
        location: '{ville}',
      },
    ],
    contactHeading: 'Prendre rendez-vous au garage à {ville}',
    contactZoneText:
      "{nom} vous accueille dans son atelier à {ville} pour l'entretien courant, le diagnostic électronique et toutes les réparations mécaniques de votre véhicule.",
    contactSteps: [
      'Décrivez votre besoin ou appelez directement l’atelier',
      'Devis clair annoncé et validé avant toute intervention',
      'Réparation soignée et restitution rapide de votre véhicule',
    ],
    selectLabel: "Type d'intervention",
    selectOptions: [
      'Révision / Vidange / Entretien',
      'Freins / Pneus / Amortisseurs',
      'Diagnostic panne / Voyant allumé',
      'Distribution / Embrayage / Mécanique',
      'Climatisation / Autre demande',
    ],
    submitLabel: 'Demander un rendez-vous',
  },

  restaurant: {
    slug: 'restaurant',
    label: 'Restaurant',
    defaultNom: 'Le Bistrot des Halles',
    colors: {
      accent: '#b91c1c',
      accentHover: '#991b1b',
      accentSoft: '#fef2f2',
      badgeText: '#fca5a5',
    },
    badge: 'Cuisine Maison & Produits Frais • {ville}',
    seoTitle: '{nom} — Restaurant à {ville}',
    h1: '{nom} — Cuisine maison & table conviviale à {ville}',
    heroDesc:
      'Plats préparés sur place à partir de produits frais et de saison, formules du midi, carte gourmande du soir et accueil chaleureux au cœur de {ville}.',
    heroCtaSecondary: 'Réserver une table',
    trust: [
      {
        title: 'Cuisine fait maison',
        text: 'Recettes préparées chaque jour avec des produits frais.',
      },
      {
        title: 'Produits de saison',
        text: 'Sélection soignée auprès de producteurs de qualité.',
      },
      {
        title: 'Au cœur de {ville}',
        text: 'Salle conviviale, accueil souriant midi et soir.',
      },
      {
        title: 'Réservation rapide',
        text: 'En couple, en famille, entre collègues ou en groupe.',
      },
    ],
    servicesHeading: 'Notre cuisine & nos moments gourmands',
    servicesSub:
      'Une carte sincère et généreuse pensée pour vos déjeuners rapides comme vos dîners conviviaux à {ville}.',
    services: [
      {
        tag: 'Du mardi au vendredi',
        title: 'Formule du Midi & Plat du Jour',
        desc: 'Une ardoise renouvelée régulièrement avec des plats savoureux et un service efficace adapté à votre pause déjeuner.',
      },
      {
        tag: 'Fait maison',
        title: 'Spécialités à la Carte & Desserts Maison',
        desc: 'Pièces choisies, cuissons maîtrisées, plats végétariens de saison et desserts gourmands préparés en cuisine.',
      },
      {
        tag: 'Convivialité',
        title: 'Planches à Partager & Sélection de Vins',
        desc: 'Assiettes apéritives généreuses, vins de vignerons au verre ou à la bouteille et boissons artisanales.',
      },
      {
        tag: 'Sur mesure',
        title: 'Repas de Groupe, Anniversaires & À Emporter',
        desc: 'Menus dédiés pour vos événements familiaux ou repas d’entreprise, ainsi qu’une sélection de plats disponibles à emporter.',
      },
    ],
    reviews: [
      {
        text: 'Une excellente adresse ! Produits ultra frais, assiettes généreuses et service vraiment souriant. {nom} est devenu notre incontournable.',
        author: 'Amélie & Julien T.',
        location: '{ville}',
      },
      {
        text: 'Formule du midi au top : service rapide sans attente, plat du jour délicieux et très bon rapport qualité-prix. Nous reviendrons avec plaisir.',
        author: 'François L.',
        location: '{ville}',
      },
      {
        text: 'Repas d’anniversaire en famille réussi du début à la fin. Cadre chaleureux, cuissons parfaites et desserts maison excellents.',
        author: 'Nadia C.',
        location: 'Secteur {ville}',
      },
    ],
    contactHeading: 'Réserver une table à {ville}',
    contactZoneText:
      '{nom} vous accueille à {ville} dans une ambiance conviviale pour vos déjeuners, dîners, commandes à emporter et repas de groupe.',
    contactSteps: [
      'Appelez directement pour une réservation le jour même',
      'Ou laissez vos coordonnées pour une table ou un groupe',
      'Confirmation rapide par notre équipe avant le service',
    ],
    selectLabel: 'Objet de votre demande',
    selectOptions: [
      'Réservation pour 2 à 4 personnes',
      'Réservation table 5 personnes et +',
      'Repas de groupe / Privatisation',
      'Commande à emporter',
      'Renseignement / Horaires',
    ],
    submitLabel: 'Envoyer ma demande de réservation',
  },

  multiservices: {
    slug: 'multiservices',
    label: 'Artisan & Services Pro',
    defaultNom: 'Atelier Services & Rénovation',
    colors: {
      accent: '#2563eb',
      accentHover: '#1d4ed8',
      accentSoft: '#eff6ff',
      badgeText: '#93c5fd',
    },
    badge: 'Professionnel Local de Confiance • {ville} et alentours',
    seoTitle: '{nom} — Artisan & Services Pro à {ville}',
    h1: '{nom} — Votre professionnel de confiance à {ville}',
    heroDesc:
      'Travaux d’aménagement, rénovation, maintenance, dépannage et interventions soignées pour particuliers et professionnels. Devis clair, gratuit et réactivité locale.',
    heroCtaSecondary: 'Demander un devis gratuit',
    trust: [
      {
        title: 'Travail garanti',
        text: 'Professionnel assuré et interventions soignées.',
      },
      {
        title: 'Devis clair & gratuit',
        text: 'Tarif annoncé à l’avance, zéro mauvaise surprise.',
      },
      {
        title: 'Proximité locale',
        text: 'Réactivité à {ville} et dans les communes voisines.',
      },
      {
        title: 'Interlocuteur unique',
        text: 'Suivi sérieux du premier contact jusqu’aux finitions.',
      },
    ],
    servicesHeading: 'Nos prestations & interventions sur mesure',
    servicesSub:
      'Un professionnel polyvalent, réactif et rigoureux pour répondre efficacement à vos besoins à {ville}.',
    services: [
      {
        tag: 'Sur mesure',
        title: 'Rénovation & Aménagement Intérieur',
        desc: 'Remise en état, montage, pose d’équipements, petites rénovations et amélioration durable de votre habitat ou local pro.',
      },
      {
        tag: 'Réactivité',
        title: 'Dépannage, Réparations & Maintenance',
        desc: 'Interventions rapides sur vos équipements du quotidien, réglages, remplacements et résolution durable des pannes courantes.',
      },
      {
        tag: 'Extérieur',
        title: 'Entretien Extérieur & Petits Travaux',
        desc: 'Entretien des abords, remise au propre, pose d’accessoires extérieurs, clôtures et petits aménagements pratiques.',
      },
      {
        tag: 'Particuliers & Pros',
        title: 'Interventions Ponctuelles ou Suivi Régulier',
        desc: 'Prestations à la carte sur devis gratuit pour particuliers, locations, commerces, syndics et entreprises locales.',
      },
    ],
    reviews: [
      {
        text: 'Professionnel ponctuel, efficace et très soigneux. {nom} a réalisé l’ensemble des travaux prévus dans les délais et au prix convenu.',
        author: 'Nicolas D.',
        location: '{ville}',
      },
      {
        text: 'Très bonne communication du devis jusqu’à la fin de l’intervention. Chantier laissé parfaitement propre, je recommande vivement.',
        author: 'Mélanie P.',
        location: 'Secteur {ville}',
      },
      {
        text: 'Avoir un interlocuteur sérieux et polyvalent sur le secteur est précieux. Travail de qualité et conseils toujours honnêtes.',
        author: 'Pascal R.',
        location: '{ville}',
      },
    ],
    contactHeading: "Besoin d'un devis à {ville} ?",
    contactZoneText:
      '{nom} accompagne les particuliers et professionnels à {ville} et dans les communes alentours avec sérieux, réactivité et transparence.',
    contactSteps: [
      'Échange rapide par téléphone ou visite sur place',
      'Devis détaillé, gratuit et sans engagement',
      'Intervention soignée au tarif convenu',
    ],
    selectLabel: 'Type de besoin',
    selectOptions: [
      'Travaux de rénovation / Aménagement',
      'Dépannage / Réparation rapide',
      'Installation / Pose d’équipement',
      'Entretien régulier / Maintenance',
      'Autre demande sur devis',
    ],
    submitLabel: 'Être rappelé gratuitement',
  },
};

export const TRADE_SLUGS = Object.keys(TRADES);

/**
 * Table d'alias normalisés (sans accents, minuscules, séparés par tirets) -> slug officiel TRADES.
 */
export const TRADE_ALIASES = {
  // Plombier
  plomberie: 'plombier',
  sanitaire: 'plombier',
  sanitaires: 'plombier',
  'plombier-chauffagiste': 'plombier',
  'plomberie-chauffage': 'plombier',
  'plomberie-sanitaire': 'plombier',

  // Électricien
  elec: 'electricien',
  electricite: 'electricien',
  'electricite-generale': 'electricien',
  electrique: 'electricien',
  domotique: 'electricien',
  irve: 'electricien',

  // Chauffagiste / Climatisation / PAC
  clim: 'chauffagiste',
  climatisation: 'chauffagiste',
  pac: 'chauffagiste',
  'pompe-a-chaleur': 'chauffagiste',
  chauffage: 'chauffagiste',
  frigoriste: 'chauffagiste',
  thermique: 'chauffagiste',
  chaudiere: 'chauffagiste',

  // Peintre / Façadier
  peinture: 'peintre',
  facadier: 'peintre',
  facade: 'peintre',
  ravalement: 'peintre',
  tapissier: 'peintre',
  'peintre-en-batiment': 'peintre',
  'peintre-facadier': 'peintre',

  // Couvreur / Charpentier / Zingueur
  couverture: 'couvreur',
  toiture: 'couvreur',
  toit: 'couvreur',
  zingueur: 'couvreur',
  zinguerie: 'couvreur',
  charpentier: 'couvreur',
  charpente: 'couvreur',
  etancheite: 'couvreur',
  'couvreur-zingueur': 'couvreur',

  // Menuisier
  menuiserie: 'menuisier',
  fermetures: 'menuisier',
  fermeture: 'menuisier',
  fenetre: 'menuisier',
  fenetres: 'menuisier',
  volets: 'menuisier',
  ebeniste: 'menuisier',
  agencement: 'menuisier',
  veranda: 'menuisier',
  pergola: 'menuisier',

  // Maçon
  maconnerie: 'macon',
  'maconnerie-generale': 'macon',
  'gros-oeuvre': 'macon',
  terrassement: 'macon',
  terrassier: 'macon',
  beton: 'macon',
  tailleur: 'macon',

  // Carreleur
  carrelage: 'carreleur',
  faience: 'carreleur',
  mosaiste: 'carreleur',
  mosaique: 'carreleur',
  chape: 'carreleur',
  chapiste: 'carreleur',
  dallage: 'carreleur',

  // Plaquiste / Plâtrier / Isolation
  placo: 'plaquiste',
  platrier: 'plaquiste',
  platrerie: 'plaquiste',
  isolation: 'plaquiste',
  plafiste: 'plaquiste',
  cloison: 'plaquiste',
  cloisons: 'plaquiste',
  jointeur: 'plaquiste',
  'platrier-plaquiste': 'plaquiste',

  // Paysagiste / Jardins
  paysage: 'paysagiste',
  jardin: 'paysagiste',
  jardins: 'paysagiste',
  jardinier: 'paysagiste',
  jardinage: 'paysagiste',
  'espaces-verts': 'paysagiste',
  'espace-vert': 'paysagiste',
  elagage: 'paysagiste',
  elagueur: 'paysagiste',

  // Garage / Auto
  garagiste: 'garage',
  auto: 'garage',
  automobile: 'garage',
  mecanicien: 'garage',
  mecanique: 'garage',
  carrosserie: 'garage',
  carrossier: 'garage',
  pneus: 'garage',
  pneumatique: 'garage',
  'centre-auto': 'garage',
  'garage-auto': 'garage',
  'garage-automobile': 'garage',

  // Restaurant / Métiers de bouche
  resto: 'restaurant',
  restauration: 'restaurant',
  brasserie: 'restaurant',
  bistrot: 'restaurant',
  bistro: 'restaurant',
  cafe: 'restaurant',
  pizzeria: 'restaurant',
  snack: 'restaurant',
  burger: 'restaurant',
  creperie: 'restaurant',
  auberge: 'restaurant',
  traiteur: 'restaurant',

  // Multiservices / Artisan générique
  artisan: 'multiservices',
  renovation: 'multiservices',
  'homme-toutes-mains': 'multiservices',
  bricolage: 'multiservices',
  maintenance: 'multiservices',
  services: 'multiservices',
  service: 'multiservices',
  btp: 'multiservices',
  batiment: 'multiservices',
};

/**
 * Motifs ordonnés de secours sur sous-chaîne lorsque les tokens contiennent des formes dérivées
 * non séparées (ex. "electrotechnique", "climatiseur", "plombierchauffagiste").
 */
const KEYWORD_FALLBACK_RULES = [
  ['plomb', 'plombier'],
  ['sanitair', 'plombier'],
  ['electr', 'electricien'],
  ['domotiq', 'electricien'],
  ['clim', 'chauffagiste'],
  ['chauffag', 'chauffagiste'],
  ['frigor', 'chauffagiste'],
  ['couvr', 'couvreur'],
  ['toitur', 'couvreur'],
  ['zingu', 'couvreur'],
  ['charpent', 'couvreur'],
  ['menuis', 'menuisier'],
  ['ebenist', 'menuisier'],
  ['peintr', 'peintre'],
  ['peintur', 'peintre'],
  ['facad', 'peintre'],
  ['ravalem', 'peintre'],
  ['macon', 'macon'],
  ['terrassem', 'macon'],
  ['carrel', 'carreleur'],
  ['faien', 'carreleur'],
  ['plaquist', 'plaquiste'],
  ['platr', 'plaquiste'],
  ['placo', 'plaquiste'],
  ['isolat', 'plaquiste'],
  ['paysag', 'paysagiste'],
  ['jardin', 'paysagiste'],
  ['elag', 'paysagiste'],
  ['garag', 'garage'],
  ['carross', 'garage'],
  ['mecani', 'garage'],
  ['automobil', 'garage'],
  ['restaur', 'restaurant'],
  ['brasser', 'restaurant'],
  ['pizzer', 'restaurant'],
  ['bistro', 'restaurant'],
  ['creper', 'restaurant'],
  ['multiservice', 'multiservices'],
];

/**
 * Désaccentue (NFD), passe en minuscules et normalise les espaces / slashs / ponctuations en tirets.
 */
export function normalizeTradeInput(rawInput) {
  return String(rawInput ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Résout n'importe quelle entrée métier vers l'un des 13 slugs valides de TRADES.
 * Priorité :
 * 1. Correspondance exacte avec un slug officiel de TRADES
 * 2. Correspondance exacte avec TRADE_ALIASES
 * 3. Analyse mot par mot (de gauche à droite) sur TRADES puis TRADE_ALIASES
 * 4. Recherche par racine lexicale sur les tokens dans l'ordre d'apparition
 * 5. Repli neutre sur 'multiservices'
 */
export function resolveMetier(rawInput) {
  const normalized = normalizeTradeInput(rawInput);
  if (!normalized) {
    return DEFAULT_FALLBACK_TRADE;
  }

  // 1. Valeur déjà égale à un slug officiel de TRADES
  if (Object.prototype.hasOwnProperty.call(TRADES, normalized)) {
    return normalized;
  }

  // 2. Valeur égale à un alias complet déclaré
  if (Object.prototype.hasOwnProperty.call(TRADE_ALIASES, normalized)) {
    return TRADE_ALIASES[normalized];
  }

  // 3. Priorité au premier mot-clé exact rencontré dans un libellé mixte (ex: "Électricité / Climatisation")
  const tokens = normalized.split('-').filter(Boolean);
  for (const token of tokens) {
    if (Object.prototype.hasOwnProperty.call(TRADES, token)) {
      return token;
    }
    if (Object.prototype.hasOwnProperty.call(TRADE_ALIASES, token)) {
      return TRADE_ALIASES[token];
    }
  }

  // 4. Recherche par racine lexicale de gauche à droite (token par token pour préserver la priorité du 1er métier)
  for (const token of tokens) {
    for (const [prefix, targetSlug] of KEYWORD_FALLBACK_RULES) {
      if (token.includes(prefix)) {
        return targetSlug;
      }
    }
  }

  // 5. Repli neutre universel
  return DEFAULT_FALLBACK_TRADE;
}

export function getTradeConfig(rawInput) {
  const slug = resolveMetier(rawInput);
  return TRADES[slug] || TRADES[DEFAULT_FALLBACK_TRADE];
}
