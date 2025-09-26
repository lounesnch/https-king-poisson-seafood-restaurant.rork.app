import { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'smart-fashion-closet',
  slug: 'smart-fashion-closet',
  scheme: 'smartfashioncloset',
  ios: { supportsTablet: true },
  android: { adaptiveIcon: { foregroundImage: './assets/adaptive-icon.png', backgroundColor: '#ffffff' } },
  web: { favicon: './assets/favicon.png' },
  plugins: ['expo-router', 'expo-font', 'expo-image-picker'],
  extra: {
    router: { origin: 'expo' },
    eas: { projectId: 'smart-fashion-closet' },
  },
  experiments: { typedRoutes: true },
};

export default config;

