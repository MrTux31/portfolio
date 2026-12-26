# portfolio

Site portfolio

## Qualité du code (VS Code)

Le dossier est configuré pour VS Code avec :

- **ESLint** (`eslint.config.js`) pour le JavaScript ;
- **Stylelint** (`stylelint.config.js`) pour le CSS ;
- **Prettier** (`.prettierrc.json`) pour le formatage des fichiers JS, CSS, HTML, JSON et Markdown.

À l'ouverture du dossier dans VS Code, installez les extensions recommandées (une notification les propose). Le formatage et les corrections automatiques sont lancés à l'enregistrement.

Le dossier `.vscode/` est ignoré par git : chaque développeur garde sa configuration locale.

### Commandes

```bash
npm install      # installe les outils de développement
npm run lint     # vérifie le JavaScript (ESLint) et le CSS (Stylelint)
npm run fix      # formate le code et applique les corrections automatiques
npm run format   # formatage Prettier uniquement
```

Les fichiers de développement (`node_modules`, `package.json`, `.vscode`…) sont exclus du déploiement grâce à `.assetsignore`.
