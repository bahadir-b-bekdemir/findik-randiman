/**
 * Uygulama Sabitleri
 * Tüm sabit değerler bu dosyada yönetilir
 */

export const CONSTANTS = {
  // Hesaplama sabitleri
  REFERENCE_RANDIMAN: 50, // Referans randıman değeri
  ROTTEN_PENALTY_THRESHOLD: 5.0, // Çürük kusur oranı ceza eşiği (%)
  ROTTEN_PENALTY_MULTIPLIER: 2, // Ceza çarpanı
  
  // UI sabitleri
  DEFAULT_DECIMAL_PLACES: 2,
  SCREEN_BREAKPOINTS: {
    VERY_SMALL: 360,
    SMALL: 375,
    MEDIUM: 768,
    LARGE: 1024,
  },
  
  // Scroll ve klavye sabitleri
  KEYBOARD_OFFSETS: {
    WEB: 250,
    ANDROID: 200,
    IOS: 200,
  },
  SCROLL_DELAYS: {
    WEB: 200,
    ANDROID: 300,
    IOS: 300,
  },
  
  // Padding sabitleri
  PADDING_BOTTOM: {
    ANDROID: 40,
    WEB: 24,
    IOS: 60,
  },
  KEYBOARD_PADDING_EXTRA: 50,
  
  // Randıman eşikleri
  RANDIMAN_THRESHOLDS: {
    LOW: 50,
    NORMAL: 50,
    GOOD: 60,
  },
};

export default CONSTANTS;

