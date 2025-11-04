// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Enable experimental require.context support
config.transformer.unstable_allowRequireContext = true;

module.exports = config;
