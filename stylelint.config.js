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
  },
};
