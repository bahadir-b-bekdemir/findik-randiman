# Fındık Randıman

Fındık randımanını hesaplayan modern, performanslı ve kullanıcı dostu React Native mobil uygulaması.

## ✨ Özellikler

- 🧮 **Kolay Randıman Hesaplama**: Hızlı ve doğru randıman hesaplamaları
- 📊 **Detaylı Sonuç Gösterimi**: 12 farklı metrik ile kapsamlı analiz
- 🎨 **Modern UI/UX**: Yeşil tonlarda tutarlı ve şık tasarım
- 📱 **Çoklu Platform**: iOS, Android ve Web desteği
- 🌍 **Çoklu Dil**: Türkçe ve İngilizce dil desteği
- 🌙 **Karanlık Mod**: Göz dostu karanlık tema seçeneği
- ⚡ **Yüksek Performans**: Optimize edilmiş React hooks ve memoization
- ♿ **Erişilebilirlik**: WCAG AA standartlarına uygun tasarım
- 📐 **Responsive Tasarım**: Tüm ekran boyutlarına uyumlu

## 🚀 Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Uygulamayı başlatın:
```bash
npm start
```

3. Platform seçin:
- **Web**: Tarayıcıda açmak için `w` tuşuna basın
- **Android**: Android emülatör veya cihazda çalıştırmak için `a` tuşuna basın
- **iOS**: iOS simülatör veya cihazda çalıştırmak için `i` tuşuna basın

## 📖 Kullanım

1. **Kabuklu Fındık Numune Ağırlığı** alanına toplam ağırlığı girin (gram)
2. **Sağlam İç Fındık** alanına sağlam iç fındık miktarını girin (gram)
3. (Opsiyonel) **Sağlam + Buruşuk İç Fındık** veya **Buruşuk İç Fındık** miktarını girin
4. (Opsiyonel) **Çürük İç Fındık** miktarını girin
5. (Opsiyonel) **Fındığın Günlük Fiyatı** alanına referans fiyatı girin (TL/Kg)
6. **Hesapla** butonuna tıklayın
7. Detaylı sonuçları görüntüleyin

## 🧮 Hesaplama Formülleri

### Randıman Hesaplama
```
Randıman (%) = [(Sağlam İç - Çürük) + (Buruşuk × 0.5)] / Kabuklu × 100
```

### Fiyat Hesaplama
```
Ayarlanmış Fiyat = Referans Fiyat × (Randıman / 50)
```

### Ceza Hesaplama
```
Eğer Çürük Kusur Oranı > %5:
  Ceza Oranı = (Çürük Kusur Oranı - 5) × 2
  Ceza Uygulanmış Fiyat = Ayarlanmış Fiyat × (1 - Ceza Oranı / 100)
```

## 🏗️ Teknolojiler

- **React Native** - Cross-platform mobil uygulama framework
- **Expo** - Geliştirme ve build platformu
- **React Hooks** - Modern state yönetimi (useState, useEffect, useMemo, useCallback)
- **Expo Linear Gradient** - Gradient arka planlar
- **Expo Vector Icons** - İkon kütüphanesi

## 📁 Proje Yapısı

```
findik/
├── App.js              # Ana uygulama bileşeni
├── colors.js           # Renk paleti ve tema yönetimi
├── constants.js        # Uygulama sabitleri
├── translations.js      # Çoklu dil desteği
├── package.json        # Bağımlılıklar
├── app.json            # Expo yapılandırması
└── README.md           # Proje dokümantasyonu
```

## 🎯 Performans İyileştirmeleri

- ✅ **useMemo** ile hesaplamaları optimize etme
- ✅ **useCallback** ile fonksiyon referanslarını sabitleme
- ✅ **Dimensions.get()** çağrılarını minimize etme
- ✅ Gereksiz re-render'ları önleme
- ✅ Constants dosyası ile magic number'ları kaldırma

## 🎨 UI/UX İyileştirmeleri

- ✅ Loading states (ActivityIndicator)
- ✅ Smooth animasyonlar
- ✅ Accessibility özellikleri
- ✅ Responsive tasarım
- ✅ Tutarlı renk paleti
- ✅ 8px grid sistemi

## 📦 Build

### Android APK Oluşturma
```bash
eas build --platform android --profile preview
```

### iOS Build
```bash
eas build --platform ios --profile preview
```

## 📝 Lisans

Bu proje [MIT Lisansı](LICENSE) altında lisanslanmıştır.

Copyright (c) 2026 Bahadir B. Bekdemir

## 👨‍💻 Geliştirici

**Bahadir B. Bekdemir**

## 📄 Lisans ve Yasal Belgeler

- [Gizlilik Politikası](GIZLILIK_POLITIKASI.md)
- [Kullanım Koşulları](KULLANIM_KOSULLARI.md)
- [Sorumluluk Reddi Beyanı](SORUMLULUK_REDDI.md)

## 📝 Değişiklik Geçmişi

Detaylı değişiklik geçmişi için [CHANGELOG.md](CHANGELOG.md) dosyasına bakın.

---

**Versiyon**: 1.0.0
