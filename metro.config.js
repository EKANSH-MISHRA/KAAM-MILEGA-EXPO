const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

// Mobile-only setup: use Expo's default Metro config and NativeWind integration.
const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: './global.css' });

