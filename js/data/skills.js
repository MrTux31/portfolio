/* Compétences techniques avec logos officiels locaux (Devicon & Simple Icons) */

export const SKILL_CATEGORIES = [
'Tout',
'Langages',
'Développement',
'Bases de données',
'Qualité et tests',
'Outils et environnement'
];

export const SKILLS = [
// Langages
{ name: 'Java', category: 'Langages', icon: 'assets/icons/java.svg' },
{ name: 'Python', category: 'Langages', icon: 'assets/icons/python.svg' },
{ name: 'TypeScript', category: 'Langages', icon: 'assets/icons/typescript.svg' },
{ name: 'C++', category: 'Langages', icon: 'assets/icons/cpp.svg' },
{ name: 'PHP', category: 'Langages', icon: 'assets/icons/php.svg' },
{ name: 'SQL', category: 'Langages', icon: 'assets/icons/sql.svg' },
{ name: 'Cypher', category: 'Langages', icon: 'assets/icons/cypher.svg' },
{ name: 'HTML', category: 'Langages', icon: 'assets/icons/html.svg' },
{ name: 'CSS', category: 'Langages', icon: 'assets/icons/css.svg' },
{ name: 'Bash', category: 'Langages', icon: 'assets/icons/bash.svg' },

// Développement
{ name: 'Angular', category: 'Développement', icon: 'assets/icons/angular.svg' },
{ name: 'Vue.js', category: 'Développement', icon: 'assets/icons/vue.svg' },
{ name: 'Django', category: 'Développement', icon: 'assets/icons/django.svg' },
{ name: 'Symfony', category: 'Développement', icon: 'assets/icons/symfony.svg' },
{ name: 'JavaFX', category: 'Développement', icon: 'assets/icons/javafx.svg' },
{ name: 'Qt', category: 'Développement', icon: 'assets/icons/qt.svg' },
{ name: 'Godot', category: 'Développement', icon: 'assets/icons/godot.svg' },
{ name: 'PlatformIO', category: 'Développement', icon: 'assets/icons/platformio.svg' },
{ name: 'MQTT', category: 'Développement', icon: 'assets/icons/mqtt.svg' },

// Bases de données
{ name: 'Oracle Database', category: 'Bases de données', icon: 'assets/icons/oracle.svg' },
{ name: 'MySQL', category: 'Bases de données', icon: 'assets/icons/mysql.svg' },
{ name: 'MariaDB', category: 'Bases de données', icon: 'assets/icons/mariadb.svg' },
{ name: 'Neo4j', category: 'Bases de données', icon: 'assets/icons/neo4j.svg' },

// Qualité et tests
{ name: 'JUnit', category: 'Qualité et tests', icon: 'assets/icons/junit.svg' },
{ name: 'pytest', category: 'Qualité et tests', icon: 'assets/icons/pytest.svg' },
{ name: 'unittest', category: 'Qualité et tests', icon: 'assets/icons/unittest.svg' },
{ name: 'Vitest', category: 'Qualité et tests', icon: 'assets/icons/vitest.svg' },
{ name: 'Cypress', category: 'Qualité et tests', icon: 'assets/icons/cypress.svg' },
{ name: 'GitLab CI', category: 'Qualité et tests', icon: 'assets/icons/gitlabci.svg' },

// Outils et environnement
{ name: 'Git', category: 'Outils et environnement', icon: 'assets/icons/git.svg' },
{ name: 'GitHub', category: 'Outils et environnement', icon: 'assets/icons/github.svg' },
{ name: 'GitLab', category: 'Outils et environnement', icon: 'assets/icons/gitlab.svg' },
{ name: 'Maven', category: 'Outils et environnement', icon: 'assets/icons/maven.svg' },
{ name: 'Poetry', category: 'Outils et environnement', icon: 'assets/icons/poetry.svg' },
{ name: 'Linux', category: 'Outils et environnement', icon: 'assets/icons/linux.svg' },
{ name: 'Windows', category: 'Outils et environnement', icon: 'assets/icons/windows.svg' },
{ name: 'Docker', category: 'Outils et environnement', icon: 'assets/icons/docker.svg' },
{ name: 'VS Code', category: 'Outils et environnement', icon: 'assets/icons/vscode.svg' },
{ name: 'HTTP', category: 'Outils et environnement', icon: 'assets/icons/http.svg' },
{ name: 'SSH', category: 'Outils et environnement', icon: 'assets/icons/ssh.svg' },
{ name: 'SFTP', category: 'Outils et environnement', icon: 'assets/icons/sftp.svg' }
];

/* Bloc statique sous la grille — non cliquable, indépendant des filtres */
export const METHODS = [
{
index: '01',
variant: 'arch',
title: 'Architecture',
description: 'Je conçois pour que le code reste facile à faire évoluer.',
icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="3" width="6" height="6" rx="1.5"/><rect x="9" y="15" width="6" height="6" rx="1.5"/><path d="M6 9v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9"/><path d="M12 14v1"/></svg>`,
items: ['SOLID', 'Design patterns', 'MVC', 'Architectures modulaires', 'UML']
},
{
index: '02',
variant: 'agile',
title: 'Gestion de projet',
description: 'J’avance par sprints courts, avec des retours réguliers.',
icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>`,
items: ['Scrum', 'Product backlog', 'User stories', 'Points client']
},
{
index: '03',
variant: 'doc',
title: 'Documentation',
description: 'J’écris pour les développeurs comme pour les utilisateurs.',
icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/></svg>`,
items: ['Documentation technique', 'Documentation utilisateur']
}
];

export const MARQUEE_TECHS = [
'Python', 'Java', 'TypeScript', 'C++', 'Vue.js', 'Django', 'Qt', 'Docker',
'GitLab CI', 'Oracle Database', 'Neo4j', 'Godot', 'Linux', 'Git'
];
