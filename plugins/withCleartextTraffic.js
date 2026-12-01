const { withAndroidManifest } = require('@expo/config-plugins');

/**
 * Habilita android:usesCleartextTraffic="true" en el APK compilado para permitir
 * la conexión con el microservicio SMTP local (HTTP en red LAN puerto 3000).
 */
module.exports = function withCleartextTraffic(config) {
  return withAndroidManifest(config, (cfg) => {
    const application = cfg.modResults?.manifest?.application?.[0];
    if (application && application.$) {
      application.$['android:usesCleartextTraffic'] = 'true';
    }
    return cfg;
  });
};
