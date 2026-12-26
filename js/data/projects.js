export const PROJECTS = [
  {
    id: 'smartalarm',
    title: 'SmartAlarm',
    subtitle:
      'Alarme connectée autonome sur ESP32 : détection par zones, sirène et pilotage à distance avec Blynk.',
    context: 'Projet personnel · Juin – Août 2026',
    yearTag: 'Projet perso',
    categories: ['Embarqué & IoT', 'C++'],
    summary:
      'Conception et développement d’une alarme domestique connectée autonome basée sur un ESP32 avec pilotage à distance via Blynk.',
    description:
      'Conception et développement d’une alarme domestique connectée autonome basée sur un ESP32, permettant de surveiller des zones de détection et de contrôler le système à distance.',
    highlights: [
      'Développement du système embarqué en C++ avec le framework Arduino.',
      'Gestion des zones de détection, de l’état de l’alarme et du déclenchement de la sirène.',
      'Intégration de Blynk pour piloter l’alarme depuis un smartphone ou un ordinateur (armement, désarmement et notifications).',
      'Organisation du code en composants modulaires pour faciliter la maintenance et les évolutions.',
    ],
    challenge: '',
    result: '',
    organization: '',
    technologies: ['C++', 'ESP32', 'Arduino', 'Blynk', 'IoT', 'PlatformIO', 'VS Code'],
    filterTags: ['Embarqué & IoT'],
    cover: 'assets/images/smartalarm-modele-3d.webp',
    images: [
      {
        src: 'assets/images/smartalarm-carte-electronique.webp',
        caption: 'Carte électronique de l’alarme, montage complet avec l’ESP32',
      },
      {
        src: 'assets/images/smartalarm-interface-blynk.webp',
        caption: 'Page de gestion de l’alarme sur ordinateur',
      },
      {
        src: 'assets/images/smartalarm-application-mobile.webp',
        caption:
          'Contrôle de l’alarme via l’application mobile : état de l’alarme, boucle ouverte et boutons pour armer, désarmer ou tester l’alarme.',
      },
      { src: 'assets/images/smartalarm-modele-3d.webp', caption: 'Modèle 3D de la carte créée' },
    ],
    links: [
      {
        label: 'Code source (GitHub)',
        url: 'https://github.com/MrTux31/SmartAlarm-ESP32/tree/main',
      },
    ],
  },
  {
    id: 'panographe',
    title: 'Panographe',
    subtitle:
      'Annotation collaborative de photos Panoramax en temps réel, avec Vue.js, Django et WebSockets.',
    context: 'Projet BUT 3 · Équipe de 4 (client IGN / Panoramax)',
    yearTag: 'BUT3',
    categories: ['Web', 'Python', 'TypeScript'],
    summary:
      'Application web collaborative permettant d’annoter et de partager des dessins en temps réel sur des photos panoramiques Panoramax.',
    description:
      'Développement d’une application web d’annotation collaborative de photos panoramiques issues de Panoramax, une plateforme open source de partage d’images de terrain développée par l’IGN. Le projet a été réalisé pour l’équipe Panoramax et permet de dessiner directement sur les photos et de partager ses annotations.',
    highlights: [
      'Développement du système d’annotation sur les photos panoramiques avec Vue.js et TypeScript.',
      'Conception d’une API REST avec Django pour la gestion et la sauvegarde des dessins.',
      'Mise en place du partage des annotations via des liens.',
      'Développement de fonctionnalités collaboratives permettant à plusieurs utilisateurs de dessiner en temps réel grâce aux WebSockets.',
      'Intégration de l’authentification via OpenStreetMap et gestion d’une galerie personnelle de créations.',
      'Mise en place de tests unitaires frontend, tests backend pour l’API ainsi que d’une CI sur GitLab pour automatiser le lancement des tests.',
      'Rédaction d’une documentation technique pour les développeurs.',
    ],
    challenge:
      'Intégrer un système d’annotation à une visionneuse de photos panoramiques existante, tout en permettant la synchronisation des dessins entre plusieurs utilisateurs en temps réel.',
    result: '',
    organization:
      'Travail en équipe selon la méthode Scrum, réparti sur 6 sprints, avec gestion du backlog sur GitLab et échanges réguliers avec le client.',
    technologies: [
      'Vue.js',
      'TypeScript',
      'Python',
      'Django',
      'API REST',
      'WebSockets',
      'OpenStreetMap',
      'HTML',
      'CSS',
      'HTTP',
      'SSH',
      'Docker',
      'Poetry',
      'GitLab CI',
      'GitLab',
      'Git',
      'UML',
      'VS Code',
      'MobaXterm',
    ],
    filterTags: ['Web'],
    cover: 'assets/images/panographe-outil-dessin.webp',
    images: [
      { src: 'assets/images/panographe-outil-dessin.webp', caption: 'Outil de dessin' },
      { src: 'assets/images/panographe-affichage-dessin.webp', caption: 'Affichage d’un dessin' },
      {
        src: 'assets/images/panographe-galerie.webp',
        caption: 'Galerie pour retrouver ses dessins',
      },
      {
        src: 'assets/images/panographe-uml.webp',
        caption: 'Diagramme de classes UML de la base de données réalisée',
      },
    ],
    links: [
      { label: 'Accéder à l’application', url: 'http://panographe.panoramax.fr' },
      {
        label: 'Code source (GitLab)',
        url: 'https://gitlab.com/quentstarwars/Projet-Gribouillage',
      },
    ],
  },
  {
    id: 'bomberman-3d',
    title: 'Bomberman 3D',
    subtitle: 'Bomberman revisité en 3D avec Godot : modes solo et 2 joueurs, bonus et explosions.',
    context: 'Projet BUT 3 · Équipe de 4',
    yearTag: 'BUT3',
    categories: ['Jeu vidéo'],
    summary:
      'Jeu inspiré de Bomberman en 3D sous Godot avec modes solo et deux joueurs, bonus, explosions et écrans de fin de partie.',
    description:
      'Développement en équipe de quatre d’un jeu vidéo inspiré de Bomberman avec le moteur Godot. Le jeu propose des mécaniques de déplacement, de pose de bombes et d’élimination d’ennemis, avec un mode solo et un mode deux joueurs.',
    highlights: [
      'Développement des mécaniques de déplacement du joueur et gestion des collisions avec les murs.',
      'Mise en place du suivi de la caméra et gestion des limites des niveaux.',
      'Développement du système de pose de bombes et de destruction des murs.',
      'Gestion du système de vies, des dégâts, de la réapparition et de la fin de partie.',
      'Implémentation de bonus permettant d’augmenter le nombre de bombes et leur portée d’explosion.',
      'Participation au développement du mode deux joueurs : intégration d’un second joueur et gestion des conditions de victoire et de défaite.',
      'Développement des écrans de victoire et de défaite selon l’issue de la partie.',
    ],
    challenge: '',
    result: '',
    organization: '',
    technologies: ['Godot', 'GDScript', 'Git', 'GitHub'],
    filterTags: ['Jeu vidéo'],
    cover: 'assets/images/bomberman-1-joueur.webp',
    images: [
      { src: 'assets/images/bomberman-1-joueur.webp', caption: 'Partie à 1 joueur' },
      { src: 'assets/images/bomberman-2-joueurs.webp', caption: 'Partie à 2 joueurs' },
    ],
    links: [
      { label: 'Code source (GitHub)', url: 'https://github.com/MrTux31/Ultimate-Bomber-Guy-3D' },
    ],
  },
  {
    id: 'ordonnancement',
    title: 'Simulateur d’ordonnancement de processus',
    subtitle:
      'Simulateur d’ordonnancement de processus en JavaFX et Python : diagrammes de Gantt et comparaison FIFO, Round Robin et Priorité.',
    context: 'Projet BUT 2 · Équipe de 4',
    yearTag: 'BUT2',
    categories: ['Java', 'Python'],
    summary:
      'Simulation, visualisation par diagrammes de Gantt et comparaison des algorithmes FIFO, Round Robin et Priorité.',
    description:
      'Développement d’une application permettant de simuler, visualiser et comparer différents algorithmes d’ordonnancement de processus. L’application repose sur une architecture combinant une interface graphique Java et un moteur de simulation Python.',
    highlights: [
      'Développement d’une interface graphique avec JavaFX pour configurer et lancer les simulations.',
      'Implémentation en Python de plusieurs algorithmes d’ordonnancement : FIFO, Round Robin et Priorité.',
      'Mise en place de la communication entre Java et Python à travers des fichiers JSON et CSV.',
      'Génération de diagrammes de Gantt pour visualiser l’exécution des processus sur les processeurs.',
      'Calcul et comparaison de métriques : temps d’attente moyen, temps de réponse moyen et makespan.',
      'Gestion des paramètres de simulation, notamment le nombre de processeurs, les ressources disponibles et le quantum.',
    ],
    challenge:
      'Faire communiquer deux applications développées dans des langages différents et assurer la cohérence des données échangées pour permettre la visualisation et la comparaison des simulations.',
    result: '',
    organization: '',
    technologies: ['Java', 'JavaFX', 'Python', 'Maven', 'JSON', 'CSV', 'Git', 'GitHub', 'VS Code'],
    filterTags: ['Applications de bureau'],
    cover: 'assets/images/ordonnancement-gantt-processeur.webp',
    images: [
      {
        src: 'assets/images/ordonnancement-gantt-processeur.webp',
        caption: 'Diagrammes de Gantt comparant différents algorithmes par processeur',
      },
      {
        src: 'assets/images/ordonnancement-gantt-processus.webp',
        caption: 'Affichage des diagrammes de Gantt par processus',
      },
      {
        src: 'assets/images/ordonnancement-configuration-ordonnanceur.png',
        caption:
          'Fenêtre de gestion de la configuration de l’ordonnanceur : fichiers d’entrée, choix des algorithmes et enregistrement des résultats.',
      },
      {
        src: 'assets/images/ordonnancement-details-processus.png',
        caption:
          'Affichage détaillé des informations d’un processus : informations générales et résultats d’exécution pour chaque algorithme (Round Robin, FIFO, Priorité).',
      },
    ],
    links: [
      {
        label: 'Code source (GitHub)',
        url: 'https://github.com/MrTux31/Application-Processus-Java-Python',
      },
    ],
  },
  {
    id: 'ecommerce-php',
    title: 'Site web d’e-commerce',
    subtitle:
      'Site e-commerce en PHP et Oracle SQL : catalogue, commandes, avis, suivi de livraisons et administration.',
    context: 'Projet BUT 2 · Équipe de 4',
    yearTag: 'BUT2',
    categories: ['Web', 'SQL & BDD'],
    summary:
      'Plateforme e-commerce PHP/Oracle SQL complète avec parcours d’achat, suivi de livraisons et gestion de stocks.',
    description:
      'Développement en équipe de quatre d’un site web e-commerce en PHP, répondant au cahier des charges d’un client fictif. L’application permet aux clients de consulter un catalogue de produits, de passer des commandes et de suivre leurs achats, tout en proposant une interface d’administration.',
    highlights: [
      'Développement des fonctionnalités de gestion des comptes clients, des commandes et des avis clients.',
      'Mise en place du parcours d’achat et du suivi des livraisons.',
      'Développement d’un espace d’administration pour la réception des commandes, la gestion des stocks et le suivi du chiffre d’affaires.',
      'Modélisation et conception d’une base de données relationnelle, puis implémentation sous Oracle SQL.',
      'Réalisation de maquettes et définition d’une charte graphique pour valider les besoins du client.',
    ],
    challenge: '',
    result: '',
    organization: '',
    technologies: [
      'PHP',
      'SQL',
      'Oracle SQL',
      'Oracle Database',
      'MariaDB',
      'HTML',
      'CSS',
      'Git',
      'GitHub',
      'UML',
      'VS Code',
    ],
    filterTags: ['Web', 'Bases de données'],
    cover: 'assets/images/ecommerce-produit.webp',
    images: [
      { src: 'assets/images/ecommerce-catalogue.webp', caption: 'Catalogue de produits' },
      { src: 'assets/images/ecommerce-produit.webp', caption: 'Page d’un produit' },
      { src: 'assets/images/ecommerce-achat.webp', caption: 'Effectuer l’achat' },
      {
        src: 'assets/images/ecommerce-suivi-commandes.webp',
        caption: 'Suivi des commandes du client',
      },
      { src: 'assets/images/ecommerce-detail-commande.webp', caption: 'Détail d’une commande' },
      { src: 'assets/images/ecommerce-depot-avis-1.webp', caption: 'Dépôt d’avis — formulaire' },
      { src: 'assets/images/ecommerce-depot-avis-2.webp', caption: 'Dépôt d’avis — affichage' },
      {
        src: 'assets/images/ecommerce-uml.webp',
        caption: 'Diagramme des classes de la base de données',
      },
    ],
    links: [
      {
        label: 'Code source (GitHub)',
        url: 'https://github.com/MrTux31/Site-e-commerce-PHP/tree/main',
      },
    ],
  },
  {
    id: 'gestion-tournois',
    title: 'Application de gestion de tournois',
    subtitle:
      'Gestion de tournois e-sport en JavaFX et Oracle SQL : compétitions, équipes et joueurs.',
    context: 'Projet BUT 1 · Équipe de 4 (chef de projet)',
    yearTag: 'BUT1',
    categories: ['Java', 'SQL & BDD'],
    summary:
      'Évolution d’une application existante JavaFX/Oracle SQL pour organiser compétitions, joueurs et équipes e-sport.',
    description:
      'Développement en équipe de quatre d’une application de gestion de tournois e-sport pour une entreprise fictive. Le projet consistait à faire évoluer une application existante afin de faciliter l’organisation des compétitions, la gestion des joueurs, des équipes et des tournois.',
    highlights: [
      'Développement de fonctionnalités de gestion selon le modèle CRUD (création, consultation, modification et suppression).',
      'Conception et évolution de l’interface graphique avec JavaFX.',
      'Conception de diagrammes UML, notamment des diagrammes de cas d’utilisation.',
      'Participation à la définition des besoins fonctionnels et à la rédaction du cahier des charges.',
      'Gestion des interactions avec une base de données Oracle existante.',
      'Réalisation de maquettes pour définir et valider l’interface utilisateur.',
      'Rédaction de la documentation technique, utilisateur et des cahiers de tests.',
    ],
    challenge: '',
    result: '',
    organization:
      'Travail en équipe avec répartition des tâches, gestion du projet en tant que chef de projet et suivi de l’avancement avec des diagrammes de Gantt et GitHub.',
    technologies: [
      'Java',
      'JavaFX',
      'Oracle SQL',
      'UML',
      'Maven',
      'Git',
      'GitHub',
      'ProjectLibre',
      'VS Code',
    ],
    filterTags: ['Applications de bureau', 'Bases de données'],
    cover: 'assets/images/tournois-affichage-joueur.webp',
    images: [
      { src: 'assets/images/tournois-affichage-joueur.webp', caption: 'Affichage d’un joueur' },
      { src: 'assets/images/tournois-suppression-joueur.webp', caption: 'Suppression d’un joueur' },
      {
        src: 'assets/images/tournois-affichage-equipe.webp',
        caption: 'Affichage d’une équipe des tournois',
      },
      {
        src: 'assets/images/tournois-uml-cas-utilisation.webp',
        caption: 'Modélisation de cas d’utilisation en UML',
      },
    ],
    links: [
      {
        label: 'Code source (GitHub)',
        url: 'https://github.com/MrTux31/Application-Gestion-de-Tournois-Projet-IUT-/tree/main',
      },
    ],
  },
  {
    id: 'bdd-damart',
    title: "Conception d'une base de données",
    subtitle:
      'Base de données des bons de commande de la boutique DAMART : modélisation UML et implémentation sous Oracle SQL.',
    context: 'Projet BUT 1',
    yearTag: 'BUT1',
    categories: ['SQL & BDD'],
    summary:
      'Modélisation UML, dictionnaire de données et implémentation relationnelle sous Oracle SQL à partir d’un besoin client.',
    description:
      'Conception et réalisation d’une base de données répondant aux besoins de gestion des bons de commande de l’entreprise DAMART, à partir d’un cahier des charges client.',
    highlights: [
      'Analyse du besoin client et identification des données nécessaires à la gestion des bons de commande.',
      'Modélisation de la base de données à l’aide d’un diagramme UML.',
      'Élaboration d’un dictionnaire de données décrivant les entités, attributs et contraintes.',
      'Traduction du modèle théorique en une base de données relationnelle.',
      'Implémentation de la base de données en SQL avec Oracle.',
      'Insertion de données pour alimenter la base et permettre son exploitation.',
    ],
    challenge: '',
    result: '',
    organization: '',
    technologies: ['Oracle Database', 'Oracle SQL', 'SQL', 'UML', 'VS Code'],
    filterTags: ['Bases de données'],
    cover: 'assets/images/damart-uml-classes.webp',
    images: [
      {
        src: 'assets/images/damart-uml-classes.webp',
        caption: 'Diagramme de classes de la base de données',
      },
      {
        src: 'assets/images/damart-dictionnaire-donnees.webp',
        caption: 'Extrait du dictionnaire de données',
      },
      {
        src: 'assets/images/damart-implementation-sql.webp',
        caption: 'Implémentation de la base de données en SQL',
      },
    ],
    links: [],
  },
  {
    id: 'recueil-besoins-client',
    title: 'Recueil de besoins d’un client réel',
    subtitle:
      'Conception d’une plateforme web de jeu de rôle asynchrone assistée par IA pour l’auteur de jeux de rôle Fibre Tigre.',
    context: 'Projet BUT 1 · Équipe de 3 (client Fibre Tigre)',
    yearTag: 'BUT1',
    categories: ['Gestion de projet'],
    summary:
      'Recueil et analyse des besoins d’un client réel, puis conception d’une solution de plateforme web de jeu de rôle asynchrone intégrant une assistance par intelligence artificielle.',
    description:
      'Projet universitaire consistant à identifier un client réel, comprendre ses besoins et concevoir une solution adaptée, sans réaliser son développement. Nous avons travaillé avec Fibre Tigre, auteur de jeux de rôle, autour de la conception d’une plateforme web de jeu de rôle asynchrone intégrant une assistance par intelligence artificielle.',
    highlights: [
      'Recueil et analyse des besoins du client à travers un entretien, puis formalisation des attentes et des contraintes.',
      'Rédaction de cas d’utilisation (Use Cases) décrivant les interactions entre joueurs, maîtres du jeu et système.',
      'Conception de parcours utilisateurs (User Flows) pour les principales fonctionnalités : création d’une partie, participation à une aventure et gestion des sessions.',
      'Réalisation de personae et de maquettes d’interfaces pour les joueurs et les maîtres du jeu.',
      'Proposition d’un système basé sur un modèle de langage (LLM) pour préparer des réponses narratives aux actions des joueurs.',
      'Rédaction d’un dossier de synthèse présentant les besoins recueillis et la solution proposée (avec les use cases, user flows…), accompagné d’une vidéo de présentation du projet destinée au client.',
    ],
    challenge:
      'Concevoir une assistance par IA capable d’alléger le travail des maîtres du jeu sans leur retirer le contrôle de l’expérience narrative. Le système proposé leur permet de vérifier, modifier et valider chaque réponse générée avant son envoi.',
    result: '',
    organization:
      'Projet réalisé en équipe de 3 sur 6 semaines, avec une répartition des livrables et un suivi des tâches à l’aide d’un diagramme de Gantt. Échanges avec le client par e-mail et visioconférence, et collaboration via Discord et Google Docs.',
    technologies: [
      'StarUML',
      'Mockplus',
      'Canva',
      'Paint',
      'Google Docs',
      'Audacity',
      'UML',
      'LLM',
    ],
    filterTags: ['Gestion de projet'],
    cover: 'assets/images/weboroles-maquette-jeu.webp',
    images: [
      {
        src: 'assets/images/weboroles-maquette-jeu.webp',
        caption:
          'Maquette réalisée représentant la page de jeu d’un joueur : fiche et inventaire du personnage, échanges avec le maître du jeu et chat hors jeu.',
      },
      {
        src: 'assets/images/weboroles-userflow.png',
        caption:
          'User flow réalisé représentant le déroulement d’un tour de jeu : connexion, vérification de l’abonnement, actions du joueur et réponses du maître du jeu.',
      },
      {
        src: 'assets/images/weboroles-persona.webp',
        caption:
          'Persona réalisé représentant Mathieu, 28 ans, développeur informatique et joueur de jeu de rôle.',
      },
      {
        src: 'assets/images/weboroles-use-case-creation-session.webp',
        caption:
          'Cas d’utilisation réalisé représentant la création d’une session de jeu, avec le joueur et le maître du jeu.',
      },
      {
        src: 'assets/images/weboroles-user-stories.webp',
        caption:
          'User stories réalisées pour le maître du jeu, le joueur en groupe et le joueur seul.',
      },
    ],
    links: [],
  },
  {
    id: 'flopedt',
    title: 'Contribution à un projet open source : FlopEDT',
    subtitle:
      'Contribution au projet open source FlopEDT, une application de gestion des emplois du temps : administration CRUD des attributs des salles, côté frontend en Vue.js et TypeScript.',
    context: 'Projet BUT 2 · Équipe de 3 (projet open source FlopEDT)',
    yearTag: 'BUT2',
    categories: ['Web', 'TypeScript', 'Vue.js'],
    summary:
      'Intégration d’une fonctionnalité d’administration permettant de gérer les caractéristiques des salles de cours (capacité, vidéoprojecteur, nombre de prises, etc.) à travers un CRUD, en s’appuyant sur l’API backend existante.',
    description:
      'Contribution au projet open source FlopEDT, une application de gestion des emplois du temps. L’objectif était d’intégrer une fonctionnalité d’administration permettant de gérer les caractéristiques des salles de cours (capacité, vidéoprojecteur, nombre de prises, etc.) à travers un CRUD. Le travail portait exclusivement sur le frontend, en s’appuyant sur une API backend déjà existante.',
    highlights: [
      'Étude de l’application existante et prise en main de son architecture et de son organisation.',
      'Analyse de l’API interne et compréhension de son fonctionnement pour exploiter les services backend existants.',
      'Développement et intégration d’une interface CRUD permettant de consulter, créer, modifier et supprimer des attributs de salles.',
      'Réalisation des interfaces de consultation, de création et de modification des attributs.',
      'Modélisation des cas d’utilisation du CRUD à l’aide de diagrammes UML.',
      'Mise en place de tests avec Vitest.',
    ],
    challenge:
      'Intervenir dans une base de code existante et complexe, développée par plusieurs contributeurs. Il a fallu comprendre l’architecture du projet, identifier les bons emplacements pour intégrer notre code. Nous devions également exploiter l’API interne, respecter les conventions de développement ainsi que les règles de contribution imposées par le projet. L’enjeu était d’intégrer notre fonctionnalité de manière cohérente avec l’existant.',
    result: '',
    organization: '',
    technologies: ['Vue.js', 'TypeScript', 'HTML', 'CSS', 'Vitest', 'Docker', 'UML', 'VS Code'],
    filterTags: ['Web'],
    cover: 'assets/images/flopedt-liste-attributs.png',
    images: [
      {
        src: 'assets/images/flopedt-liste-attributs.png',
        caption:
          'Page permettant de visualiser la liste des attributs des salles, avec les actions pour les modifier ou les supprimer et le bouton pour en ajouter un.',
      },
      {
        src: 'assets/images/flopedt-creation-attribut.png',
        caption: 'Fenêtre permettant la création d’un attribut.',
      },
      {
        src: 'assets/images/flopedt-maj-attribut.png',
        caption: 'Fenêtre permettant de mettre à jour un attribut.',
      },
      {
        src: 'assets/images/flopedt-uml-cas-utilisation.png',
        caption:
          'Diagramme UML représentant les cas d’utilisation du CRUD de gestion des attributs.',
      },
    ],
    links: [
      {
        label: 'Code source (Framagit)',
        url: 'https://framagit.org/MrTux31/FlOpEDT',
      },
    ],
  },
];
export const PROJECT_FILTERS = [
  'Tous',
  'Web',
  'Applications de bureau',
  'Bases de données',
  'Embarqué & IoT',
  'Gestion de projet',
  'Jeu vidéo',
];
