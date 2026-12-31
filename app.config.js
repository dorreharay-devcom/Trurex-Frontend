/** @type {import('expo/config').ExpoConfig} */
const appEnv = process.env.APP_ENV ?? 'production';
const isProduction = appEnv === 'production';
const appScheme = process.env.EXPO_PUBLIC_APP_SCHEME ?? (isProduction ? 'trurex' : 'trurex-dev');
const nativeApplicationId = isProduction ? 'com.app.trurex' : 'com.app.trurex.dev';
const easProjectId = 'f032cbbd-67b0-4ced-8cfb-a196c47e0a1b';

const PHOTO_LIBRARY_USAGE_DESCRIPTION =
  'TruRex uses your photo library so you can choose images for your profile photo, recommendations, and collection covers. For example, when you create a recommendation, you can select a photo of the restaurant or place you are sharing.';
const SAVE_PHOTOS_USAGE_DESCRIPTION =
  'TruRex saves images to your photo library when you ask it to. For example, when you tap Save image on your profile share card, the card is added to your photos.';
const CAMERA_USAGE_DESCRIPTION =
  'TruRex uses your camera when you verify your identity, to scan your ID document and take a selfie for the liveness check.';
const MICROPHONE_USAGE_DESCRIPTION =
  'TruRex may use your microphone during the identity verification liveness check.';

module.exports = {
  expo: {
    name: isProduction ? 'truRex' : 'truRex Dev',
    slug: 'trurex',
    scheme: appScheme,
    version: '2.0.0',
    orientation: 'portrait',
    icon: './assets/truRexIcon.png',
    userInterfaceStyle: 'light',
    newArchEnabled: true,
    experiments: {
      reactCompiler: true,
    },
    runtimeVersion: {
      policy: 'fingerprint',
    },
    updates: {
      url: `https://u.expo.dev/${easProjectId}`,
      checkAutomatically: 'ON_LOAD',
      fallbackToCacheTimeout: 0,
    },
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#ffffff',
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: nativeApplicationId,
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
        NSPhotoLibraryUsageDescription: PHOTO_LIBRARY_USAGE_DESCRIPTION,
      },
    },
    android: {
      package: nativeApplicationId,
      googleServicesFile: isProduction ? './google-services.json' : undefined,
      adaptiveIcon: {
        foregroundImage: './assets/truRexIcon.png',
        backgroundColor: '#ffffff',
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
      softwareKeyboardLayoutMode: 'resize',
      config: {
        googleMaps: {
          apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ?? '',
        },
      },
    },
    web: {
      bundler: 'metro',
      output: 'single',
      favicon: './assets/truRexIcon.png',
      name: 'TruRex',
    },
    plugins: [
      'expo-dev-client',
      'expo-web-browser',
      'expo-notifications',
      ['expo-router', { sitemap: false }],
      'expo-secure-store',
      'expo-updates',
      'expo-video',
      'react-native-compressor',
      ['@didit-protocol/sdk-react-native', { iosVariant: 'core', androidVariant: 'core' }],
      [
        'expo-image-picker',
        {
          photosPermission: PHOTO_LIBRARY_USAGE_DESCRIPTION,
          cameraPermission: CAMERA_USAGE_DESCRIPTION,
          microphonePermission: MICROPHONE_USAGE_DESCRIPTION,
        },
      ],
      [
        'expo-media-library',
        {
          photosPermission: PHOTO_LIBRARY_USAGE_DESCRIPTION,
          savePhotosPermission: SAVE_PHOTOS_USAGE_DESCRIPTION,
          isAccessMediaLocationEnabled: false,
          granularPermissions: [],
        },
      ],
      [
        'expo-location',
        {
          locationWhenInUsePermission: 'Allow TruRex to use your location to tag recommendations.',
        },
      ],
      [
        'expo-build-properties',
        {
          android: {
            enableMinifyInReleaseBuilds: true,
            enableShrinkResourcesInReleaseBuilds: true,
            packagingOptions: {
              pickFirst: ['lib/*/libNitroModules.so'],
            },
          },
        },
      ],
    ],
    extra: {
      appEnv,
      appTarget: process.env.APP_TARGET ?? 'native',
      eas: {
        projectId: easProjectId,
      },
    },
  },
};
