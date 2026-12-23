/* Données des expériences professionnelles extraites de Portfolio - plan.pdf et projets.pdf
Les logos officiels (champ `logo`) servent uniquement d’illustration sur les cartes
et ne sont jamais ajoutés aux visionneuses d’images des modales. */

export const EXPERIENCES = [
{
id: 'stage-airbus',
type: 'experience',
company: 'Airbus',
logo: 'assets/icons/airbus.svg',
logoAlt: 'Logo Airbus',
title: 'Stage Airbus — Développement logiciel pour les moyens d’essais en vol',
shortRole: 'Développement logiciel · Moyens d’essais en vol',
period: 'Mars 2026 – Mai 2026',
context: '2ème année de BUT Informatique · Stage',
status: 'completed',
statusLabel: 'Réalisé',
summary:
'Refonte complète d’un outil interne (anciennement Java, ~20 ans) permettant de générer et d’archiver des packages logiciels destinés aux essais en vol.',
description:
'Refonte d’un outil interne permettant de générer et d’archiver des packages logiciels destinés aux essais en vol. L’ancienne application Java, vieille d’environ 20 ans, était devenue difficile à maintenir.',
highlights: [
'Réécriture complète de l’application en Python, en repartant de zéro.',
'Génération automatique de packages à partir d’un fichier de configuration.',
'Archivage versionné des packages sur un serveur SFTP.',
'Développement d’une interface graphique en C++/Qt et d’une interface en ligne de commande (CLI).',
'Mise en place d’une architecture modulaire s’appuyant sur les principes SOLID et les patterns Factory, Singleton, Strategy et Facade.',
'Rédaction de tests unitaires ainsi que de documentations technique et utilisateur.'
],
challenge:
'Travailler dans un environnement ancien (Python 2.6, Red Hat 5), sans bibliothèque Python adaptée aux transferts SFTP. Contournement mis en place via des commandes système et un script Bash s’appuyant sur le logiciel lftp.',
result:
'Objectifs de développement atteints, avec environ 3 300 lignes de code et 433 cas de test.',
metrics: ['~3 300 lignes', '433 tests', 'Python 2.6 · Qt'],
technologies: ['Python', 'C++', 'Qt', 'Bash', 'unittest', 'Linux', 'SFTP', 'SSH', 'Git', 'GitHub'],
images: [
{
src: 'assets/images/airbus-architecture.webp',
caption: 'Schéma d’architecture de l’application'
},
{
src: 'assets/images/airbus-generer-package.webp',
caption: 'Fenêtre pour générer un package'
},
{
src: 'assets/images/airbus-selection-config.webp',
caption: 'Sélection d’un fichier de configuration'
},
{
src: 'assets/images/airbus-chargement-config.webp',
caption: 'Chargement d’un fichier de configuration dans l’application'
},
{
src: 'assets/images/airbus-archivage.webp',
caption: 'Fenêtre pour l’archivage versionné de packages'
},
{
src: 'assets/images/airbus-contenu-package.webp',
caption: 'Exemple de contenu d’un package'
}
],
links: []
},
{
id: 'stage-thales',
type: 'experience',
company: 'Thales',
logo: 'assets/icons/thales.svg',
logoAlt: 'Logo Thales',
title: 'Stage Thales — Visualisation de données de vol',
shortRole: 'Développement logiciel · Visualisation de données de vol',
period: 'Mars 2027 – Août 2027',
context: '3ème année de BUT Informatique · Stage à venir',
status: 'upcoming',
statusLabel: 'À venir',
summary:
'Stage de développement dédié à la visualisation de données de vol prévu de mars à août 2027.',
description: 'Stage à venir — aucun contenu détaillé pour l’instant.',
highlights: [],
challenge: '',
result: '',
metrics: ['6 mois', 'Données de vol'],
technologies: [],
images: [],
links: []
}
];
