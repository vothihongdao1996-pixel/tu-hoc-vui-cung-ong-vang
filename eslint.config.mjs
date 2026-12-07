import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: [
      'dist/**/*',
      'node_modules/**/*',
      '.checkpoint*/**/*',
      '.backup_checkpoint/**/*',
    ],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];
