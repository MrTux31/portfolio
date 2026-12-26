export default {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['node_modules/**', 'assets/**', 'css/*.tmp'],
  rules: {
    // Le site utilise volontairement des sélecteurs proches les uns des autres
    'no-descending-specificity': null,
    'no-duplicate-selectors': null,
    // Classes utilitaires et états (is-open, is-active…)
    'selector-class-pattern': null,
    'keyframes-name-pattern': null,
    // Propriétés personnalisées du thème (--ease-spring, --mx…)
    'custom-property-pattern': null,
    // Règles de mise en forme laissées à Prettier (évite les conflits linter / formateur)
    'rule-empty-line-before': null,
    'at-rule-empty-line-before': null,
    'declaration-empty-line-before': null,
    'comment-empty-line-before': null,
    'custom-property-empty-line-before': null,
  },
};
