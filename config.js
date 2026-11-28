/**
 * ============================================================================
 * FICHIER DE CONFIGURATION DU SITE GRAFFIAS (config.js)
 * ============================================================================
 * Modifiez librement les textes, tarifs, coordonnées et liens de démo ci-dessous.
 * Enregistrez le fichier et rafraîchissez index.html pour voir les changements !
 */

window.GRAFFIAS_CONFIG = {
    // ------------------------------------------------------------------------
    // 1. RÉFÉRENCEMENT GOOGLE (SEO) & IDENTITÉ
    // ------------------------------------------------------------------------
    seo: {
        title: "Graffias — Sites web & outils métier pour artisans et pros",
        description: "Création de sites vitrines clés en main et de logiciels métier simples pour les artisans et professionnels du terrain. Basé à Rodez, Aveyron.",
        siteUrl: "https://graffias.fr"
    },

    brand: {
        name: "Graffias",
        navCtaLabel: "Discuter d'un projet"
    },

    // ------------------------------------------------------------------------
    // 2. SECTION D'ACCROCHE (HERO — HAUT DE PAGE)
    // ------------------------------------------------------------------------
    hero: {
        badge: "Sites web & outils métier — Aveyron & France",
        title: "Des sites web et outils simples pour développer votre activité et gagner du temps.",
        subtitle: "Sites vitrines clés en main et logiciels métier pensés pour les artisans et pros du terrain. Clairs, rapides et sans abonnement abusif.",
        primaryCta: {
            label: "Voir les démos en direct",
            href: "#demos"
        },
        secondaryCta: {
            label: "Discuter de mon projet",
            href: "#contact"
        }
    },

    // ------------------------------------------------------------------------
    // 3. SECTION OFFRES (#offres)
    // ------------------------------------------------------------------------
    offersSection: {
        eyebrow: "Nos services",
        title: "Des solutions concrètes, sans superflu.",
        cards: [
            {
                theme: "blue", // "blue" ou "amber"
                icon: "globe", // "globe" ou "calculator"
                title: "Site Vitrine Clé en Main",
                description: "Soyez trouvé facilement sur Google et rassurez vos clients avant même le premier appel.",
                bullets: [
                    "Design propre et 100 % adapté au mobile.",
                    "Présentation claire de vos services, zone d'intervention et réalisations.",
                    "Boutons d'appel, WhatsApp et demande de devis direct intégrés.",
                    "Mise en ligne rapide sur votre nom de domaine .fr, vous ne vous occupez de rien."
                ],
                priceHighlight: "À partir de 490 € net",
                priceNote: "(domaine .fr inclus 1 an, sans abonnement obligatoire)."
            },
            {
                theme: "amber",
                icon: "calculator",
                title: "Logiciels & Outils Métier",
                description: "Arrêtez de perdre vos soirées sur la paperasse. Automatisez vos tâches répétitives.",
                bullets: [
                    "Outils pratiques (devis rapides à la voix, récolte d'avis Google par SMS, suivi client).",
                    "Accessibles directement depuis votre téléphone ou ordinateur, sur le chantier comme au bureau.",
                    "Zéro usine à gaz : uniquement les fonctions dont vous avez vraiment besoin.",
                    "Prise en main immédiate en quelques minutes."
                ],
                priceHighlight: "Sur mesure ou abonnement mensuel simple",
                priceNote: "(sans engagement longue durée)."
            }
        ]
    },

    // ------------------------------------------------------------------------
    // 4. SECTION DÉMONSTRATIONS EN DIRECT (#demos)
    // ------------------------------------------------------------------------
    // Astuce : Ajoutez, modifiez ou supprimez librement des blocs dans "items".
    // Types de miniatures intégrées ("previewType") :
    //   - "vitrine" : Aperçu d'un site vitrine d'artisan local
    //   - "devis"   : Aperçu de l'application de chiffrage Devis Minute
    //   - "avis"    : Aperçu du parcours 5 étoiles Récolte d'Avis Google
    //   - "generic" : Aperçu propre universel (utilise previewBadge & previewHeadline)
    demosSection: {
        eyebrow: "Démonstrations interactives",
        title: "Ne me croyez pas sur parole. Testez par vous-même.",
        subtitle: "Cliquez sur les exemples ci-dessous pour manipuler mes réalisations en conditions réelles, sur téléphone ou ordinateur.",
        items: [
            {
                title: "Modèle de Site Vitrine Artisan",
                tag: "Site Clé en Main",
                description: "Un site rapide, ultra-lisible sur téléphone, conçu pour transformer les visiteurs locaux en appels et demandes de devis.",
                url: "https://vitrine-artisan-graffias.vercel.app",
                domainLabel: "vitrine-artisan-graffias.vercel.app",
                ctaLabel: "Tester le site vitrine",
                previewType: "vitrine"
            },
            {
                title: "Application « Devis Minute BTP »",
                tag: "Outil de Chiffrage",
                description: "Un outil web pensé pour dicter ou chiffrer un devis propre avec PDF et signature en 2 minutes, sans tableur compliqué.",
                url: "https://devis-minute-btp.vercel.app",
                domainLabel: "devis-minute-btp.vercel.app",
                ctaLabel: "Tester l'outil de devis",
                previewType: "devis"
            },
            {
                title: "Récolte d'Avis Google par SMS",
                tag: "Visibilité Locale",
                description: "Envoyez un SMS en 1 clic après intervention pour récolter des avis 5 étoiles sur Google Maps et traiter les retours en privé.",
                url: "https://avis-google-saas.vercel.app/demo?nom=Garage+Dupont",
                domainLabel: "avis-google-saas.vercel.app",
                ctaLabel: "Tester la démo Avis Google",
                previewType: "avis"
            }

            /* --- EXEMPLE POUR AJOUTER UNE AUTRE DÉMO PLUS TARD : ---
            ,{
                title: "Mon Nouvel Outil Métier",
                tag: "Application Web",
                description: "Courte explication de ce que fait l'outil pour vos clients.",
                url: "https://mon-nouvel-outil.vercel.app",
                domainLabel: "mon-nouvel-outil.vercel.app",
                ctaLabel: "Voir la démonstration",
                previewType: "generic",
                previewBadge: "Nouvelle démo",
                previewHeadline: "Interface simple & rapide"
            }
            */
        ]
    },

    // ------------------------------------------------------------------------
    // 5. SECTION MÉTHODE (COMMENT ÇA FONCTIONNE)
    // ------------------------------------------------------------------------
    stepsSection: {
        eyebrow: "Méthode",
        title: "Simple, rapide et sans prise de tête.",
        steps: [
            {
                title: "Échange rapide (10 min)",
                description: "Vous m'expliquez votre métier et votre besoin par téléphone, WhatsApp ou email. Pas de réunion interminable."
            },
            {
                title: "Création et aperçu",
                description: "Je conçois une première version fonctionnelle de votre site ou outil pour que vous puissiez la tester directement sur votre téléphone."
            },
            {
                title: "Ajustements et mise en ligne",
                description: "On valide ensemble les derniers détails, et je m'occupe de toute la partie technique pour la mise en ligne."
            }
        ]
    },

    // ------------------------------------------------------------------------
    // 6. SECTION QUI SUIS-JE ?
    // ------------------------------------------------------------------------
    aboutSection: {
        title: "Un interlocuteur unique, basé en Aveyron.",
        // Vous pouvez utiliser <strong>...</strong> pour mettre des mots en gras
        htmlText: "Je suis <strong class=\"text-[#0F172A] font-semibold\">Maxence</strong>, créateur de <strong class=\"text-[#0F172A] font-semibold\">Graffias</strong>. Basé à Rodez, je conçois des sites web et des outils numériques pour les professionnels qui veulent des résultats concrets, pas du blabla d'agence. Mon objectif : vous livrer des solutions fiables, rentables et faciles à utiliser au quotidien."
    },

    // ------------------------------------------------------------------------
    // 7. COORDONNÉES & FORMULAIRE DE CONTACT (#contact)
    // ------------------------------------------------------------------------
    contact: {
        eyebrow: "Contact direct",
        title: "Un projet, une question ? Parlons-en simplement.",
        subtitle: "Choisissez le moyen le plus rapide pour vous. Réponse garantie sous 24h.",
        phoneDisplay: "06 29 27 07 17",
        phoneTel: "+33629270717",
        whatsappNumber: "33629270717",
        whatsappPrefill: "Bonjour Maxence, je viens de visiter le site Graffias et j'aimerais discuter d'un projet.",
        smsNumber: "+33629270717",
        email: "contact@graffias.fr",
        locationNote: "Basé à Rodez (Aveyron) — Accompagnement en Aveyron et partout en France à distance.",

        // Envoi automatique du formulaire sans serveur :
        // - Dès que votre boîte mail contact@graffias.fr est active, vous pouvez mettre :
        //   formEndpoint: "https://formsubmit.co/ajax/contact@graffias.fr"
        //   (ou une URL Formspree "https://formspree.io/f/VOTRE_ID" / clé Web3Forms).
        // - Tant que formEndpoint est vide (""), l'envoi prépare proprement l'email
        //   vers contact@graffias.fr ET propose un envoi 1-clic sur WhatsApp avec le texte saisi.
        formEndpoint: "",
        web3formsAccessKey: ""
    },

    // ------------------------------------------------------------------------
    // 8. PIED DE PAGE & MENTIONS LÉGALES
    // ------------------------------------------------------------------------
    footer: {
        copyright: "© 2026 Graffias — Création de sites web et outils métier | Rodez, Aveyron"
    },

    legal: {
        ownerName: "Maxence Poussin",
        tradeName: "Graffias",
        legalStatus: "Entrepreneur individuel (Micro-entreprise)",
        siren: "879 259 950",
        vatNotice: "TVA non applicable, article 293 B du Code général des impôts (CGI).",
        address: "466 Rue Marc Robert, 12000 Rodez, France",
        email: "contact@graffias.fr",
        phone: "06 29 27 07 17",
        hostName: "Vercel Inc. / GitHub, Inc.",
        hostAddress: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
        hostUrl: "https://vercel.com"
    }
};
