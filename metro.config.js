// Learn more https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Production optimizasyonları - bundle boyutunu küçültmek için
const isProduction = process.env.NODE_ENV === 'production';

if (isProduction) {
  // Minification optimizasyonları
  config.transformer = {
    ...config.transformer,
    minifierConfig: {
      ecma: 8,
      keep_classnames: false,
      keep_fnames: false,
      module: true,
      mangle: {
        module: true,
        keep_classnames: false,
        keep_fnames: false,
      },
      compress: {
        ecma: 8,
        warnings: false,
        comparisons: false,
        inline: 2,
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug', 'console.trace'],
        passes: 3,
      },
    },
  };
}

// Web için MIME type düzeltmesi
if (config.server) {
  const originalEnhanceMiddleware = config.server.enhanceMiddleware;
  config.server.enhanceMiddleware = (middleware) => {
    return (req, res, next) => {
      // Bundle dosyaları için doğru MIME type ayarla
      if (req.url && (req.url.includes('.bundle') || req.url.includes('AppEntry.bundle'))) {
        res.setHeader('Content-Type', 'application/javascript');
      }
      if (originalEnhanceMiddleware) {
        return originalEnhanceMiddleware(middleware)(req, res, next);
      }
      return middleware(req, res, next);
    };
  };
}

module.exports = config;

