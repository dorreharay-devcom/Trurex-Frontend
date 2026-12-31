const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const LUCIDE_ICON_FILES = 'lucide-react-native/dist/esm/icons/';

const config = getDefaultConfig(__dirname);

const upstreamResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) =>
  (upstreamResolveRequest ?? context.resolveRequest)(
    moduleName.startsWith(LUCIDE_ICON_FILES)
      ? { ...context, unstable_enablePackageExports: false }
      : context,
    moduleName,
    platform,
  );

config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  '@react-native/normalize-colors': path.resolve(
    __dirname,
    'node_modules/@react-native/normalize-colors',
  ),
};

module.exports = withNativeWind(config, { input: './global.css' });
