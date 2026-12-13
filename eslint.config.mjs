// eslint-config-next 16 fournit directement des configurations « flat » : on les importe telles quelles.
// (L'ancien passage par FlatCompat/@eslint/eslintrc échouait : « Converting circular structure to JSON ».)
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // Règle prévue pour le répertoire pages/ : ce projet utilise l'App Router, et les liens visés (/admin, /api,
      // /preview/exit, /securite) doivent rester de vrais <a> (navigation complète vers Payload ou un route handler).
      '@next/next/no-html-link-for-pages': 'off',
      // Règle consultative du React Compiler : signalée en avertissement pour ne pas modifier sans test dédié des
      // composants critiques (formulaire de devis, menu mobile, consentement).
      'react-hooks/set-state-in-effect': 'warn',
      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/no-empty-object-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: false,
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          destructuredArrayIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^(_|ignore)',
        },
      ],
    },
  },
  {
    ignores: [
      '.next/',
      'node_modules/',
      'src/payload-types.ts',
      'src/payload-generated-schema.ts',
      'src/app/(payload)/admin/importMap.js',
    ],
  },
]

export default eslintConfig
