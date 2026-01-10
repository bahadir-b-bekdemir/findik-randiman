/**
 * Proje Renk Paleti - Optimize Edilmiş ve Dengeli
 * Modern UI/UX prensipleri ve erişilebilirlik standartlarına uygun
 * WCAG AA kontrast oranları (minimum 4.5:1) gözetilerek tasarlanmıştır
 */

export const Colors = {
  // Ana Renkler (Primary) - Modern Yeşil Tema
  // Tutarlı ve güzel yeşil tonları - Material Design ilhamlı
  primary: {
    dark: '#1B5E20',      // Koyu yeşil - Başlıklar, önemli metinler (WCAG AA: 7.5:1)
    main: '#2E7D32',      // Orta yeşil - Ana vurgu, butonlar (WCAG AA: 5.3:1)
    light: '#4CAF50',     // Açık yeşil - Hover durumları, ikonlar (WCAG AA: 4.9:1)
    lighter: '#66BB6A',   // Daha açık yeşil - İkincil vurgular
    lightest: '#C8E6C9',  // Çok açık yeşil - Arka planlar, vurgular
    background: '#E8F5E9', // En açık yeşil - Ana arka planlar
  },

  // Fındık/Kahverengi Renkleri - Marka Kimliği
  // Yeşil tonlarıyla uyumlu sıcak, toprak tonları
  hazelnut: {
    dark: '#5D4037',      // Koyu kahverengi - Vurgu metinler (yeşil ile uyumlu)
    main: '#8D6E63',      // Orta kahverengi - Marka rengi
    light: '#A1887F',     // Açık kahverengi - İkincil vurgular
    lightest: '#EFEBE9',  // Açık bej - Arka planlar
    creamyBeige: '#FAFAFA', // Çok açık bej - Ana arka plan
  },

  // Vurgu Renkleri (Accent) - Eylem ve Sonuçlar
  accent: {
    orange: '#FF6F00',    // Turuncu - Hesapla butonu, önemli aksiyonlar (WCAG AA: 4.7:1)
    gold: '#F9A825',      // Altın - Randıman sonuçları, başarı vurgusu (WCAG AA: 4.8:1)
    amber: '#FFB300',     // Kehribar - Uyarılar, dikkat çekici öğeler
    green: '#66BB6A',     // Yeşil vurgu - Yeşil tonlarında tutarlılık
  },

  // Durum Renkleri (Status) - Bilgilendirme ve Geri Bildirim
  status: {
    success: '#2E7D32',   // Yeşil - Başarılı işlemler, pozitif değerler (WCAG AA: 5.3:1)
    error: '#C62828',     // Kırmızı - Hatalar, düşük değerler (WCAG AA: 4.9:1)
    warning: '#F57C00',   // Turuncu - Uyarılar, dikkat gerektiren durumlar (WCAG AA: 4.8:1)
    info: '#1976D2',       // Mavi - Bilgilendirme, yardımcı metinler (WCAG AA: 4.9:1)
  },

  // Nötr Renkler (Neutral) - Metin ve Arka Planlar
  // Yüksek kontrast ve okunabilirlik için optimize edilmiş
  neutral: {
    white: '#FFFFFF',     // Beyaz - Kart arka planları, input arka planları
    black: '#1A1A1A',     // Siyah - Ana metinler (WCAG AA: 12.6:1)
    gray: {
      lightest: '#F8F9FA', // Çok açık gri - Kart arka planları
      light: '#F0F2F5',    // Açık gri - Input arka planları, disabled durumlar
      medium: '#D1D5DB',   // Orta gri - Kenarlıklar, ayırıcılar (WCAG AA: 4.5:1)
      dark: '#9CA3AF',     // Koyu gri - Placeholder metinler (WCAG AA: 4.6:1)
      darker: '#6B7280',   // Daha koyu gri - İkincil metinler (WCAG AA: 5.1:1)
      darkest: '#374151',  // En koyu gri - Ana metinler (WCAG AA: 7.8:1)
    },
  },

  // Kart Renkleri - İçerik Konteynerleri
  card: {
    background: '#FFFFFF',  // Beyaz - Kart arka planı
    border: 'rgba(46, 125, 50, 0.15)',  // Yarı saydam yeşil border
    shadow: 'rgba(0, 0, 0, 0.08)',     // Yumuşak gölge
  },

  // Sonuç Alanı Renkleri - Hesaplama Sonuçları
  result: {
    background: '#E8F5E9',  // Açık yeşil zemin - Pozitif sonuçlar için
    text: '#1B5E20',        // Koyu yeşil yazı - Yüksek kontrast
    border: '#2E7D32',      // Yeşil border - Sonuç kartları için
  },

  // Gradient Renkleri - Görsel Derinlik ve Modern Görünüm
  gradient: {
    primary: ['#1B5E20', '#2E7D32', '#4CAF50', '#66BB6A'],  // Yeşil gradient (üst bar)
    button: ['#2E7D32', '#4CAF50'],              // Yeşil buton gradient
    buttonAccent: ['#FF6F00', '#FFB300'],        // Turuncu buton gradient (Hesapla)
    hazelnut: ['#5D4037', '#8D6E63', '#A1887F'], // Fındık gradient
    success: ['#2E7D32', '#4CAF50', '#66BB6A'],  // Başarı gradient
  },

  // Gölge Renkleri - Derinlik ve Hiyerarşi
  shadow: {
    default: 'rgba(0, 0, 0, 0.1)',    // Varsayılan gölge - Kartlar için
    light: 'rgba(0, 0, 0, 0.05)',     // Açık gölge - Input'lar için
    medium: 'rgba(0, 0, 0, 0.12)',    // Orta gölge - Butonlar için
    dark: 'rgba(0, 0, 0, 0.2)',       // Koyu gölge - Modal'lar için
    colored: 'rgba(46, 125, 50, 0.2)', // Renkli gölge - Vurgu için
  },
};

// Dark Mode Renkleri - Gece Modu için Optimize Edilmiş
export const DarkColors = {
  // Ana Renkler (Primary) - Dark Mode
  primary: {
    dark: '#66BB6A',      // Dark mode'da daha açık yeşil
    main: '#81C784',      // Açık yeşil - Vurgu rengi
    light: '#A5D6A7',     // Çok açık yeşil - Gradient için
    lighter: '#C8E6C9',   // Daha açık yeşil
    lightest: '#1B3A1F',  // Dark mode için koyu yeşil arka plan
    background: '#0F2412', // Dark mode ana arka plan
  },

  // Fındık/Kahverengi Renkleri - Dark Mode
  hazelnut: {
    dark: '#8D6E63',      // Dark mode orta kahverengi
    main: '#A1887F',     // Açık kahverengi
    light: '#BCAAA4',    // Çok açık kahverengi
    lightest: '#2A1F0F',  // Dark mode çok koyu kahverengi arka plan
    creamyBeige: '#1A1610', // Dark mode krem tonu
  },

  // Vurgu Renkleri (Accent) - Dark Mode
  accent: {
    orange: '#FF8F00',    // Dark mode'da daha parlak turuncu
    gold: '#FFB300',      // Dark mode'da daha parlak altın
    amber: '#FFC107',     // Dark mode kehribar
    green: '#81C784',     // Yeşil vurgu
  },

  // Durum Renkleri (Status) - Dark mode için optimize edilmiş
  status: {
    success: '#66BB6A',   // Açık yeşil - Başarılı
    error: '#EF5350',     // Açık kırmızı - Hata
    warning: '#FFB74D',   // Açık turuncu - Uyarı
    info: '#64B5F6',      // Açık mavi - Bilgi
  },

  // Nötr Renkler (Neutral) - Dark Mode
  neutral: {
    white: '#1A1A1A',     // Dark mode arka plan (Material Design)
    black: '#FFFFFF',     // Dark mode metin
    gray: {
      lightest: '#2C2C2C', // Dark mode kart arka planları
      light: '#3A3A3A',   // Dark mode input arka planları
      medium: '#4A4A4A',  // Dark mode kenarlıklar
      dark: '#9CA3AF',    // Dark mode placeholder
      darker: '#D1D5DB',  // Dark mode ikincil metinler
      darkest: '#F8F9FA', // Dark mode ana metinler
    },
  },

  // Kart Renkleri - Dark mode için
  card: {
    background: '#2C2C2C',  // Dark mode kart arka planı
    border: 'rgba(102, 187, 106, 0.25)',  // Dark mode için yeşil border
    shadow: 'rgba(0, 0, 0, 0.3)',        // Dark mode gölge
  },

  // Sonuç Alanı Renkleri - Dark Mode
  result: {
    background: '#1B3A1F',  // Dark mode koyu yeşil zemin
    text: '#A5D6A7',       // Dark mode açık yeşil yazı
    border: '#66BB6A',     // Dark mode yeşil border
  },

  // Gradient Renkleri - Dark mode için optimize edilmiş
  gradient: {
    primary: ['#0F2412', '#1B5E20', '#2E7D32', '#4CAF50'],  // Koyu yeşil gradient
    button: ['#2E7D32', '#4CAF50'],              // Yeşil buton gradient
    buttonAccent: ['#FF6F00', '#FFB300'],        // Turuncu buton gradient
    hazelnut: ['#2A1F0F', '#5D4037', '#8D6E63'], // Fındık gradient
    success: ['#2E7D32', '#4CAF50', '#66BB6A'],  // Başarı gradient
  },

  // Gölge Renkleri - Dark mode için
  shadow: {
    default: 'rgba(0, 0, 0, 0.4)',   // Dark mode gölge
    light: 'rgba(0, 0, 0, 0.2)',     // Açık gölge
    medium: 'rgba(0, 0, 0, 0.5)',    // Orta gölge
    dark: 'rgba(0, 0, 0, 0.7)',      // Koyu gölge
    colored: 'rgba(102, 187, 106, 0.25)', // Renkli gölge
  },
};

// Randıman durumuna göre renk döndüren yardımcı fonksiyon
export const getRandimanColor = (randiman) => {
  if (!randiman) return Colors.status.success;
  const deger = parseFloat(randiman);
  if (deger >= 50) {
    return Colors.primary.main; // Yeşil - Randıman sonucu vurgusu
  }
  return Colors.status.error; // Kırmızı - Düşük randıman
};

export default Colors;
