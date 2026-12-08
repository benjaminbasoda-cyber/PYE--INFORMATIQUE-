import {
  Course,
  User,
  RegistrationRequest,
  Payment,
  Certificate,
  CourseAnnouncement,
  Message,
  CenterSettings,
  NewsArticle,
  FAQItem,
  Enrollment,
  ExerciseSubmission
} from '../types';

export const initialSettings: CenterSettings = {
  name: 'PYE – COMPUTER SCIENCE',
  slogan: 'Learn Today, Innovate Tomorrow',
  address: 'PYE/GOMA-AFIA BORA AV.MUKALAYI ENTREE IDJWI BUSINESS',
  city: 'Goma, Nord-Kivu, RD Congo',
  phone: '+243 981165850 , 972933051',
  email: 'promotingyoutheducation@gmail.com',
  whatsapp: '+243981165850',
  openingHours: 'Lundi – Samedi : 08h00 – 17h30 | Dimanche : Fermé',
  stats: {
    studentsTrained: 1420,
    successRate: 96,
    certifiedGraduates: 1180,
    activeCourses: 13,
    partnerCompanies: 45
  }
};

export const initialUsers: User[] = [
  {
    id: 'u-trainer-1',
    name: 'Benjamin Basoda',
    email: 'basodabenjamin@gmail.com',
    phone: '+243 981 165 850',
    city: 'Goma (Afia Bora)',
    role: 'trainer',
    avatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
    bio: 'Ingénieur formateur expert en Design Graphique (Photoshop, Illustrator), Collecte & Analyse de Données (KoboToolbox, ODK, Power BI, Excel Avancé) et Technologies Numériques chez PYE Computer Science.',
    specialty: 'Design Graphique & Collecte de Données',
    createdAt: '2025-01-15',
    status: 'active'
  },
  {
    id: 'u-trainer-2',
    name: 'Daddy Akilimali',
    email: 'daddy.akilimali@pye-cs.cd',
    phone: '+243 972 933 051',
    city: 'Goma (Afia Bora)',
    role: 'trainer',
    bio: 'Ingénieur certifié en Réseaux Informatiques (Cisco, MikroTik), Cybersécurité, Infrastructure Télécoms, Bureautique et Maintenance chez PYE Computer Science.',
    specialty: 'Réseaux Informatiques, Cybersécurité & Maintenance',
    createdAt: '2025-03-20',
    status: 'active'
  },
  {
    id: 'u-admin-1',
    name: 'Alain Maboko',
    email: 'promotingyoutheducation@gmail.com',
    phone: '+243 981 165 850',
    city: 'Goma (Afia Bora)',
    role: 'admin',
    avatar: '/assets/aistudio/WhatsApp_Image_2026-05-13_at_14.26.50_b47f690c.jpeg',
    bio: 'Directeur Général et Fondateur du centre PYE – COMPUTER SCIENCE à Goma. Engagé pour l\'excellence numérique, l\'autonomisation des jeunes et la formation professionnelle de pointe au Nord-Kivu.',
    createdAt: '2024-09-01',
    status: 'active'
  }
];

export const initialCourses: Course[] = [
  {
    id: 'c-design-graphique',
    title: 'Design Graphique & Création Visuelle Pro : Photoshop & Illustrator',
    slug: 'design-graphique-creation-visuelle-pro',
    category: 'Design Graphique',
    shortDescription: 'Apprenez la retouche photo professionnelle, les logos vectoriels, la typographie et la création d\'affiches publicitaires.',
    fullDescription: 'Formation complète et intensive pour devenir infographiste et designer professionnel à Goma. Maîtrisez Photoshop pour la retouche photo avancée et montages complexes, et Illustrator pour concevoir des logos vectoriels, chartes graphiques, packaging et supports pour impression et réseaux sociaux.',
    coverImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 8,
    hoursTotal: 64,
    level: 'Débutant',
    format: 'Hybride',
    priceUSD: 75,
    priceCDF: 210000,
    isPopular: true,
    isPublished: true,
    startDate: '2026-11-03',
    trainerId: 'u-trainer-1',
    trainerName: 'Benjamin Basoda',
    trainerRole: 'Lead Formateur & Spécialiste Design',
    trainerAvatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
    objectives: [
      'Maîtriser les logiciels phares Adobe Photoshop et Illustrator',
      'Créer des affiches publicitaires percutantes et bannières réseaux sociaux',
      'Concevoir des logos vectoriels et chartes graphiques d\'entreprises',
      'Préparer les fichiers pour l\'impression offset et le numérique'
    ],
    skills: ['Photoshop CC', 'Illustrator CC', 'Branding & Identité', 'Composition & Typographie', 'Prépresse'],
    prerequisites: ['Utilisation de base d\'un ordinateur', 'Sensibilité artistique'],
    modules: [
      {
        id: 'mod-1',
        title: 'Module 1 : Les Fondations du Design Graphique et Photoshop',
        description: 'Espaces de travail, résolutions, modes colorimétriques RVB vs CMJN et outils de sélection.',
        lessons: [
          {
            id: 'les-1-1',
            title: '1.1 Introduction au Design Graphique et Prise en Main de Photoshop',
            durationMinutes: 45,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/mU6anWqZJcc',
            contentSummary: 'Découverte des palettes d\'outils, des calques, de la gestion des résolutions (72 DPI vs 300 DPI) et des raccourcis essentiels.',
            textContent: 'Le design graphique est un art de communication visuelle. À Goma comme partout, une affiche ou un logo réussi attire immédiatement le regard des clients. Dans cette leçon, nous découvrons les règles fondamentales de composition et les outils de sélection avancés dans Adobe Photoshop.'
          },
          {
            id: 'les-1-2',
            title: '1.2 Calques, Masques de Fusion et Détourage de Portraits',
            durationMinutes: 50,
            type: 'pdf',
            pdfDownloadUrl: '#',
            pdfFileName: 'PYE_Guide_Design_Photoshop_Pro.pdf',
            contentSummary: 'Techniques de détourage à la plume et au masque de fusion sans détruire l\'image originale.',
            textContent: 'Le détourage non destructif est la compétence indispensable de tout graphiste professionnel. Nous apprenons à isoler un modèle, adoucir les contours et incruster un nouveau fond avec un éclairage réaliste.'
          },
          {
            id: 'les-1-3',
            title: '1.3 Quiz Évaluatif : Fondements du Design et de l\'Image',
            durationMinutes: 20,
            type: 'quiz',
            contentSummary: 'Testez vos connaissances sur la colorimétrie et les outils Photoshop.',
            quiz: {
              id: 'quiz-1',
              title: 'Évaluation Module 1 : Maîtrise de Photoshop & Colorimétrie',
              description: 'Répondez correctement à ces 4 questions pour valider ce premier palier.',
              passingScore: 75,
              questions: [
                {
                  id: 'q1-1',
                  question: 'Quel mode colorimétrique doit-on choisir pour un document destiné à l\'impression papier à Goma ?',
                  options: ['RVB (Rouge, Vert, Bleu)', 'CMJN (Cyan, Magenta, Jaune, Noir)', 'Niveaux de gris', 'Indexé'],
                  correctAnswer: 1,
                  explanation: 'Le mode CMJN est la norme universelle de l\'imprimerie offset et numérique pour le rendu fidèle des encres.'
                },
                {
                  id: 'q1-2',
                  question: 'Quelle est la résolution recommandée pour une affiche imprimée en haute définition ?',
                  options: ['72 DPI', '150 DPI', '300 DPI', '1200 DPI'],
                  correctAnswer: 2,
                  explanation: 'Une résolution de 300 DPI (dots per inch) garantit une impression nette sans pixelisation.'
                },
                {
                  id: 'q1-3',
                  question: 'Quel est l\'avantage d\'un masque de fusion par rapport à l\'outil gomme ?',
                  options: [
                    'Il supprime définitivement les pixels',
                    'Il permet de masquer et réafficher des zones sans détruire l\'image source',
                    'Il augmente la taille du fichier',
                    'Il convertit l\'image en noir et blanc'
                  ],
                  correctAnswer: 1,
                  explanation: 'Le masque de fusion est non destructif : peindre en noir masque, peindre en blanc révèle.'
                },
                {
                  id: 'q1-4',
                  question: 'Quel outil permet de faire les sélections vectorielles les plus précises sous Photoshop ?',
                  options: ['L\'outil Lasso', 'L\'outil Plume (Bézier)', 'La Baguette magique', 'Le Pinceau'],
                  correctAnswer: 1,
                  explanation: 'L\'outil Plume permet de tracer des courbes de Bézier ultra-précises pour détourer n\'importe quelle forme complexe.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'mod-2',
        title: 'Module 2 : Mise en Page & Identité Visuelle',
        description: 'Règles de contraste, hiérarchie typographique et harmonie des couleurs.',
        lessons: [
          {
            id: 'les-2-1',
            title: '2.1 Typographie, Contraste et Règles d\'Harmonie des Couleurs',
            durationMinutes: 60,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/1Rs2ND1ryYc',
            contentSummary: 'Comprendre la roue chromatique, les polices avec et sans empattement, et l\'organisation de l\'information visuelle.',
            textContent: 'Une affiche réussie guide le regard du lecteur en 3 secondes : Titre impactant, visuel émotionnel, appel à l\'action clair et coordonnées lisibles.'
          },
          {
            id: 'les-2-2',
            title: '2.2 Exercice Pratique : Création d\'une Affiche Événementielle pour une Entreprise de Goma',
            durationMinutes: 90,
            type: 'exercise',
            contentSummary: 'Concevez une affiche publicitaire complète (format A4 ou publication Facebook/Instagram).',
            exercise: {
              id: 'ex-2',
              title: 'Conception d\'une affiche commerciale / événementielle à Goma',
              instructions: 'Créez une affiche attrayante pour un lancement de produit ou un événement à Goma. Respectez la règle des 3 tiers, utilisez au maximum 2 familles de polices et préparez les calques organisés par dossiers. Déposez votre visuel ou lien de travail.',
              maxScore: 20,
              dueDate: '2026-11-20'
            }
          }
        ]
      },
      {
        id: 'mod-3',
        title: 'Module 3 : Dessin Vectoriel avec Adobe Illustrator',
        description: 'Logos, pictogrammes vectoriels et déclinaisons de marque.',
        lessons: [
          {
            id: 'les-3-1',
            title: '3.1 Création d\'un Logo Vectoriel et Export pour le Web & Impression',
            durationMinutes: 60,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
            contentSummary: 'Concevez un logo moderne, scalable à l\'infini sans perte de qualité avec les formes et le concepteur de formes d\'Illustrator.'
          }
        ]
      }
    ]
  },
  {
    id: 'c-collecte-donnees',
    title: 'Collecte & Analyse de Données Mobile : KoboToolbox, ODK Collect & Power BI',
    slug: 'collecte-analyse-donnees-kobotoolbox-odk-powerbi',
    category: 'Collecte et Traitement de Données',
    shortDescription: 'Maîtrisez la collecte de données sur smartphone avec KoboToolbox / ODK, le nettoyage Excel et les tableaux de bord Power BI.',
    fullDescription: 'Formation hautement demandée par les ONG humanitaires, agences des Nations Unies, bureaux d\'études et entreprises en République Démocratique du Congo. Vous apprendrez à concevoir des formulaires d\'enquête numériques avancés sous KoboToolbox et XLSForm, déployer sur téléphones Android avec ODK Collect, gérer les collecteurs sur le terrain, nettoyer les données sous Excel et bâtir des tableaux de bord interactifs percutants avec Microsoft Power BI.',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 48,
    level: 'Débutant',
    format: 'Hybride',
    priceUSD: 80,
    priceCDF: 224000,
    isPopular: true,
    isPublished: true,
    startDate: '2026-11-05',
    trainerId: 'u-trainer-1',
    trainerName: 'Benjamin Basoda',
    trainerRole: 'Formateur Expert Collecte & Analyse de Données',
    trainerAvatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
    objectives: [
      'Concevoir des formulaires d\'enquête structurés avec KoboToolbox et KoboCollect',
      'Maîtriser la syntaxe XLSForm (questions conditionnelles, contraintes, calculs automatiques)',
      'Déployer et synchroniser les données hors ligne sur smartphones avec ODK Collect',
      'Nettoyer, fiabiliser et anonymiser les bases de données d\'enquêtes sous Excel',
      'Construire des tableaux de bord visuels et cartes géographiques interactives sous Power BI'
    ],
    skills: ['KoboToolbox', 'ODK Collect', 'XLSForm', 'Enquêtes Mobiles Terrain', 'Excel Avancé', 'Power BI'],
    prerequisites: ['Connaissance élémentaire de l\'ordinateur et d\'Excel'],
    modules: [
      {
        id: 'mod-data-1',
        title: 'Module 1 : Conception de Formulaires d\'Enquête avec KoboToolbox',
        description: 'Création de projet, types de questions, contraintes logiques et déploiement mobile.',
        lessons: [
          {
            id: 'les-data-1-1',
            title: '1.1 Introduction à la Collecte Mobile et Création de Compte KoboToolbox',
            durationMinutes: 45,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/HEEnLZV2wGI',
            contentSummary: 'Découverte des plateformes KoboToolbox (serveur humanitaire et non-humanitaire) et paramétrage du premier questionnaire.'
          },
          {
            id: 'les-data-1-2',
            title: '1.2 Questions Conditionnelles, Validation et Coordonnées GPS',
            durationMinutes: 50,
            type: 'pdf',
            pdfDownloadUrl: '#',
            pdfFileName: 'PYE_Guide_KoboToolbox_Terrain_Goma.pdf',
            contentSummary: 'Apprenez à intégrer les relevés de position GPS, les photos terrain et les filtres de saut conditionnel.'
          },
          {
            id: 'les-data-1-3',
            title: '1.3 Quiz d\'Évaluation : Outils KoboToolbox et ODK',
            durationMinutes: 20,
            type: 'quiz',
            contentSummary: 'Testez vos acquis sur la conception de formulaires mobiles.',
            quiz: {
              id: 'quiz-data-1',
              title: 'Évaluation : Les Fondements de la Collecte Numérique',
              description: 'Validez votre compréhension des mécanismes de collecte mobile.',
              passingScore: 70,
              questions: [
                {
                  id: 'qd-1',
                  question: 'Quelle application Android permet aux enquêteurs de remplir des formulaires sur le terrain même sans connexion Internet ?',
                  options: ['KoboCollect / ODK Collect', 'Google Chrome', 'WhatsApp', 'PowerPoint Mobile'],
                  correctAnswer: 0,
                  explanation: 'KoboCollect et ODK Collect stockent les données localement sur le smartphone et les synchronisent dès qu\'une connexion WiFi ou réseau mobile est disponible.'
                },
                {
                  id: 'qd-2',
                  question: 'Dans un formulaire XLSForm, quelle colonne définit la logique conditionnelle pour afficher une question seulement si une condition est remplie ?',
                  options: ['relevant', 'constraint', 'calculation', 'appearance'],
                  correctAnswer: 0,
                  explanation: 'La colonne "relevant" contient l\'expression logique (ex: ${statut_civil} = \'marie\') qui active l\'affichage de la question.'
                },
                {
                  id: 'qd-3',
                  question: 'Quel est l\'avantage principal de la collecte numérique mobile par rapport au questionnaire papier traditionnel à Goma ?',
                  options: [
                    'Données géolocalisées en temps réel, zéro coût de saisie et contrôle immédiat des erreurs',
                    'Nécessite plus de papier',
                    'Oblige à acheter des imprimantes pour chaque enquêteur',
                    'Ne permet pas d\'enregistrer de photos'
                  ],
                  correctAnswer: 0,
                  explanation: 'La collecte sur smartphone élimine la double saisie, évite les erreurs humaines et fournit des résultats géolocalisés instantanément.'
                }
              ]
            }
          }
        ]
      },
      {
        id: 'mod-data-2',
        title: 'Module 2 : Traitement sous Excel et Tableaux de Bord Power BI',
        description: 'Exportation de données brutes, nettoyage, liaisons relationnelles et visualisations interactives.',
        lessons: [
          {
            id: 'les-data-2-1',
            title: '2.1 Nettoyage de Données Brutes sous Excel (Suppression des doublons, gestion des valeurs manquantes)',
            durationMinutes: 55,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/eI_7oc-E3h0',
            contentSummary: 'Techniques pour fiabiliser une base de 1 000 réponses d\'enquête avant de produire des rapports statistiques.'
          },
          {
            id: 'les-data-2-2',
            title: '2.2 Exercice Pratique : Création d\'un Dashboard de Suivi de Projet sous Power BI',
            durationMinutes: 90,
            type: 'exercise',
            contentSummary: 'Importez un jeu de données réelles d\'ONG et créez un tableau de bord interactif avec cartes, graphiques en barres et filtres.',
            exercise: {
              id: 'ex-data-2',
              title: 'Élaboration d\'un tableau de bord décisionnel Power BI',
              instructions: 'Téléchargez le fichier de données d\'enquête fourni. Créez au moins 3 visuels pertinents (diagramme de répartition, évolution temporelle et carte de localisation des bénéficiaires). Partagez votre capture d\'écran ou fichier .pbix.',
              maxScore: 20,
              dueDate: '2026-11-25'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'c-ia-outils',
    title: 'Intelligence Artificielle & Maîtrise des Outils d\'IA pour Professionnels',
    slug: 'intelligence-artificielle-outils-ia',
    category: 'Intelligence artificielle et outils IA',
    shortDescription: 'Exploitez ChatGPT, Claude, Midjourney et l\'IA générative pour décupler votre productivité professionnelle.',
    fullDescription: 'L\'IA transforme tous les métiers. Cette formation pratique et éthique s\'adresse aux étudiants, entrepreneurs et professionnels désireux de dominer le Prompt Engineering, l\'automatisation de tâches de bureau, la génération de visuels, la rédaction de rapports stratégiques et l\'analyse de données avec les meilleurs modèles d\'IA actuels.',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 48,
    level: 'Tous niveaux',
    format: 'Hybride',
    priceUSD: 85,
    priceCDF: 238000,
    isPopular: true,
    isPublished: true,
    startDate: '2026-11-10',
    trainerId: 'u-trainer-1',
    trainerName: 'Benjamin Basoda',
    trainerRole: 'Spécialiste IA & Formateur',
    trainerAvatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
    objectives: [
      'Comprendre le fonctionnement des modèles LLM et réseaux de neurones sans mathématiques complexes',
      'Maîtriser les techniques avancées de Prompt Engineering (Few-shot, Chain of Thought, persona)',
      'Générer des documents, rapports d\'activités et plans d\'affaires de haute qualité',
      'Créer des visuels percutants et illustrations professionnelles avec l\'IA générative'
    ],
    skills: ['Prompt Engineering', 'ChatGPT / Claude', 'Automatisation', 'Génération d\'images', 'Éthique IA'],
    prerequisites: ['Connaissance de base de la navigation web'],
    modules: [
      {
        id: 'mod-ia-1',
        title: 'Module 1 : Fondements des LLM et Prompting Efficace',
        description: 'L\'art de formuler des requêtes précises pour obtenir des résultats impeccables.',
        lessons: [
          {
            id: 'les-ia-1',
            title: '1.1 Anatomie d\'un Prompt Professionnel : Contexte, Rôle, Tâche, Format',
            durationMinutes: 45,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/jC4v5AS4RIM',
            contentSummary: 'Découvrez la formule C-R-T-F pour ne plus jamais avoir de réponses vagues ou erronées.'
          }
        ]
      }
    ]
  },
  {
    id: 'c-bureautique',
    title: 'Bureautique Professionnelle : Microsoft Word, Excel Avancé & PowerPoint',
    slug: 'bureautique-word-excel-powerpoint',
    category: 'Bureautique (Word, Excel, PowerPoint)',
    shortDescription: 'Devenez autonome dans la rédaction de documents administratifs, la gestion de tableaux de bord financiers et les présentations.',
    fullDescription: 'Le socle indispensable pour tout emploi de bureau dans les ONG, entreprises commerciales et administrations en RDC. Vous apprendrez la mise en page Word aux normes officielles, les formules Excel indispensables (RECHERCHEV, XLOOKUP, Tableaux croisés dynamiques, gestion de stock), et des présentations PowerPoint professionnelles qui captivent l\'auditoire.',
    coverImage: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 48,
    level: 'Débutant',
    format: 'Présentiel',
    priceUSD: 50,
    priceCDF: 140000,
    isPopular: true,
    isPublished: true,
    startDate: '2026-11-05',
    trainerId: 'u-trainer-2',
    trainerName: 'Daddy Akilimali',
    trainerRole: 'Formateur Bureautique & Systèmes',
    objectives: [
      'Rédiger des correspondances et mémoires académiques avec pagination et sommaires automatiques',
      'Concevoir des feuilles de calcul et des tableaux de bord financiers dans Excel',
      'Automatiser les calculs statistiques et créer des graphiques percutants',
      'Présenter des projets avec clarté et assurance via PowerPoint'
    ],
    skills: ['Microsoft Word', 'Microsoft Excel', 'Tableaux Croisés Dynamiques', 'PowerPoint', 'Gestion Administrative'],
    prerequisites: ['Initiation élémentaire au clavier et à la souris'],
    modules: [
      {
        id: 'mod-bur-1',
        title: 'Module 1 : Excel Pratique pour la Gestion d\'Entreprise',
        description: 'Formules clés, calcul de factures, gestion d\'inventaire et suivi budgétaire.',
        lessons: [
          {
            id: 'les-bur-1',
            title: '1.1 Formules Essentielles (SOMME, MOYENNE, SI, RECHERCHEV/XLOOKUP)',
            durationMinutes: 55,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/eI_7oc-E3h0',
            contentSummary: 'Apprenez à automatiser le calcul d\'une facture commerciale pour un magasin de Goma avec calcul de TVA et remises conditionnelles.'
          }
        ]
      }
    ]
  },
  {
    id: 'c-reseaux-cisco',
    title: 'Réseaux Informatiques : Configuration LAN, Routeurs MikroTik & Cisco',
    slug: 'reseaux-informatiques-mikrotik-cisco',
    category: 'Réseaux informatiques',
    shortDescription: 'Maîtrisez l\'architecture des réseaux d\'entreprise, l\'adressage IP, le câblage structuré et le déploiement WiFi.',
    fullDescription: 'Conçue pour former les administrateurs réseaux recherchés par les entreprises, les FAI (Fournisseurs d\'Accès Internet) et les ONG du Nord-Kivu. Vous apprendrez le modèle OSI, l\'adressage IPv4 et IPv6, le sous-réseau (submetting VLSM), la configuration de routeurs MikroTik (très répandus en RDC), les switchs managés et le dépannage réseau.',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 8,
    hoursTotal: 60,
    level: 'Intermédiaire',
    format: 'Présentiel',
    priceUSD: 90,
    priceCDF: 252000,
    isPopular: true,
    isPublished: true,
    startDate: '2026-11-12',
    trainerId: 'u-trainer-2',
    trainerName: 'Daddy Akilimali',
    trainerRole: 'Ingénieur Réseaux & Télécoms',
    objectives: [
      'Comprendre le modèle OSI et les protocoles TCP/IP',
      'Calculer des masques de sous-réseaux (VLSM) sans erreur',
      'Configurer un routeur MikroTik RouterOS (Hotspot, firewall, bandwidth limiter)',
      'Sertir des câbles RJ45 et tester la continuité avec testeur de câble'
    ],
    skills: ['Modèle OSI & TCP/IP', 'MikroTik RouterOS', 'Cisco Packet Tracer', 'Câblage RJ45', 'WiFi d\'Entreprise'],
    prerequisites: ['Notions d\'informatique générale'],
    modules: [
      {
        id: 'mod-res-1',
        title: 'Module 1 : Adressage IP et Modèle OSI',
        description: 'La pierre angulaire de toute communication informatique.',
        lessons: [
          {
            id: 'les-res-1',
            title: '1.1 Les 7 Couches du Modèle OSI et leurs Protocoles',
            durationMinutes: 50,
            type: 'video',
            videoUrl: 'https://www.youtube.com/embed/HEEnLZV2wGI',
            contentSummary: 'Analyse détaillée des couches Physique, Liaison, Réseau, Transport, Session, Présentation et Application.'
          }
        ]
      }
    ]
  },
  {
    id: 'c-cybersecurite',
    title: 'Cybersécurité : Protection des Données, Audit & Bonnes Pratiques',
    slug: 'cybersecurite-protection-donnees-audit',
    category: 'Cybersécurité',
    shortDescription: 'Sécurisez les systèmes d\'information, apprenez à contrer le phishing, les ransomwares et configurez des pare-feux.',
    fullDescription: 'Face à la recrudescence des cyberattaques et escroqueries numériques, cette formation prépare les techniciens à auditer un parc informatique, sécuriser les accès distants (VPN), sensibiliser le personnel et appliquer les normes internationales de sécurité.',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 48,
    level: 'Intermédiaire',
    format: 'En ligne',
    priceUSD: 95,
    priceCDF: 266000,
    isPopular: false,
    isPublished: true,
    startDate: '2026-11-20',
    trainerId: 'u-trainer-2',
    trainerName: 'Daddy Akilimali',
    trainerRole: 'Spécialiste Sécurité & Audit',
    objectives: [
      'Identifier les failles de sécurité courantes et les attaques par ingénierie sociale',
      'Sécuriser les mots de passe et configurer l\'authentification multifacteur (MFA/2FA)',
      'Déployer des règles de pare-feu et surveiller les journaux d\'événements',
      'Mettre en place un plan de sauvegarde et de reprise après sinistre'
    ],
    skills: ['Sécurité Réseau', 'Chiffrement', 'VPN', 'Protection Antivirus & EDR', 'Sensibilisation Phishing'],
    prerequisites: ['Connaissances en réseaux de base'],
    modules: []
  },
  {
    id: 'c-maintenance-pc',
    title: 'Maintenance Informatique & Diagnostic Hardware',
    slug: 'maintenance-informatique-depannage-pc',
    category: 'Maintenance informatique',
    shortDescription: 'Apprenez à assembler, réparer, nettoyer et optimiser des ordinateurs de bureau et ordinateurs portables.',
    fullDescription: 'Atelier 100% pratique dans les laboratoires techniques de PYE à Goma. Découvrez le diagnostic des pannes d\'alimentation, le remplacement de pâte thermique, l\'installation de disques SSD, la réparation logicielle Windows/Linux et la récupération de données supprimées.',
    coverImage: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 48,
    level: 'Débutant',
    format: 'Présentiel',
    priceUSD: 60,
    priceCDF: 168000,
    isPopular: false,
    isPublished: true,
    startDate: '2026-11-18',
    trainerId: 'u-trainer-2',
    trainerName: 'Daddy Akilimali',
    trainerRole: 'Spécialiste Support & Maintenance',
    objectives: [
      'Démonter et remonter un ordinateur en respectant les normes antistatiques',
      'Identifier les pannes matérielles (RAM défectueuse, disque dur HS, surchauffe)',
      'Installer et configurer Windows 11 et distributions Linux',
      'Sauvegarder et restaurer des données en cas de panne logique'
    ],
    skills: ['Assemblage PC', 'Dépannage Hardware', 'Clonage SSD', 'Bios/UEFI', 'Récupération de données'],
    prerequisites: ['Aucun prérequis technique'],
    modules: []
  },
  {
    id: 'c-bdd-sql',
    title: 'Gestion de Bases de Données : SQL, Modélisation & PostgreSQL',
    slug: 'gestion-bases-donnees-sql-postgresql',
    category: 'Gestion de bases de données',
    shortDescription: 'Concevez des bases de données robustes, écrivez des requêtes SQL complexes et gérez l\'intégrité des données.',
    fullDescription: 'Les données sont le cœur des entreprises modernes. Apprenez à concevoir un modèle conceptuel de données (MCD/MLD avec Merise), à maîtriser le langage SQL (SELECT, JOIN, GROUP BY, subqueries, triggers) et à administrer PostgreSQL pour des applications critiques.',
    coverImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 48,
    level: 'Intermédiaire',
    format: 'Hybride',
    priceUSD: 70,
    priceCDF: 196000,
    isPopular: false,
    isPublished: true,
    startDate: '2026-12-01',
    trainerId: 'u-trainer-1',
    trainerName: 'Benjamin Basoda',
    trainerRole: 'Consultant DBA & Data',
    trainerAvatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
    objectives: [
      'Normaliser une base de données (1FN, 2FN, 3FN)',
      'Écrire des requêtes d\'extraction SQL complexes avec jointures multiples',
      'Créer des index pour optimiser les performances des requêtes volumineuses',
      'Sauvegarder et sécuriser les accès de bases de données de production'
    ],
    skills: ['SQL', 'PostgreSQL', 'Modélisation Merise', 'Optimisation', 'Bases Relationnelles'],
    prerequisites: ['Logique informatique de base'],
    modules: []
  },
  {
    id: 'c-marketing-digital',
    title: 'Marketing Digital & Visibilité en Ligne pour Entreprises',
    slug: 'marketing-digital-reseaux-sociaux-seo',
    category: 'Marketing digital',
    shortDescription: 'Développez l\'audience et les ventes d\'un business grâce aux réseaux sociaux, à la publicité et au SEO.',
    fullDescription: 'Apprenez à bâtir une stratégie de contenu gagnante sur Facebook, Instagram, LinkedIn et TikTok, à configurer des campagnes publicitaires ciblées avec Meta Ads Manager et à optimiser la présence locale sur Google My Business à Goma et dans la région des Grands Lacs.',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 42,
    level: 'Débutant',
    format: 'En ligne',
    priceUSD: 55,
    priceCDF: 154000,
    isPopular: false,
    isPublished: true,
    startDate: '2026-11-22',
    trainerId: 'u-trainer-1',
    trainerName: 'Benjamin Basoda',
    trainerRole: 'Stratège Digital & Designer',
    trainerAvatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
    objectives: [
      'Établir un calendrier éditorial percutant pour les réseaux sociaux',
      'Lancer des campagnes sponsorisées rentables sur Facebook et Instagram',
      'Suivre les conversions et analyser les statistiques de visite'
    ],
    skills: ['Meta Ads', 'Community Management', 'Copywriting', 'SEO Local', 'Canva Pro'],
    prerequisites: ['Utilisation régulière des réseaux sociaux'],
    modules: []
  },
  {
    id: 'c-creation-sites-cms',
    title: 'Création de Sites Web Professionnels avec WordPress & CMS',
    slug: 'creation-sites-web-wordpress-cms',
    category: 'Création de sites web',
    shortDescription: 'Concevez des sites vitrines et boutiques de commerce électronique sans coder grâce à WordPress et Elementor.',
    fullDescription: 'Idéal pour créer rapidement des sites web pour des PME, des hôtels, des ONG ou des boutiques en ligne. Vous apprendrez à installer WordPress, choisir et personnaliser des thèmes professionnels, configurer WooCommerce avec passerelle de paiement et sécuriser votre site sans avoir besoin de coder.',
    coverImage: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 45,
    level: 'Débutant',
    format: 'Hybride',
    priceUSD: 65,
    priceCDF: 182000,
    isPopular: true,
    isPublished: true,
    startDate: '2026-11-10',
    trainerId: 'u-trainer-1',
    trainerName: 'Benjamin Basoda',
    trainerRole: 'Formateur Web CMS & Graphisme',
    trainerAvatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
    objectives: [
      'Installer WordPress sur hébergement local et en ligne',
      'Construire des pages attrayantes par glisser-déposer avec Elementor',
      'Configurer une boutique en ligne WooCommerce et formulaire de contact'
    ],
    skills: ['WordPress', 'Elementor', 'WooCommerce', 'Hébergement Web', 'Sécurité CMS'],
    prerequisites: ['Navigation web de base'],
    modules: []
  },
  {
    id: 'c-initiation-info',
    title: 'Initiation à l\'Informatique & Prise en Main du Numérique',
    slug: 'initiation-informatique-debutant-goma',
    category: 'Initiation à l\'informatique',
    shortDescription: 'Faites vos premiers pas en toute confiance : clavier, souris, Windows, Internet et sécurité élémentaire.',
    fullDescription: 'Vous n\'avez jamais touché un ordinateur ou vous ressentez une appréhension ? Cette formation bienveillante et progressive vous apprend les bases indispensables : manipulation du clavier et de la souris, organisation des dossiers, navigation sur Internet, création d\'une boîte email et bonnes pratiques de sécurité.',
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 4,
    hoursTotal: 30,
    level: 'Débutant',
    format: 'Présentiel',
    priceUSD: 35,
    priceCDF: 98000,
    isPopular: false,
    isPublished: true,
    startDate: '2026-11-03',
    trainerId: 'u-trainer-2',
    trainerName: 'Daddy Akilimali',
    trainerRole: 'Pédagogue Numérique',
    objectives: [
      'Comprendre les composants de l\'ordinateur et les périphériques',
      'Organiser ses fichiers dans l\'explorateur Windows sans les perdre',
      'Envoyer et recevoir des e-mails avec pièces jointes professionnelles',
      'Se protéger contre les arnaques en ligne'
    ],
    skills: ['Windows', 'Gestion de Fichiers', 'Navigation Sécurisée', 'Messagerie Email'],
    prerequisites: ['Aucun prérequis. Ouvert à tous âges.'],
    modules: []
  },
  {
    id: 'c-adobe-ps-ai',
    title: 'Maîtrise Avancée Adobe Photoshop & Illustrator : Du Croquis à l\'Impression',
    slug: 'adobe-photoshop-illustrator-avance',
    category: 'Adobe Photoshop et Illustrator',
    shortDescription: 'Perfectionnez vos compétences graphiques avec des compositions complexes, masques avancés et packaging.',
    fullDescription: 'Pour ceux qui souhaitent transformer leur passion créative en métier rémunérateur. Ateliers pratiques de création de packaging de produits locaux, affiches grand format pour panneaux publicitaires de Goma, illustrations vectorielles et préparation de plaques d\'impression.',
    coverImage: 'https://images.unsplash.com/photo-1572044160445-b32bc20d75a8?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 48,
    level: 'Intermédiaire',
    format: 'Présentiel',
    priceUSD: 80,
    priceCDF: 224000,
    isPopular: false,
    isPublished: true,
    startDate: '2026-12-05',
    trainerId: 'u-trainer-1',
    trainerName: 'Benjamin Basoda',
    trainerRole: 'Lead Designer',
    trainerAvatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
    objectives: [
      'Réaliser des montages réalistes avec incrustation d\'ombres et lumière',
      'Concevoir des maquettes de packaging 3D vectorielles',
      'Automatiser les tâches répétitives avec les scripts Photoshop'
    ],
    skills: ['Photoshop Avancé', 'Illustrator Vectoriel', 'Packaging Design', 'Prépresse'],
    prerequisites: ['Avoir suivi les bases du design ou test de niveau'],
    modules: []
  },
  {
    id: 'c-info-generale',
    title: 'Informatique Générale & Culture Technologique',
    slug: 'informatique-generale-culture-technologique',
    category: 'Informatique générale',
    shortDescription: 'Comprenez le fonctionnement global de l\'informatique moderne, du matériel aux réseaux et au Cloud.',
    fullDescription: 'Une formation complète pour acquérir une compréhension globale et solide des technologies de l\'information. Idéale pour les étudiants universitaires et les professionnels devant dialoguer avec des équipes techniques ou gérer des projets informatiques.',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    durationWeeks: 6,
    hoursTotal: 40,
    level: 'Débutant',
    format: 'Hybride',
    priceUSD: 45,
    priceCDF: 126000,
    isPopular: false,
    isPublished: true,
    startDate: '2026-11-08',
    trainerId: 'u-trainer-1',
    trainerName: 'Benjamin Basoda',
    trainerRole: 'Formateur Principal',
    trainerAvatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
    objectives: [
      'Comprendre l\'architecture et les composants d\'un ordinateur',
      'Découvrir le fonctionnement d\'Internet, des adresses IP et des domaines',
      'Apprendre les concepts du Cloud computing et du stockage sécurisé'
    ],
    skills: ['Culture Numérique', 'Hardware Basics', 'Cloud & SaaS', 'Systèmes d\'exploitation'],
    prerequisites: ['Aucun prérequis particulier'],
    modules: []
  }
];

export const initialEnrollments: Enrollment[] = [];

export const initialCertificates: Certificate[] = [];

export const initialRegistrations: RegistrationRequest[] = [];

export const initialPayments: Payment[] = [];

export const initialAnnouncements: CourseAnnouncement[] = [
  {
    id: 'ann-1',
    title: 'Bienvenue à la session de Novembre 2026 au centre PYE !',
    content: 'Les inscriptions sont ouvertes pour toutes les formations en présentiel et hybrides. Pensez à récupérer vos identifiants d\'accès au labo informatique auprès de l\'administration.',
    publishedAt: '2026-10-18',
    trainerId: 'u-admin-1',
    trainerName: 'Alain Maboko (Directeur Général PYE)',
    isImportant: true
  },
  {
    id: 'ann-2',
    title: 'Atelier spécial : Collecte de Données Terrain avec KoboToolbox & ODK',
    content: 'Tous les samedis de 14h à 17h, atelier pratique de déploiement d\'enquêtes mobiles sur smartphones et tablettes.',
    publishedAt: '2026-10-19',
    trainerId: 'u-trainer-1',
    trainerName: 'Benjamin Basoda'
  }
];

export const initialSubmissions: ExerciseSubmission[] = [];

export const initialMessages: Message[] = [];

export const initialNews: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Lancement officiel des nouvelles sessions en Design Graphique & Collecte de Données à Goma',
    excerpt: 'PYE renforce son offre de formations pratiques avec des programmes certifiants adaptés aux besoins des ONG et entreprises.',
    content: 'Face à la demande croissante des organisations locales et humanitaires au Nord-Kivu, le centre PYE – COMPUTER SCIENCE inaugure sa session intensive. Les étudiants bénéficieront d\'équipements modernes et d\'un encadrement de haut niveau par Benjamin Basoda et Daddy Akilimali.',
    coverImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80',
    publishedAt: '2026-10-15',
    author: 'Direction PYE',
    category: 'Formations'
  },
  {
    id: 'news-2',
    title: 'Cérémonie de remise des certificats de la promotion Octobre 2026',
    excerpt: 'Plus de 80 lauréats ont reçu leurs diplômes officiels vérifiables par code QR.',
    content: 'Une cérémonie solennelle a réuni les apprenants, leurs familles et les représentants d\'entreprises partenaires de Goma au campus PYE Afia Bora.',
    coverImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80',
    publishedAt: '2026-10-10',
    author: 'Alain Maboko',
    category: 'Événements'
  }
];

export const initialFAQs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Où se situe exactement le centre PYE à Goma ?',
    answer: 'Notre centre est situé à Goma, quartier Afia Bora, Avenue Mukalayi, Entrée Idjwi Business.',
    category: 'Localisation'
  },
  {
    id: 'faq-2',
    question: 'Quels sont les numéros officiels et le courriel pour contacter PYE ?',
    answer: 'Vous pouvez joindre notre direction et secrétariat par appel ou WhatsApp au +243 981165850 ou au +243 972933051, et par courriel officiel à : promotingyoutheducation@gmail.com.',
    category: 'Contact'
  },
  {
    id: 'faq-3',
    question: 'Quelles sont les formations phares proposées ?',
    answer: 'Nos deux grandes spécialités en vedette sont le Design Graphique (Photoshop, Illustrator, Création visuelle) et la Collecte & Analyse de Données (KoboToolbox, ODK Collect, Excel Avancé, Power BI pour ONG et projets), en plus des formations en Bureautique, Réseaux Informatiques MikroTik/Cisco, Maintenance et Cybersécurité.',
    category: 'Formations'
  },
  {
    id: 'faq-4',
    question: 'Qui sont les formateurs principaux de PYE ?',
    answer: 'Le corps enseignant est dirigé par Benjamin Basoda (Expert en Design Graphique et Collecte de Données) et Daddy Akilimali (Expert en Réseaux Informatiques, Cybersécurité et Maintenance), sous la direction générale d\'Alain Maboko.',
    category: 'Pédagogie'
  },
  {
    id: 'faq-5',
    question: 'Puis-je suivre les cours à distance depuis chez moi ?',
    answer: 'Oui, PYE propose un mode d\'apprentissage hybride et 100% en ligne pour les personnes qui ne peuvent pas se déplacer quotidiennement.',
    category: 'Formations'
  },
  {
    id: 'faq-6',
    question: 'Les certificats délivrés sont-ils reconnus et vérifiables ?',
    answer: 'Absolument. Chaque certificat PYE possède un numéro unique d\'enregistrement et un code QR de vérification instantanée en ligne pour les recruteurs.',
    category: 'Certificats'
  }
];
