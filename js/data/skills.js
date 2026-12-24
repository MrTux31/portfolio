const I=(n)=>'assets/icons/'+n+'.svg';
export const SKILL_CATEGORIES = ['Tout', 'Langages', 'Développement', 'Bases de données', 'Outils et environnement'];
export const SKILLS = [
{name:'Python',category:'Langages',icon:I('python')},
{name:'Java',category:'Langages',icon:I('java')},
{name:'C++',category:'Langages',icon:I('cpp')},
{name:'TypeScript',category:'Langages',icon:I('typescript')},
{name:'PHP',category:'Langages',icon:I('php')},
{name:'Bash',category:'Langages',icon:I('bash')},
{name:'HTML',category:'Langages',icon:I('html')},
{name:'CSS',category:'Langages',icon:I('css')},
{name:'GDScript',category:'Langages',icon:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23478cbf'/%3E%3Cpath d='M17 8h21l11 11v34a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z' fill='%23fff'/%3E%3Cpath d='M38 8v8a3 3 0 0 0 3 3h8z' fill='%23bcd9ec'/%3E%3Cg transform='translate(21 21) scale(1.35)' fill='%23478cbf'%3E%3Cpath d='m7 1-.565 2.258a5 5 0 0 0-.689.28L3.758 2.343 2.344 3.758l1.195 1.994a5 5 0 0 0-.285.685L1 7v2l2.258.564a5 5 0 0 0 .279.688l-1.193 1.99 1.414 1.414 1.994-1.195a5 5 0 0 0 .685.285L7 15h2l.564-2.258a5 5 0 0 0 .688-.28l1.99 1.194 1.414-1.414-1.195-1.994a5 5 0 0 0 .285-.685L15 9V7l-2.258-.564a5 5 0 0 0-.28-.688l1.194-1.99-1.414-1.414-1.994 1.195a5 5 0 0 0-.686-.285L9 1H7zm1 5a2 2 0 0 1 0 4 2 2 0 0 1 0-4z'/%3E%3C/g%3E%3C/svg%3E"},
{name:'Vue.js',category:'Développement',icon:I('vue')},
{name:'Angular',category:'Développement',icon:I('angular')},
{name:'Django',category:'Développement',icon:I('django')},
{name:'Symfony',category:'Développement',icon:I('symfony')},
{name:'Qt',category:'Développement',icon:I('qt')},
{name:'JavaFX',category:'Développement',icon:I('javafx')},
{name:'Godot',category:'Développement',icon:I('godot')},

{name:'Arduino',category:'Développement',icon:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M32 32c-4.6-7.8-9.5-12.5-17-12.5a12.5 12.5 0 0 0 0 25c7.5 0 12.4-4.7 17-12.5zm0 0c4.6-7.8 9.5-12.5 17-12.5a12.5 12.5 0 0 1 0 25c-7.5 0-12.4-4.7-17-12.5z' fill='none' stroke='%2300979D' stroke-width='4.4' stroke-linejoin='round'/%3E%3Cpath d='M10.5 32h9M15 27.5v9M44 32h10' fill='none' stroke='%2300979D' stroke-width='3.6' stroke-linecap='round'/%3E%3C/svg%3E"},
{name:'Blynk',category:'Développement', icon:I('blynk')},
{name:'SQL',category:'Bases de données',icon:I('sql')},
{name:'Oracle Database',category:'Bases de données',icon:I('oracle')},
{name:'MariaDB',category:'Bases de données',icon:I('mariadb')},
{name:'MySQL',category:'Bases de données',icon:I('mysql')},
{name:'Neo4j',category:'Bases de données',icon:I('neo4j')},
{name:'Cypher',category:'Bases de données',icon:I('cypher')},
{name:'Git',category:'Outils et environnement',icon:I('git')},
{name:'GitHub',category:'Outils et environnement',icon:I('github')},
{name:'GitLab',category:'Outils et environnement',icon:I('gitlab')},
{name:'GitLab CI',category:'Outils et environnement',icon:I('gitlabci')},
{name:'Docker',category:'Outils et environnement',icon:I('docker')},
{name:'Linux',category:'Outils et environnement',icon:I('linux')},
{name:'Windows',category:'Outils et environnement',icon:I('windows')},
{name:'VS Code',category:'Outils et environnement',icon:I('vscode')},
{name:'Maven',category:'Outils et environnement',icon:I('maven')},
{name:'Poetry',category:'Outils et environnement',icon:I('poetry')},
{name:'PlatformIO',category:'Outils et environnement',icon:I('platformio')},
{name:'MQTT',category:'Outils et environnement',icon:I('mqtt')},
{name:'SSH',category:'Outils et environnement',icon:I('ssh')},
{name:'SFTP',category:'Outils et environnement',icon:I('sftp')},
{name:'HTTP',category:'Outils et environnement',icon:I('http')},
{name:'unittest',category:'Outils et environnement',icon:I('unittest')},
{name:'pytest',category:'Outils et environnement',icon:I('pytest')},
{name:'JUnit',category:'Outils et environnement',icon:I('junit')},
{name:'Vitest',category:'Outils et environnement',icon:I('vitest')},
{name:'Cypress',category:'Outils et environnement',icon:I('cypress')},
{name:'MobaXterm',category:'Outils et environnement', icon:I('mobaxterm')}
];
export const MARQUEE_TECHS = ['Python', 'Java', 'TypeScript', 'C++', 'Vue.js', 'Django', 'Qt', 'Docker', 'GitLab CI', 'Oracle Database', 'Neo4j', 'Godot', 'Linux', 'Git'];
const S = (d) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const METHODS = [
{ index:'01', variant:'arch', title:'Architecture', description:'Je conçois des applications claires et maintenables : code découpé en modules, responsabilités séparées et choix documentés pour faciliter la reprise.', items:['SOLID', 'Design patterns', 'MVC', 'Architectures modulaires', 'UML'], icon:S('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>')},
{ index:'02', variant:'agile', title:'Gestion de projet', description:'Je travaille en équipe avec des méthodes agiles : tâches courtes, priorisées ensemble et livrées progressivement.', items:['Scrum', 'Product backlog', 'User stories', 'Points client'], icon:S('<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/>')},
{ index:'03', variant:'doc', title:'Documentation', description:'Je documente la conception et l’usage de mes projets (UML, README, dictionnaire de données) pour un code compréhensible et transmissible.', items:['UML', 'README', 'Dictionnaire de données'], icon:S('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h6"/>')}
];
