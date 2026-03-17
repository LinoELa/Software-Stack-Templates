import reactNativeConfig from '@react-native/eslint-config';

export default [
  ...reactNativeConfig,
  {
    ignores: ['android/**', 'ios/**', 'node_modules/**'],
  },
];
