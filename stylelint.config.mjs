/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  overrides: [
    {
      files: ['**/*.astro'],
      customSyntax: 'postcss-html',
    },
  ],
  rules: {
    'color-function-notation': 'modern',
    'custom-property-empty-line-before': null,
    'custom-property-pattern': null,
    'no-descending-specificity': null,
    'selector-class-pattern': null,
  },
};
