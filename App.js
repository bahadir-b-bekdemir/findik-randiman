import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Dimensions,
  Modal,
  Switch,
  Linking,
  Keyboard,
  ActivityIndicator,
  Image,
  Animated,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Colors, { getRandimanColor, DarkColors } from './colors';
import translations from './translations';
import CONSTANTS from './constants';

export default function App() {
  const [findikAgirligi, setFindikAgirligi] = useState('');
  const [icFindikAgirligi, setIcFindikAgirligi] = useState('');
  const [elekAltiIcFindik, setElekAltiIcFindik] = useState('');
  const [saglamArtıBurusuk, setSaglamArtıBurusuk] = useState('');
  const [burusukFindikMiktari, setBurusukFindikMiktari] = useState('');
  const [curukFindik, setCurukFindik] = useState('');
  const [referansFiyat, setReferansFiyat] = useState('');
  const [randiman, setRandiman] = useState(null);
  const [normalRandiman, setNormalRandiman] = useState(null);
  const [burusukIleRandiman, setBurusukIleRandiman] = useState(null);
  const [curukIleRandiman, setCurukIleRandiman] = useState(null);
  const [yeniFiyat, setYeniFiyat] = useState(null);
  const [netFiyat, setNetFiyat] = useState(null);
  // Yeni detaylı hesaplama sonuçları
  const [toplamIc, setToplamIc] = useState(null);
  const [kabukAtik, setKabukAtik] = useState(null);
  const [toplamIcOrani, setToplamIcOrani] = useState(null);
  const [kullanilabilirIcOrani, setKullanilabilirIcOrani] = useState(null);
  const [saglamIcOrani, setSaglamIcOrani] = useState(null);
  const [burusukIcOrani, setBurusukIcOrani] = useState(null);
  const [curukIcOrani, setCurukIcOrani] = useState(null);
  const [curukKusurOrani, setCurukKusurOrani] = useState(null);
  const [kabukOrani, setKabukOrani] = useState(null);
  const [cezaOrani, setCezaOrani] = useState(null);
  const [cezaliFiyat, setCezaliFiyat] = useState(null);
  const [hesaplandi, setHesaplandi] = useState(false);
  const [showHesaplamaDetaylari, setShowHesaplamaDetaylari] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);
  const [activeTab, setActiveTab] = useState('ayarlar');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [decimalPlaces, setDecimalPlaces] = useState(CONSTANTS.DEFAULT_DECIMAL_PLACES);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('tr');
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactInfo, setContactInfo] = useState({ type: '', address: '', url: '', icon: '' });
  const [focusedRow, setFocusedRow] = useState(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const splashOpacity = useRef(new Animated.Value(1)).current;
  const splashScale = useRef(new Animated.Value(1)).current;
  
  // Splash screen animasyonu
  useEffect(() => {
    if (showSplash) {
      // 0.7 saniye sonra fade out animasyonu
      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(splashOpacity, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(splashScale, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
        ]).start(() => {
          setShowSplash(false);
        });
      }, 700);

      return () => clearTimeout(timer);
    }
  }, [showSplash, splashOpacity, splashScale]);
  
  // Klavye event listener'ları - dinamik klavye yüksekliği için
  useEffect(() => {
    if (Platform.OS !== 'web') {
      const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
        setKeyboardHeight(e.endCoordinates.height);
      });
      
      const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
        setKeyboardHeight(0);
      });
      
      return () => {
        keyboardDidShowListener.remove();
        keyboardDidHideListener.remove();
      };
    }
  }, []);
  
  // Input referansları - Android için gerekli
  const findikAgirligiInputRef = useRef(null);
  const icFindikAgirligiInputRef = useRef(null);
  const elekAltiIcFindikInputRef = useRef(null);
  const saglamArtıBurusukInputRef = useRef(null);
  const burusukFindikMiktariInputRef = useRef(null);
  const curukFindikInputRef = useRef(null);
  const referansFiyatInputRef = useRef(null);
  const scrollViewRef = useRef(null);
  // Input wrapper referansları - scroll için
  const referansFiyatWrapperRef = useRef(null);
  
  // Aktif renkler ve çeviriler - useMemo ile optimize edildi
  const activeColors = useMemo(() => darkMode ? DarkColors : Colors, [darkMode]);
  const t = useMemo(() => translations[language], [language]);
  
  // Screen dimensions - useMemo ile optimize edildi
  const screenDimensions = useMemo(() => Dimensions.get('window'), []);
  const { width: screenWidth, height: screenHeight } = screenDimensions;
  const isWeb = useMemo(() => Platform.OS === 'web', []);
  const isVerySmallScreen = useMemo(() => screenWidth <= CONSTANTS.SCREEN_BREAKPOINTS.VERY_SMALL, [screenWidth]);
  const isSmallScreen = useMemo(() => screenWidth < CONSTANTS.SCREEN_BREAKPOINTS.SMALL, [screenWidth]);
  const isMediumScreen = useMemo(() => screenWidth >= CONSTANTS.SCREEN_BREAKPOINTS.SMALL && screenWidth < CONSTANTS.SCREEN_BREAKPOINTS.MEDIUM, [screenWidth]);
  const isTablet = useMemo(() => screenWidth >= CONSTANTS.SCREEN_BREAKPOINTS.MEDIUM, [screenWidth]);
  const isLargeScreen = useMemo(() => screenWidth >= CONSTANTS.SCREEN_BREAKPOINTS.LARGE, [screenWidth]);
  
  // Basit focus handler - useCallback ile optimize edildi
  const handleInputFocus = useCallback((inputId) => {
    setFocusedInput(inputId);
    // Otomatik scroll kaldırıldı - klavye açıldığında px yukarı kaydırma yok
  }, []);
  
  // Basit blur handler
  const handleInputBlur = () => {
    setFocusedInput(null);
  };

  // Yeni basit ve güvenilir input handler - tüm platformlar için
  const createNumericHandler = (setter) => {
    return (text) => {
      // Boş değer kontrolü
      if (!text || text === '') {
        setter('');
        return;
      }
      
      // Sadece sayı, nokta ve virgül izin ver
      let cleaned = text.replace(/[^0-9.,]/g, '');
      
      // Virgülü noktaya çevir
      cleaned = cleaned.replace(/,/g, '.');
      
      // Sadece bir nokta olmasını sağla
      const parts = cleaned.split('.');
      if (parts.length > 1) {
        cleaned = parts[0] + '.' + parts.slice(1).join('').replace(/[^0-9]/g, '');
      }
      
      // State'i güncelle
      setter(cleaned);
    };
  };

  const hesaplaRandiman = useCallback(() => {
    setIsCalculating(true);
    // ========== GİRDİ DEĞERLERİ ==========
    const k = parseFloat(findikAgirligi); // Kabuklu fındık numune ağırlığı
    const s = parseFloat(icFindikAgirligi); // Sağlam iç fındık
    const bezikBurusukEzik = parseFloat(elekAltiIcFindik) || 0;
    const saglamArtıBurusukDegeri = parseFloat(saglamArtıBurusuk) || 0;
    const c = parseFloat(curukFindik) || 0; // Çürük iç fındık
    const p = parseFloat(referansFiyat) || 0; // 50 randıman baz fiyat

    // ========== HATA KONTROLLERİ ==========
    if (!k || (!s && !saglamArtıBurusukDegeri)) {
      setIsCalculating(false);
      Alert.alert(
        t.error || 'Hata', 
        t.hataMesaji1 || 'Lütfen Kabuklu Fındık ve İç Fındık alanlarını doldurun.',
        [{ text: t.close || 'Tamam', style: 'default' }]
      );
      return;
    }

    if (k <= 0 || s < 0 || c < 0) {
      setIsCalculating(false);
      Alert.alert(
        t.error || 'Hata', 
        t.hataMesaji2 || 'Ağırlık değerleri geçerli olmalıdır.',
        [{ text: t.close || 'Tamam', style: 'default' }]
      );
      return;
    }

    // m ve b değerlerini hesapla
    let m = saglamArtıBurusukDegeri; // Sağlam + buruşuk
    let b = bezikBurusukEzik; // Buruşuk

    if (m === 0 && b === 0) {
      // Eğer ikisi de verilmemişse, s'den m'yi tahmin et (basit varsayım)
      m = s;
      b = 0;
    } else if (m === 0 && b > 0) {
      // m verilmemişse, b'den hesapla
      m = s + b;
    } else if (m > 0 && b === 0) {
      // b verilmemişse, m'den hesapla
      b = m - s;
    } else if (m > 0 && b > 0) {
      // İkisi de verilmişse, tutarlılık kontrolü
      if (Math.abs(m - (s + b)) > 0.01) {
        // Uyumsuzluk varsa, b'yi m'den hesapla
        b = m - s;
      }
    }

    // Mantıksal kontroller
    if (s > m) {
      setIsCalculating(false);
      Alert.alert(
        t.error || 'Hata', 
        'Sağlam iç fındık, sağlam + buruşuk değerinden büyük olamaz.',
        [{ text: t.close || 'Tamam', style: 'default' }]
      );
      return;
    }

    if (m + c > k) {
      setIsCalculating(false);
      Alert.alert(
        t.error || 'Hata', 
        t.hataMesaji3 || 'İç fındık miktarı, kabuklu fındık miktarından fazla olamaz.',
        [{ text: t.close || 'Tamam', style: 'default' }]
      );
      return;
    }

    // ========== HESAPLAMALAR ==========
    
    // 1. Toplam iç fındık ağırlığı
    const toplamIcDegeri = m + c;
    
    // 2. Kabuk + atık ağırlığı
    const kabukAtikDegeri = k - toplamIcDegeri;
    
    // 3. Toplam iç fındık oranı (%)
    const toplamIcOraniDegeri = (toplamIcDegeri / k) * 100;
    
    // 4. Kullanılabilir iç oranı (%)
    const kullanilabilirIcOraniDegeri = (m / k) * 100;
    
    // 5. Sağlam iç oranı (%)
    const saglamIcOraniDegeri = (s / k) * 100;
    
    // 6. Buruşuk iç oranı (%)
    const burusukIcOraniDegeri = (b / k) * 100;
    
    // 7. Çürük iç oranı (numuneye göre) (%)
    const curukIcOraniDegeri = (c / k) * 100;
    
    // 8. Çürük kusur oranı (içler içindeki) (%)
    const curukKusurOraniDegeri = toplamIcDegeri > 0 ? (c / toplamIcDegeri) * 100 : 0;
    
    // 9. Kabuk oranı (%)
    const kabukOraniDegeri = (kabukAtikDegeri / k) * 100;
    
    // 10. RANDIMAN (en önemli değer)
    // Buruşuk iç %50 katkı sağlar, çürük sağlam iç fındıktan düşülür
    // Eğer çürük varsa, sağlam iç fındıktan çürük miktarını çıkarıp hesapla
    const saglamIcEksikCuruk = Math.max(0, s - c); // Çürük varsa sağlam iç fındıktan düş
    const randimanDegeri = ((saglamIcEksikCuruk + 0.5 * b) / k) * 100;
    
    // 11. Randımana göre ayarlanmış kg fiyat
    const ayarlanmisFiyatDegeri = p > 0 ? p * (randimanDegeri / CONSTANTS.REFERENCE_RANDIMAN) : 0;
    
    // 12. Çürük kusur oranı > %5 ise ceza hesaplama
    let cezaOraniDegeri = 0;
    let cezaliFiyatDegeri = ayarlanmisFiyatDegeri;
    
    if (curukKusurOraniDegeri > CONSTANTS.ROTTEN_PENALTY_THRESHOLD) {
      // Ceza hesaplama
      cezaOraniDegeri = Math.max(0, (curukKusurOraniDegeri - CONSTANTS.ROTTEN_PENALTY_THRESHOLD) * CONSTANTS.ROTTEN_PENALTY_MULTIPLIER);
      cezaliFiyatDegeri = ayarlanmisFiyatDegeri * (1 - cezaOraniDegeri / 100);
    }
    
    // Eski hesaplamalar (geriye dönük uyumluluk için)
    const normalRandimanDegeri = saglamIcOraniDegeri; // Sadece sağlam
    const burusukIleRandimanDegeri = ((saglamIcEksikCuruk + 0.5 * b) / k) * 100; // Sağlam (çürük düşülmüş) + buruşuk*0.5
    const curukIleRandimanDegeri = randimanDegeri; // Final randıman (çürük zaten randımana dahil değil)
    
    // ========== STATE GÜNCELLEMELERİ ==========
    setRandiman(randimanDegeri.toFixed(decimalPlaces));
    setNormalRandiman(normalRandimanDegeri.toFixed(decimalPlaces));
    setBurusukIleRandiman(burusukIleRandimanDegeri.toFixed(decimalPlaces));
    setCurukIleRandiman(curukIleRandimanDegeri.toFixed(decimalPlaces));
    setYeniFiyat(p > 0 ? ayarlanmisFiyatDegeri.toFixed(decimalPlaces) : null);
    setNetFiyat(p > 0 ? cezaliFiyatDegeri.toFixed(decimalPlaces) : null);
    
    // Yeni detaylı hesaplama sonuçları
    setToplamIc(toplamIcDegeri.toFixed(decimalPlaces));
    setKabukAtik(kabukAtikDegeri.toFixed(decimalPlaces));
    setToplamIcOrani(toplamIcOraniDegeri.toFixed(decimalPlaces));
    setKullanilabilirIcOrani(kullanilabilirIcOraniDegeri.toFixed(decimalPlaces));
    setSaglamIcOrani(saglamIcOraniDegeri.toFixed(decimalPlaces));
    setBurusukIcOrani(burusukIcOraniDegeri.toFixed(decimalPlaces));
    setCurukIcOrani(curukIcOraniDegeri.toFixed(decimalPlaces));
    setCurukKusurOrani(curukKusurOraniDegeri.toFixed(decimalPlaces));
    setKabukOrani(kabukOraniDegeri.toFixed(decimalPlaces));
    setCezaOrani(cezaOraniDegeri > 0 ? cezaOraniDegeri.toFixed(decimalPlaces) : null);
    setCezaliFiyat(cezaOraniDegeri > 0 ? cezaliFiyatDegeri.toFixed(decimalPlaces) : null);
    
    setHesaplandi(true);
    setShowHesaplamaDetaylari(false); // Hesaplama sonrası detayları kapalı başlat
    // Hesaplama tamamlandıktan sonra loading state'i kapat
    setTimeout(() => setIsCalculating(false), 100);
  }, [findikAgirligi, icFindikAgirligi, elekAltiIcFindik, saglamArtıBurusuk, curukFindik, referansFiyat, decimalPlaces, t]);

  // Ondalık basamak değiştiğinde mevcut sonuçları güncelle
  useEffect(() => {
    if (hesaplandi && randiman) {
      const randimanDegeri = parseFloat(randiman);
      if (!isNaN(randimanDegeri)) {
        setRandiman(randimanDegeri.toFixed(decimalPlaces));
      }
      
      if (yeniFiyat) {
        const yeniFiyatDegeri = parseFloat(yeniFiyat);
        if (!isNaN(yeniFiyatDegeri)) {
          setYeniFiyat(yeniFiyatDegeri.toFixed(decimalPlaces));
        }
      }
      
      if (netFiyat) {
        const netFiyatDegeri = parseFloat(netFiyat);
        if (!isNaN(netFiyatDegeri)) {
          setNetFiyat(netFiyatDegeri.toFixed(decimalPlaces));
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [decimalPlaces]);

  const temizle = useCallback(() => {
    setFindikAgirligi('');
    setIcFindikAgirligi('');
    setElekAltiIcFindik('');
    setSaglamArtıBurusuk('');
    setBurusukFindikMiktari('');
    setCurukFindik('');
    setReferansFiyat('');
    setRandiman(null);
    setNormalRandiman(null);
    setBurusukIleRandiman(null);
    setCurukIleRandiman(null);
    setYeniFiyat(null);
    setNetFiyat(null);
    // Yeni detaylı hesaplama sonuçları
    setToplamIc(null);
    setKabukAtik(null);
    setToplamIcOrani(null);
    setKullanilabilirIcOrani(null);
    setSaglamIcOrani(null);
    setBurusukIcOrani(null);
    setCurukIcOrani(null);
    setCurukKusurOrani(null);
    setKabukOrani(null);
    setCezaOrani(null);
    setCezaliFiyat(null);
    setHesaplandi(false);
    setFocusedInput(null);
    setShowHesaplamaDetaylari(false);
  }, []);

  // Randıman renk ve durum - useMemo ile optimize edildi
  const randimanRenk = useMemo(() => getRandimanColor(randiman), [randiman]);
  
  const randimanDurum = useMemo(() => {
    if (!randiman) return '';
    const deger = parseFloat(randiman);
    if (deger >= CONSTANTS.RANDIMAN_THRESHOLDS.NORMAL) return t.normal;
    return t.normalDegerinAltinda;
  }, [randiman, t.normal, t.normalDegerinAltinda]);

  const kalite = useMemo(() => {
    if (!randiman) return '';
    const deger = parseFloat(randiman);
    if (deger < CONSTANTS.RANDIMAN_THRESHOLDS.LOW) return 'Kötü';
    if (deger >= CONSTANTS.RANDIMAN_THRESHOLDS.NORMAL && deger <= CONSTANTS.RANDIMAN_THRESHOLDS.GOOD) return 'Normal';
    return 'İyi';
  }, [randiman]);

  const kaliteRenk = useMemo(() => {
    if (!randiman) return Colors.neutral.gray.dark;
    const deger = parseFloat(randiman);
    if (deger < CONSTANTS.RANDIMAN_THRESHOLDS.LOW) return Colors.status.error; // Kırmızı
    if (deger >= CONSTANTS.RANDIMAN_THRESHOLDS.NORMAL && deger <= CONSTANTS.RANDIMAN_THRESHOLDS.GOOD) return Colors.primary.main; // Yeşil
    return Colors.status.success; // Yeşil
  }, [randiman]);

  // Başlık font boyutu - useMemo ile optimize edildi
  const titleFontSize = useMemo(() => {
    if (isWeb) {
      if (screenWidth >= CONSTANTS.SCREEN_BREAKPOINTS.LARGE) return 22;
      else if (screenWidth >= CONSTANTS.SCREEN_BREAKPOINTS.MEDIUM) return 20;
      else if (screenWidth >= 600) return 18;
      else return 16;
    } else {
      if (screenWidth >= 414) return 18;
      else if (screenWidth >= CONSTANTS.SCREEN_BREAKPOINTS.SMALL) return 16;
      else return 14;
    }
  }, [isWeb, screenWidth]);

  // Wrapper component ve props - useMemo ile optimize edildi
  const WrapperComponent = useMemo(() => 
    isWeb ? View : (Platform.OS === 'ios' ? KeyboardAvoidingView : View), 
    [isWeb]
  );
  
  const wrapperProps = useMemo(() => {
    if (isWeb) {
      return { style: [styles.container, { minHeight: '100vh', backgroundColor: activeColors.primary.background }] };
    } else if (Platform.OS === 'ios') {
      return { 
        style: [styles.container, { backgroundColor: activeColors.primary.background }], 
        behavior: 'padding',
        keyboardVerticalOffset: 0,
        enabled: true
      };
    } else {
      return { style: [styles.container, { backgroundColor: activeColors.primary.background }] };
    }
  }, [isWeb, activeColors.primary.background]);

  // ScrollView contentContainerStyle - useMemo ile optimize edildi
  const scrollContentStyle = useMemo(() => [
    styles.scrollContent, 
    isWeb && styles.scrollContentWeb,
    {
      // Sabit padding - klavye açıldığında scroll hareket etmesin
      paddingBottom: isWeb 
        ? CONSTANTS.PADDING_BOTTOM.WEB
        : (Platform.OS === 'android' ? CONSTANTS.PADDING_BOTTOM.ANDROID : CONSTANTS.PADDING_BOTTOM.IOS),
    }
  ], [isWeb]);

  // Splash Screen Component - koşullu render (tüm hook'lar çağrıldıktan sonra)
  // Platform-agnostic: iOS, Android ve Web'de çalışır
  if (showSplash) {
    return (
      <View style={styles.splashContainer}>
        <StatusBar style="light" translucent={Platform.OS === 'android'} />
        <LinearGradient
          colors={activeColors.gradient.primary}
          style={styles.splashGradient}
        >
          <Animated.View
            style={[
              styles.splashContent,
              {
                opacity: splashOpacity,
                transform: [{ scale: splashScale }],
              },
            ]}
          >
            <Image
              source={require('./assets/findik-randiman-logo.png')}
              style={styles.splashLogo}
              resizeMode="contain"
            />
          </Animated.View>
        </LinearGradient>
      </View>
    );
  }

  return (
    <WrapperComponent {...wrapperProps}>
      <StatusBar style={darkMode ? "dark" : "light"} />
      <LinearGradient
        colors={activeColors.gradient.primary}
        style={styles.gradient}
      >
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={scrollContentStyle}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="none"
          nestedScrollEnabled={true}
          keyboardEventThrottle={16}
          scrollEventThrottle={16}
          scrollEnabled={true}
          bounces={false}
        >
          <Text 
            style={[
              styles.cardTitle,
              { 
                color: activeColors.neutral.white,
                fontSize: isSmallScreen ? 18 : isTablet ? 24 : 20,
              }
            ]}
          >
            {t.appName}
          </Text>
          <View style={[
            styles.card,
            { backgroundColor: activeColors.card?.background || activeColors.neutral.white },
            { borderColor: activeColors.card?.border || 'rgba(46, 125, 50, 0.15)' },
            isWeb && { maxWidth: '100%' },
            isSmallScreen && styles.cardSmall,
            isTablet && styles.cardTablet
          ]}>
            <View style={styles.inputGroup}>
              <View style={styles.inputLabelContainer}>
                <Ionicons 
                  name="leaf-outline" 
                  size={16} 
                  color={activeColors.primary.dark}
                  style={{ marginRight: 8 }}
                />
                <Text style={[
                  styles.inputLabel,
                  { color: activeColors.primary.dark },
                  isSmallScreen && styles.inputLabelSmall
                ]}>{t.kabukluFindik}</Text>
              </View>
              <View style={styles.quickSelectContainer}>
                <TouchableOpacity
                  style={[
                    styles.quickSelectButton,
                    { backgroundColor: activeColors.hazelnut?.lightest || activeColors.primary.lightest, borderColor: activeColors.hazelnut?.main || activeColors.primary.main }
                  ]}
                  onPress={() => setFindikAgirligi('250')}
                  activeOpacity={0.7}
                  accessibilityLabel="250 gram seç"
                  accessibilityHint="Kabuklu fındık miktarını 250 gram olarak ayarlar"
                >
                  <Text style={[styles.quickSelectText, { color: activeColors.hazelnut?.dark || activeColors.primary.dark }]}>250 Gr</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.quickSelectButton,
                    { backgroundColor: activeColors.hazelnut?.lightest || activeColors.primary.lightest, borderColor: activeColors.hazelnut?.main || activeColors.primary.main }
                  ]}
                  onPress={() => setFindikAgirligi('500')}
                  activeOpacity={0.7}
                  accessibilityLabel="500 gram seç"
                  accessibilityHint="Kabuklu fındık miktarını 500 gram olarak ayarlar"
                >
                  <Text style={[styles.quickSelectText, { color: activeColors.hazelnut?.dark || activeColors.primary.dark }]}>500 Gr</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.quickSelectButton,
                    { backgroundColor: activeColors.hazelnut?.lightest || activeColors.primary.lightest, borderColor: activeColors.hazelnut?.main || activeColors.primary.main }
                  ]}
                  onPress={() => setFindikAgirligi('1000')}
                  activeOpacity={0.7}
                  accessibilityLabel="1000 gram seç"
                  accessibilityHint="Kabuklu fındık miktarını 1000 gram olarak ayarlar"
                >
                  <Text style={[styles.quickSelectText, { color: activeColors.hazelnut?.dark || activeColors.primary.dark }]}>1000 Gr</Text>
                </TouchableOpacity>
              </View>
              <View style={[
                styles.inputWrapper,
                { 
                  backgroundColor: activeColors.neutral.white, 
                  borderColor: activeColors.neutral.gray.medium 
                }
              ]}>
                <TextInput
                  ref={findikAgirligiInputRef}
                  style={[styles.input, { color: activeColors.neutral.gray.darkest }]}
                  placeholder={t.ornek100}
                  placeholderTextColor={activeColors.neutral.gray.dark}
                  keyboardType={Platform.OS === 'ios' ? 'decimal-pad' : 'numeric'}
                  value={findikAgirligi}
                  onFocus={() => handleInputFocus('findikAgirligi')}
                  onBlur={handleInputBlur}
                  onChangeText={createNumericHandler(setFindikAgirligi)}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  underlineColorAndroid="transparent"
                  autoComplete="off"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="none"
                  importantForAutofill="no"
                  selectTextOnFocus={false}
                  caretHidden={false}
                  accessibilityLabel={t.kabukluFindik}
                  accessibilityHint="Kabuklu fındık miktarını gram cinsinden girin"
                />
                <Text style={[styles.inputSuffix, { color: activeColors.neutral.gray.darker }]}>Gram (Gr)</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              {/* Üst: Sağlam Fındık */}
              <View style={styles.inputLabelContainer}>
                <Ionicons 
                  name="checkmark-circle-outline" 
                  size={16} 
                  color={activeColors.primary.light}
                  style={{ marginRight: 8 }}
                />
                <Text style={[
                  styles.inputLabel,
                  { color: activeColors.primary.dark },
                  isSmallScreen && styles.inputLabelSmall
                ]}>{t.saglamIcFindik}</Text>
              </View>
              <View style={[
                styles.inputWrapper,
                { 
                  backgroundColor: activeColors.neutral.white, 
                  borderColor: activeColors.neutral.gray.medium 
                }
              ]}>
                <TextInput
                  ref={icFindikAgirligiInputRef}
                  style={[styles.input, { color: activeColors.neutral.gray.darkest }]}
                  placeholder={t.ornek45}
                  placeholderTextColor={activeColors.neutral.gray.dark}
                  keyboardType={Platform.OS === 'ios' ? 'decimal-pad' : 'numeric'}
                  value={icFindikAgirligi}
                  onFocus={() => handleInputFocus('icFindikAgirligi')}
                  onBlur={handleInputBlur}
                  onChangeText={(text) => {
                    createNumericHandler(setIcFindikAgirligi)(text);
                    // Buruşuk Fındık Miktarı = (Sağlam + Buruşuk) - Sağlam Fındık
                    const toplam = parseFloat(saglamArtıBurusuk) || 0;
                    const saglam = parseFloat(text) || 0;
                    const burusuk = toplam - saglam;
                    setBurusukFindikMiktari(burusuk > 0 ? burusuk.toString() : '');
                  }}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  underlineColorAndroid="transparent"
                  autoComplete="off"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="none"
                  importantForAutofill="no"
                  selectTextOnFocus={false}
                  caretHidden={false}
                  accessibilityLabel={t.saglamIcFindik}
                  accessibilityHint="Sağlam fındık miktarını gram cinsinden girin"
                />
                <Text style={[styles.inputSuffix, { color: activeColors.neutral.gray.darker }]}>Gram (Gr)</Text>
              </View>

              {/* Alt: Sağlam + Buruşuk */}
              <View style={[styles.inputLabelContainer, { marginTop: 16 }]}>
                <Ionicons 
                  name="add-circle-outline" 
                  size={16} 
                  color={activeColors.primary.main}
                  style={{ marginRight: 8 }}
                />
                <Text style={[
                  styles.inputLabel,
                  { color: activeColors.primary.dark },
                  isSmallScreen && styles.inputLabelSmall
                ]}>{t.saglamArtıBurusuk}</Text>
              </View>
              <View style={[
                styles.inputWrapper,
                { 
                  backgroundColor: activeColors.neutral.white, 
                  borderColor: activeColors.neutral.gray.medium 
                }
              ]}>
                <TextInput
                  ref={saglamArtıBurusukInputRef}
                  style={[styles.input, { color: activeColors.neutral.gray.darkest }]}
                  placeholder={t.ornek45}
                  placeholderTextColor={activeColors.neutral.gray.dark}
                  keyboardType={Platform.OS === 'ios' ? 'decimal-pad' : 'numeric'}
                  value={saglamArtıBurusuk}
                  onFocus={() => handleInputFocus('saglamArtıBurusuk')}
                  onBlur={handleInputBlur}
                  onChangeText={(text) => {
                    createNumericHandler(setSaglamArtıBurusuk)(text);
                    // Buruşuk Fındık Miktarı = (Sağlam + Buruşuk) - Sağlam Fındık
                    const toplam = parseFloat(text) || 0;
                    const saglam = parseFloat(icFindikAgirligi) || 0;
                    const burusuk = toplam - saglam;
                    setBurusukFindikMiktari(burusuk > 0 ? burusuk.toString() : '');
                  }}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  underlineColorAndroid="transparent"
                  autoComplete="off"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="none"
                  importantForAutofill="no"
                  selectTextOnFocus={false}
                  caretHidden={false}
                  accessibilityLabel={t.saglamArtıBurusuk}
                  accessibilityHint="Sağlam ve buruşuk fındık toplamını gram cinsinden girin"
                />
                <Text style={[styles.inputSuffix, { color: activeColors.neutral.gray.darker }]}>Gram (Gr)</Text>
              </View>

              {/* Alt: Buruşuk Fındık Miktarı */}
              <View style={[styles.inputLabelContainer, { marginTop: 16 }]}>
                <Ionicons 
                  name="remove-circle-outline" 
                  size={16} 
                  color={activeColors.status.warning}
                  style={{ marginRight: 8 }}
                />
                <Text style={[
                  styles.inputLabel,
                  { color: activeColors.primary.dark },
                  isSmallScreen && styles.inputLabelSmall
                ]}>{t.burusukFindikMiktari}</Text>
              </View>
              <View style={[
                styles.inputWrapper,
                styles.inputWrapperReadOnly,
                { 
                  backgroundColor: activeColors.neutral.gray.lightest || '#F5F5F5', 
                  borderColor: activeColors.neutral.gray.light || '#E0E0E0',
                }
              ]}>
                <TextInput
                  ref={burusukFindikMiktariInputRef}
                  style={[
                    styles.input, 
                    styles.inputReadOnly,
                    { color: activeColors.neutral.gray.darker || '#616161' }
                  ]}
                  placeholder={t.ornek5}
                  placeholderTextColor={activeColors.neutral.gray.dark}
                  keyboardType={Platform.OS === 'ios' ? 'decimal-pad' : 'numeric'}
                  value={burusukFindikMiktari}
                  editable={false}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  underlineColorAndroid="transparent"
                  autoComplete="off"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="none"
                  importantForAutofill="no"
                  selectTextOnFocus={false}
                  caretHidden={true}
                  accessibilityLabel={t.burusukFindikMiktari}
                  accessibilityHint="Buruşuk fındık miktarı otomatik olarak hesaplanır (salt okunur)"
                  accessibilityRole="text"
                />
                <Text style={[styles.inputSuffix, { color: activeColors.neutral.gray.darker }]}>Gram (Gr)</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <View style={styles.inputLabelContainer}>
                <Ionicons 
                  name="close-circle-outline" 
                  size={16} 
                  color={activeColors.status.error}
                  style={{ marginRight: 8 }}
                />
                <Text style={[
                  styles.inputLabel,
                  { color: activeColors.primary.dark },
                  isSmallScreen && styles.inputLabelSmall
                ]}>{t.curukFindik}</Text>
              </View>
              <View style={[
                styles.inputWrapper,
                { 
                  backgroundColor: activeColors.neutral.white, 
                  borderColor: activeColors.neutral.gray.medium 
                }
              ]}>
                <TextInput
                  ref={curukFindikInputRef}
                  style={[styles.input, { color: activeColors.neutral.gray.darkest }]}
                  placeholder={t.ornek3}
                  placeholderTextColor={activeColors.neutral.gray.dark}
                  keyboardType={Platform.OS === 'ios' ? 'decimal-pad' : 'numeric'}
                  value={curukFindik}
                  onFocus={() => handleInputFocus('curukFindik')}
                  onBlur={handleInputBlur}
                  onChangeText={createNumericHandler(setCurukFindik)}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  underlineColorAndroid="transparent"
                  autoComplete="off"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="none"
                  importantForAutofill="no"
                  selectTextOnFocus={false}
                  caretHidden={false}
                  accessibilityLabel={t.curukFindik}
                  accessibilityHint="Çürük fındık miktarını gram cinsinden girin (opsiyonel)"
                />
                <Text style={[styles.inputSuffix, { color: activeColors.neutral.gray.darker }]}>Gram (Gr)</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <View style={styles.inputLabelContainer}>
                <Ionicons 
                  name="cash-outline" 
                  size={16} 
                  color={activeColors.status.info}
                  style={{ marginRight: 8 }}
                />
                <Text style={[
                  styles.inputLabel,
                  { color: activeColors.primary.dark },
                  isSmallScreen && styles.inputLabelSmall
                ]}>{t.referansFiyat}</Text>
              </View>
              <View 
                ref={referansFiyatWrapperRef}
                style={[
                  styles.inputWrapper,
                  { 
                    backgroundColor: activeColors.neutral.white, 
                    borderColor: activeColors.neutral.gray.medium 
                  }
                ]}>
                <TextInput
                  ref={referansFiyatInputRef}
                  style={[styles.input, { color: activeColors.neutral.gray.darkest }]}
                  placeholder={t.ornek150}
                  placeholderTextColor={activeColors.neutral.gray.dark}
                  keyboardType={Platform.OS === 'ios' ? 'decimal-pad' : 'numeric'}
                  value={referansFiyat}
                  onFocus={() => handleInputFocus('referansFiyat')}
                  onBlur={handleInputBlur}
                  onChangeText={createNumericHandler(setReferansFiyat)}
                  returnKeyType="done"
                  blurOnSubmit={true}
                  underlineColorAndroid="transparent"
                  autoComplete="off"
                  autoCorrect={false}
                  spellCheck={false}
                  textContentType="none"
                  importantForAutofill="no"
                  selectTextOnFocus={false}
                  caretHidden={false}
                  accessibilityLabel={t.referansFiyat}
                  accessibilityHint="Referans fiyatı TL/Kg cinsinden girin (opsiyonel)"
                />
                <Text style={[styles.inputSuffix, { color: activeColors.neutral.gray.darker }]}>TL / Kg</Text>
              </View>
            </View>

            <View style={[
              styles.buttonContainer,
              isSmallScreen && styles.buttonContainerSmall,
              isTablet && styles.buttonContainerTablet
            ]}>
              <TouchableOpacity
                style={[
                  styles.button, 
                  styles.buttonPrimary,
                  isSmallScreen && styles.buttonSmall,
                  isTablet && styles.buttonTablet,
                  {
                    borderWidth: 0,
                  }
                ]}
                onPress={hesaplaRandiman}
                activeOpacity={0.85}
                disabled={(!findikAgirligi || !icFindikAgirligi) || isCalculating}
                accessibilityLabel={t.randimanHesapla}
                accessibilityHint="Randıman hesaplamasını başlatır"
                accessibilityRole="button"
              >
                <LinearGradient
                  colors={(!findikAgirligi || !icFindikAgirligi) 
                    ? [activeColors.neutral.gray.medium, activeColors.neutral.gray.medium]
                    : activeColors.gradient.button}
                  style={[
                    styles.buttonGradient,
                    isSmallScreen && styles.buttonGradientSmall,
                    isTablet && styles.buttonGradientTablet
                  ]}
                >
                  {isCalculating ? (
                    <ActivityIndicator size="small" color={activeColors.neutral.white} />
                  ) : (
                    <Text style={[
                      styles.buttonText, 
                      isWeb && styles.buttonTextWeb,
                      isSmallScreen && styles.buttonTextSmall,
                      isTablet && styles.buttonTextTablet
                    ]}>
                      {t.randimanHesapla}
                    </Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.button, 
                  styles.buttonSecondary,
                  isSmallScreen && styles.buttonSmall,
                  isSmallScreen && styles.buttonSecondarySmall,
                  isTablet && styles.buttonTablet,
                  isTablet && styles.buttonSecondaryTablet
                ]}
                onPress={temizle}
                activeOpacity={0.85}
                disabled={!findikAgirligi && !icFindikAgirligi && !elekAltiIcFindik && !curukFindik && !referansFiyat}
                accessibilityLabel={t.temizle}
                accessibilityHint="Tüm input alanlarını temizler"
                accessibilityRole="button"
              >
                <View style={[
                  styles.buttonGradient,
                  isSmallScreen && styles.buttonGradientSmall,
                  isTablet && styles.buttonGradientTablet,
                  { backgroundColor: 'transparent' }
                ]}>
                  <Text style={[
                    styles.buttonSecondaryText, 
                    isWeb && styles.buttonTextWeb,
                    isSmallScreen && styles.buttonTextSmall,
                    isTablet && styles.buttonTextTablet
                  ]}>
                    {t.temizle}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            {hesaplandi && randiman && (
              <View style={styles.resultContainer}>
                <View style={[
                  styles.resultCard,
                  { 
                    backgroundColor: activeColors.result?.background || activeColors.neutral.white,
                    borderColor: randimanRenk
                  }
                ]}>
                  {/* Başlık */}
                  <View style={styles.resultHeader}>
                    <Ionicons 
                      name="stats-chart-outline" 
                      size={18} 
                      color={activeColors.result?.text || activeColors.primary.dark}
                      style={{ marginRight: 8 }}
                    />
                    <Text style={[styles.resultHeaderText, { color: activeColors.result?.text || activeColors.primary.dark }]}>
                      Hesaplama Sonucu
                    </Text>
                  </View>

                  {/* Randıman ve Fiyat Kartları - Yan Yana */}
                  <View style={[
                    styles.resultCardsContainer,
                    isVerySmallScreen && styles.resultCardsContainerVerySmall,
                    isSmallScreen && styles.resultCardsContainerSmall,
                    isTablet && styles.resultCardsContainerTablet
                  ]}>
                    <View style={[
                      styles.resultCardsRow,
                      isSmallScreen && styles.resultCardsRowSmall,
                      isTablet && styles.resultCardsRowTablet
                    ]}>
                      {/* Randıman Kartı */}
                      <View style={[
                        styles.resultCard,
                        isVerySmallScreen && styles.resultCardVerySmall,
                        isSmallScreen && styles.resultCardSmall,
                        isTablet && styles.resultCardTablet,
                        { 
                          backgroundColor: activeColors.neutral.white 
                        }
                      ]}>
                        <Text 
                          numberOfLines={1}
                          adjustsFontSizeToFit={true}
                          minimumFontScale={0.7}
                          style={[
                            styles.resultCardLabel,
                            isVerySmallScreen && styles.resultCardLabelVerySmall,
                            isSmallScreen && styles.resultCardLabelSmall,
                            isTablet && styles.resultCardLabelTablet,
                            { 
                              color: randimanRenk,
                              textAlign: 'center'
                            }
                          ]}>
                          RANDIMAN
                        </Text>
                        <Text 
                          numberOfLines={1}
                          adjustsFontSizeToFit={true}
                          minimumFontScale={0.6}
                          style={[
                            styles.resultCardValue,
                            isVerySmallScreen && styles.resultCardValueVerySmall,
                            isSmallScreen && styles.resultCardValueSmall,
                            isTablet && styles.resultCardValueTablet,
                            { color: randimanRenk }
                          ]}>
                          %{randiman}
                        </Text>
                        {randiman && (() => {
                          const randimanDegeri = parseFloat(randiman);
                          let durumText = '';
                          let durumRenk = activeColors.neutral.gray.darker;
                          if (randimanDegeri === CONSTANTS.RANDIMAN_THRESHOLDS.NORMAL) {
                            durumText = 'Normal';
                            durumRenk = activeColors.status.success || activeColors.primary.main;
                          } else if (randimanDegeri < CONSTANTS.RANDIMAN_THRESHOLDS.LOW) {
                            durumText = 'Düşük';
                            durumRenk = activeColors.status.error;
                          } else {
                            durumText = 'İyi';
                            durumRenk = activeColors.status.success || randimanRenk;
                          }
                          return (
                            <Text style={[
                              styles.resultCardStatus,
                              isVerySmallScreen && styles.resultCardStatusVerySmall,
                              isSmallScreen && styles.resultCardStatusSmall,
                              isTablet && styles.resultCardStatusTablet,
                              { color: durumRenk }
                            ]}>
                              {durumText}
                        </Text>
                          );
                        })()}
                      </View>
                      
                      {/* Fiyat Kartı */}
                      {yeniFiyat && (
                        <View style={[
                          styles.resultCard,
                          styles.resultCardSecond,
                          isVerySmallScreen && styles.resultCardVerySmall,
                          isSmallScreen && styles.resultCardSmall,
                          isSmallScreen && styles.resultCardSecondSmall,
                          isTablet && styles.resultCardTablet,
                          isTablet && styles.resultCardSecondTablet,
                          { 
                            backgroundColor: activeColors.neutral.white 
                          }
                        ]}>
                          <Text 
                            numberOfLines={1}
                            adjustsFontSizeToFit={true}
                            minimumFontScale={0.7}
                            style={[
                              styles.resultCardLabel,
                              isVerySmallScreen && styles.resultCardLabelVerySmall,
                              isSmallScreen && styles.resultCardLabelSmall,
                              isTablet && styles.resultCardLabelTablet,
                              { 
                                color: activeColors.primary.main,
                                textAlign: 'center'
                              }
                            ]}>
                            FİYAT
                          </Text>
                          <Text 
                            numberOfLines={1}
                            adjustsFontSizeToFit={true}
                            minimumFontScale={0.6}
                            style={[
                              styles.resultCardValue,
                              isVerySmallScreen && styles.resultCardValueVerySmall,
                              isSmallScreen && styles.resultCardValueSmall,
                              isTablet && styles.resultCardValueTablet,
                              { color: activeColors.primary.main }
                            ]}>
                            {cezaliFiyat || yeniFiyat}
                          </Text>
                          <Text style={[
                            styles.resultCardUnit,
                            isVerySmallScreen && styles.resultCardUnitVerySmall,
                            isSmallScreen && styles.resultCardUnitSmall,
                            isTablet && styles.resultCardUnitTablet,
                            { color: activeColors.primary.main }
                          ]}>
                            TL / Kg
                          </Text>
                        </View>
                      )}
                    </View>
                  </View>

                  {/* Hesaplama Detayları Tablosu */}
                  <View style={[styles.infoContainer, { marginTop: 16 }]}>
                    <TouchableOpacity
                      style={[
                        styles.tableHeader,
                        isSmallScreen && styles.tableHeaderSmall,
                        isTablet && styles.tableHeaderTablet,
                        { backgroundColor: activeColors.primary.main }
                      ]}
                      onPress={() => setShowHesaplamaDetaylari(!showHesaplamaDetaylari)}
                      activeOpacity={0.8}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                        <Ionicons 
                          name="list-outline" 
                          size={isSmallScreen ? 14 : isTablet ? 18 : 16} 
                          color={activeColors.neutral.white}
                          style={{ marginRight: 8 }}
                        />
                        <Text style={[
                          styles.tableHeaderText,
                          isSmallScreen && styles.tableHeaderTextSmall,
                          isTablet && styles.tableHeaderTextTablet
                        ]}>{t.hesaplamaDetaylari}</Text>
                      </View>
                      <Ionicons 
                        name={showHesaplamaDetaylari ? "chevron-up" : "chevron-down"} 
                        size={isSmallScreen ? 16 : isTablet ? 20 : 18} 
                        color={activeColors.neutral.white}
                      />
                    </TouchableOpacity>
                    
                    {showHesaplamaDetaylari && (
                      <>
                    {/* 1. GİRDİLER - Ağırlıklar (Gram) */}
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'kabuklu' ? null : 'kabuklu')}
                      style={[
                        styles.tableRow,
                        isSmallScreen && styles.tableRowSmall,
                        isTablet && styles.tableRowTablet,
                        { 
                          backgroundColor: focusedRow === 'kabuklu' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[
                        styles.tableLabel,
                        isSmallScreen && styles.tableLabelSmall,
                        isTablet && styles.tableLabelTablet,
                        { color: activeColors.neutral.gray.darker }
                      ]}>{t.kabukluFindikTable}</Text>
                      <Text style={[
                        styles.tableValue,
                        isSmallScreen && styles.tableValueSmall,
                        isTablet && styles.tableValueTablet,
                        { color: activeColors.neutral.gray.darkest }
                      ]}>{findikAgirligi ? `${findikAgirligi} Gr` : '-'}</Text>
                    </TouchableOpacity>
                    <View style={[
                      styles.tableDivider,
                      isSmallScreen && styles.tableDividerSmall,
                      isTablet && styles.tableDividerTablet,
                      { backgroundColor: activeColors.neutral.gray.light }
                    ]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'saglam' ? null : 'saglam')}
                      style={[
                        styles.tableRow,
                        isSmallScreen && styles.tableRowSmall,
                        isTablet && styles.tableRowTablet,
                        { 
                          backgroundColor: focusedRow === 'saglam' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[
                        styles.tableLabel,
                        isSmallScreen && styles.tableLabelSmall,
                        isTablet && styles.tableLabelTablet,
                        { color: activeColors.neutral.gray.darker }
                      ]}>{t.saglamIcFindikTable}</Text>
                      <Text style={[
                        styles.tableValue,
                        isSmallScreen && styles.tableValueSmall,
                        isTablet && styles.tableValueTablet,
                        { color: activeColors.neutral.gray.darkest }
                      ]}>{icFindikAgirligi ? `${icFindikAgirligi} Gr` : '-'}</Text>
                    </TouchableOpacity>
                    <View style={[
                      styles.tableDivider,
                      isSmallScreen && styles.tableDividerSmall,
                      isTablet && styles.tableDividerTablet,
                      { backgroundColor: activeColors.neutral.gray.light }
                    ]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'burusuk' ? null : 'burusuk')}
                      style={[
                        styles.tableRow,
                        isSmallScreen && styles.tableRowSmall,
                        isTablet && styles.tableRowTablet,
                        { 
                          backgroundColor: focusedRow === 'burusuk' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[
                        styles.tableLabel,
                        isSmallScreen && styles.tableLabelSmall,
                        isTablet && styles.tableLabelTablet,
                        { color: activeColors.neutral.gray.darker }
                      ]}>{t.burusukFindikTable}</Text>
                      <Text style={[
                        styles.tableValue,
                        isSmallScreen && styles.tableValueSmall,
                        isTablet && styles.tableValueTablet,
                        { color: activeColors.neutral.gray.darkest }
                      ]}>{burusukFindikMiktari && parseFloat(burusukFindikMiktari) > 0 ? `${burusukFindikMiktari} Gr` : '-'}</Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'curuk' ? null : 'curuk')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'curuk' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.curukFindikTable}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {curukFindik && parseFloat(curukFindik) > 0 ? `${curukFindik} Gr` : '-'}
                      </Text>
                    </TouchableOpacity>
                    
                    {/* 2. HESAPLANAN AĞIRLIKLAR */}
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'toplamIc' ? null : 'toplamIc')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'toplamIc' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.toplamIc}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {toplamIc ? `${toplamIc} Gr` : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'kabuk' ? null : 'kabuk')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'kabuk' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.kabuk}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {kabukAtik ? `${kabukAtik} Gr` : '-'}
                      </Text>
                    </TouchableOpacity>
                    
                    {/* 3. ORANLAR (%) */}
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'toplamIcOrani' ? null : 'toplamIcOrani')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'toplamIcOrani' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.toplamIcOrani}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {toplamIcOrani ? `%${toplamIcOrani}` : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'kullanilabilirIcOrani' ? null : 'kullanilabilirIcOrani')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'kullanilabilirIcOrani' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.kullanilabilirIcOrani}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {kullanilabilirIcOrani ? `%${kullanilabilirIcOrani}` : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'saglamIcOrani' ? null : 'saglamIcOrani')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'saglamIcOrani' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.saglamIcOrani}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {saglamIcOrani ? `%${saglamIcOrani}` : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'burusukIcOrani' ? null : 'burusukIcOrani')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'burusukIcOrani' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.burusukIcOrani}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {(elekAltiIcFindik && parseFloat(elekAltiIcFindik) > 0) || (burusukFindikMiktari && parseFloat(burusukFindikMiktari) > 0) ? (burusukIcOrani ? `%${burusukIcOrani}` : '-') : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'curukIcOrani' ? null : 'curukIcOrani')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'curukIcOrani' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.curukIcOrani}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {curukFindik && parseFloat(curukFindik) > 0 ? `%${curukIcOrani || '0.00'}` : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'curukKusurOrani' ? null : 'curukKusurOrani')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'curukKusurOrani' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.curukKusurOrani}</Text>
                      <Text style={[styles.tableValue, { color: curukFindik && parseFloat(curukFindik) > 0 && parseFloat(curukKusurOrani || 0) > 5 ? activeColors.status.error : activeColors.neutral.gray.darkest }]}>
                        {curukFindik && parseFloat(curukFindik) > 0 ? `%${curukKusurOrani || '0.00'}${parseFloat(curukKusurOrani || 0) > 5 ? ' ⚠️' : ''}` : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'kabukOrani' ? null : 'kabukOrani')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'kabukOrani' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.kabukOrani}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {kabukOrani ? `%${kabukOrani}` : '-'}
                      </Text>
                    </TouchableOpacity>
                    
                    {/* 4. RANDIMAN BİLGİLERİ */}
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'normalRandiman' ? null : 'normalRandiman')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'normalRandiman' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.normalRandiman}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {normalRandiman ? `%${normalRandiman}` : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'burusukIleRandiman' ? null : 'burusukIleRandiman')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'burusukIleRandiman' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.burusukIleRandiman}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {(elekAltiIcFindik && parseFloat(elekAltiIcFindik) > 0) || (burusukFindikMiktari && parseFloat(burusukFindikMiktari) > 0) ? (burusukIleRandiman ? `%${burusukIleRandiman}` : '-') : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'curukIleRandiman' ? null : 'curukIleRandiman')}
                      style={[
                        styles.tableRow,
                        (!yeniFiyat && !referansFiyat) ? styles.tableRowLast : {},
                        { 
                          backgroundColor: focusedRow === 'curukIleRandiman' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.curukIleRandiman}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {curukFindik && parseFloat(curukFindik) > 0 ? `%${curukIleRandiman || randiman || '0.00'}` : (randiman ? `%${randiman}` : '-')}
                      </Text>
                    </TouchableOpacity>
                    
                    {/* 5. FİYAT BİLGİLERİ */}
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'referansFiyat' ? null : 'referansFiyat')}
                      style={[
                        styles.tableRow,
                        { 
                          backgroundColor: focusedRow === 'referansFiyat' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.elliRandimanFiyat}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {referansFiyat ? `${referansFiyat} TL/kg` : '-'}
                      </Text>
                    </TouchableOpacity>
                    <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                    <TouchableOpacity 
                      activeOpacity={0.7}
                      onPress={() => setFocusedRow(focusedRow === 'ayarlanmisFiyat' ? null : 'ayarlanmisFiyat')}
                      style={[
                        styles.tableRow,
                        cezaliFiyat ? {} : styles.tableRowLast,
                        { 
                          backgroundColor: focusedRow === 'ayarlanmisFiyat' 
                            ? activeColors.primary.lightest 
                            : activeColors.neutral.white 
                        }
                      ]}>
                      <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.ayarlanmisFiyat}</Text>
                      <Text style={[styles.tableValue, { color: activeColors.neutral.gray.darkest }]}>
                        {yeniFiyat ? `${yeniFiyat} TL/kg` : '-'}
                      </Text>
                    </TouchableOpacity>
                    {cezaliFiyat ? (
                      <>
                        <View style={[styles.tableDivider, { backgroundColor: activeColors.neutral.gray.light }]} />
                        <TouchableOpacity 
                          activeOpacity={0.7}
                          onPress={() => setFocusedRow(focusedRow === 'cezaliFiyat' ? null : 'cezaliFiyat')}
                          style={[
                            styles.tableRow,
                            styles.tableRowLast,
                            { 
                              backgroundColor: focusedRow === 'cezaliFiyat' 
                                ? activeColors.primary.lightest 
                                : activeColors.neutral.white 
                            }
                          ]}>
                          <Text style={[styles.tableLabel, { color: activeColors.neutral.gray.darker }]}>{t.cezaUygulanmisFiyat}</Text>
                          <Text style={[styles.tableValue, { color: activeColors.status.error }]}>
                            {cezaliFiyat} TL/kg (Ceza: %{cezaOrani})
                          </Text>
                        </TouchableOpacity>
                      </>
                    ) : null}
                    </>
                  )}
                  </View>
                </View>
              </View>
            )}
          </View>

          {/* Alt Menü */}
          <View style={styles.menuCardWrapper}>
            <TouchableOpacity
              style={[
                styles.menuTabSimple,
                { backgroundColor: activeColors.neutral.white }
              ]}
              onPress={() => {
                setActiveTab('ayarlar');
                setShowSettingsModal(true);
              }}
              activeOpacity={0.8}
            >
              <Ionicons 
                name="settings-outline" 
                size={20} 
                color={activeColors.primary.dark} 
                style={styles.menuTabIcon}
              />
              <Text style={[
                styles.menuTabTextSimple,
                { color: activeColors.primary.dark }
              ]}>
                {t.settings}
              </Text>
            </TouchableOpacity>
            
            {/* Uygulama Amacı */}
            <View style={[
              styles.appPurposeCard,
              {
                backgroundColor: activeColors.neutral.white,
                borderColor: activeColors.primary.lightest,
              }
            ]}>
              <View style={styles.appPurposeHeader}>
                <Ionicons 
                  name="information-circle-outline" 
                  size={20} 
                  color={activeColors.primary.main} 
                  style={{ marginRight: 8 }}
                />
                <Text style={[
                  styles.appPurposeTitle,
                  { color: activeColors.primary.dark }
                ]}>
                  {t.uygulamaAmaci}
                </Text>
              </View>
              <Text style={[
                styles.appPurposeDesc,
                { color: activeColors.neutral.gray.darker }
              ]}>
                {t.uygulamaAmaciDesc}
              </Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>

      {/* Ayarlar Modal */}
      <Modal
        visible={showSettingsModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          setShowSettingsModal(false);
          setActiveTab('randiman');
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={[
              styles.modalHeader,
              isSmallScreen && styles.modalHeaderSmall,
              isTablet && styles.modalHeaderTablet,
              { 
                borderBottomWidth: 0,
                backgroundColor: activeColors.neutral.white,
                paddingHorizontal: isSmallScreen ? 16 : isTablet ? 24 : 20,
                paddingTop: isSmallScreen ? 16 : 20,
                paddingBottom: isSmallScreen ? 12 : 16,
              }
            ]}>
              <Text style={[
                styles.modalTitle,
                isSmallScreen && styles.modalTitleSmall,
                isTablet && styles.modalTitleTablet,
                { 
                  color: activeColors.primary.dark,
                  fontSize: isSmallScreen ? 18 : isTablet ? 22 : 20,
                }
              ]}>{t.settings}</Text>
            </View>

            {/* Header Altı Çizgi */}
            <View style={[styles.modalHeaderDivider, { backgroundColor: activeColors.neutral.gray.medium }]} />

            <ScrollView style={[
              styles.modalBody,
              isSmallScreen && styles.modalBodySmall,
              isTablet && styles.modalBodyTablet,
              {
                paddingHorizontal: isSmallScreen ? 16 : isTablet ? 24 : 20,
                paddingTop: isSmallScreen ? 12 : 16,
                paddingBottom: isSmallScreen ? 12 : 16,
              }
            ]} showsVerticalScrollIndicator={false}>
              {/* 1. Dil Ayarları - En Önemli */}
              <View style={[
                styles.settingsGroup,
                isSmallScreen && styles.settingsGroupSmall
              ]}>
                <Text style={[
                  styles.settingsGroupTitle,
                  isSmallScreen && styles.settingsGroupTitleSmall,
                  isTablet && styles.settingsGroupTitleTablet,
                  { 
                    color: activeColors.primary.dark,
                    fontSize: isSmallScreen ? 14 : isTablet ? 18 : 16,
                    marginBottom: isSmallScreen ? 10 : 12,
                  }
                ]}>{t.dil}</Text>
                
                <View style={[
                  styles.settingRow,
                  isSmallScreen && styles.settingRowSmall,
                  {
                    paddingVertical: isSmallScreen ? 10 : 12,
                    paddingHorizontal: isSmallScreen ? 2 : 4,
                    marginBottom: isSmallScreen ? 10 : 12,
                  }
                ]}>
                  <View style={[
                    styles.settingRowLeft,
                    isSmallScreen && { marginRight: 8 }
                  ]}>
                    <View style={[
                      styles.settingRowText,
                      isSmallScreen && { marginLeft: 8 }
                    ]}>
                      <Text style={[
                        styles.settingRowTitle,
                        isSmallScreen && styles.settingRowTitleSmall,
                        { 
                          color: activeColors.neutral.gray.darkest,
                          fontSize: isSmallScreen ? 13 : 15,
                          marginBottom: isSmallScreen ? 3 : 4,
                        }
                      ]}>{t.dilSecimi}</Text>
                      <Text style={[
                        styles.settingRowDescription,
                        isSmallScreen && styles.settingRowDescriptionSmall,
                        { 
                          color: activeColors.neutral.gray.darker,
                          fontSize: isSmallScreen ? 11 : 12,
                          lineHeight: isSmallScreen ? 14 : 16,
                        }
                      ]}>
                        {t.dilSecimiDesc}
                      </Text>
                    </View>
                  </View>
                  <View style={[
                    styles.languageSelector,
                    isSmallScreen && styles.languageSelectorSmall
                  ]}>
                    <TouchableOpacity
                      style={[
                        styles.languageButton,
                        isSmallScreen && styles.languageButtonSmall,
                        language === 'tr' && styles.languageButtonActive
                      ]}
                      onPress={() => setLanguage('tr')}
                    >
                      <Text style={[
                        styles.languageButtonText,
                        isSmallScreen && styles.languageButtonTextSmall,
                        language === 'tr' && styles.languageButtonTextActive,
                        {
                          fontSize: isSmallScreen ? 12 : 14,
                        }
                      ]}>{t.turkce}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.languageButton,
                        isSmallScreen && styles.languageButtonSmall,
                        language === 'en' && styles.languageButtonActive
                      ]}
                      onPress={() => setLanguage('en')}
                    >
                      <Text style={[
                        styles.languageButtonText,
                        isSmallScreen && styles.languageButtonTextSmall,
                        language === 'en' && styles.languageButtonTextActive,
                        {
                          fontSize: isSmallScreen ? 12 : 14,
                        }
                      ]}>{t.ingilizce}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              {/* 2. Uygulama Bilgileri */}
              <View style={[
                styles.settingsGroup,
                isSmallScreen && styles.settingsGroupSmall
              ]}>
                <Text style={[
                  styles.settingsGroupTitle,
                  isSmallScreen && styles.settingsGroupTitleSmall,
                  isTablet && styles.settingsGroupTitleTablet,
                  { 
                    color: activeColors.primary.dark,
                    fontSize: isSmallScreen ? 14 : isTablet ? 18 : 16,
                    marginBottom: isSmallScreen ? 10 : 12,
                  }
                ]}>{t.uygulama}</Text>
                
                <View style={[
                  styles.infoRow,
                  isSmallScreen && styles.infoRowSmall,
                  { marginBottom: isSmallScreen ? 8 : 10 }
                ]}>
                  <View style={styles.infoRowText}>
                    <Text style={[
                      styles.infoRowTitle,
                      isSmallScreen && styles.infoRowTitleSmall,
                      { fontSize: isSmallScreen ? 13 : 14 }
                    ]}>{t.versiyon}</Text>
                    <Text style={[
                      styles.infoRowValue,
                      isSmallScreen && styles.infoRowValueSmall,
                      { fontSize: isSmallScreen ? 13 : 14 }
                    ]}>1.0.0</Text>
                  </View>
                </View>
                
                <View style={[
                  styles.infoRow,
                  isSmallScreen && styles.infoRowSmall,
                  { marginBottom: isSmallScreen ? 8 : 10 }
                ]}>
                  <View style={styles.infoRowText}>
                    <Text style={[
                      styles.infoRowTitle,
                      isSmallScreen && styles.infoRowTitleSmall,
                      { fontSize: isSmallScreen ? 13 : 14 }
                    ]}>{t.gelistirici}</Text>
                    <Text style={[
                      styles.infoRowValue,
                      isSmallScreen && styles.infoRowValueSmall,
                      { fontSize: isSmallScreen ? 13 : 14 }
                    ]}>{t.gelistiriciAdi || 'Bahadir B. Bekdemir'}</Text>
                  </View>
                </View>
              </View>

              {/* 3. Sosyal Medya ve İletişim */}
              <View style={[
                styles.settingsGroup,
                isSmallScreen && styles.settingsGroupSmall
              ]}>
                <Text style={[
                  styles.settingsGroupTitle,
                  isSmallScreen && styles.settingsGroupTitleSmall,
                  isTablet && styles.settingsGroupTitleTablet,
                  { 
                    color: activeColors.primary.dark,
                    fontSize: isSmallScreen ? 14 : isTablet ? 18 : 16,
                    marginBottom: isSmallScreen ? 10 : 12,
                  }
                ]}>{t.sosyalMedyaVeIletisim}</Text>
                
                <View style={[
                  styles.socialIconsContainer,
                  {
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingVertical: isSmallScreen ? 16 : 20,
                    marginBottom: isSmallScreen ? 8 : 12,
                  }
                ]}>
                  <TouchableOpacity
                    style={[
                      styles.socialIconButton,
                      {
                        marginRight: isSmallScreen ? 16 : 20,
                      }
                    ]}
                    onPress={() => {
                      setContactInfo({
                        type: t.email,
                        address: 'bahadir.b.bekdemir@hotmail.com',
                        url: 'mailto:bahadir.b.bekdemir@hotmail.com',
                        icon: 'mail'
                      });
                      setShowContactModal(true);
                    }}
                    activeOpacity={0.7}
                  >
                    <Ionicons 
                      name="mail" 
                      size={isSmallScreen ? 32 : 40} 
                      color="#007AFF" 
                    />
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[
                      styles.socialIconButton,
                      {
                        marginRight: isSmallScreen ? 16 : 20,
                      }
                    ]}
                    onPress={() => {
                      setContactInfo({
                        type: t.linkedin,
                        address: 'linkedin.com/in/bahadir-b-bekdemir',
                        url: 'https://www.linkedin.com/in/bahadir-b-bekdemir',
                        icon: 'logo-linkedin'
                      });
                      setShowContactModal(true);
                    }}
                    activeOpacity={0.7}
                  >
                    <Ionicons 
                      name="logo-linkedin" 
                      size={isSmallScreen ? 32 : 40} 
                      color="#0077B5" 
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.socialIconButton,
                      {
                        marginRight: isSmallScreen ? 16 : 20,
                      }
                    ]}
                    onPress={() => {
                      setContactInfo({
                        type: t.github,
                        address: 'github.com/bahadir-b-bekdemir',
                        url: 'https://github.com/bahadir-b-bekdemir',
                        icon: 'logo-github'
                      });
                      setShowContactModal(true);
                    }}
                    activeOpacity={0.7}
                  >
                    <Ionicons 
                      name="logo-github" 
                      size={isSmallScreen ? 32 : 40} 
                      color="#181717" 
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.socialIconButton}
                    onPress={() => {
                      setContactInfo({
                        type: t.instagram,
                        address: 'instagram.com/lbahadir.b.bekdemir',
                        url: 'https://www.instagram.com/lbahadir.b.bekdemir',
                        icon: 'logo-instagram'
                      });
                      setShowContactModal(true);
                    }}
                    activeOpacity={0.7}
                  >
                    <Ionicons 
                      name="logo-instagram" 
                      size={isSmallScreen ? 32 : 40} 
                      color="#E4405F" 
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* 4. Gizlilik ve Kullanım Koşulları */}
              <View style={[
                styles.settingsGroup,
                isSmallScreen && styles.settingsGroupSmall
              ]}>
                <Text style={[
                  styles.settingsGroupTitle,
                  isSmallScreen && styles.settingsGroupTitleSmall,
                  isTablet && styles.settingsGroupTitleTablet,
                  { 
                    color: activeColors.primary.dark,
                    fontSize: isSmallScreen ? 14 : isTablet ? 18 : 16,
                    marginBottom: isSmallScreen ? 10 : 12,
                  }
                ]}>{t.gizlilikVeKullanim}</Text>
                
                <TouchableOpacity
                  style={[
                    styles.linkRow,
                    isSmallScreen && styles.linkRowSmall,
                    {
                      paddingVertical: isSmallScreen ? 10 : 12,
                      marginBottom: isSmallScreen ? 8 : 8,
                    }
                  ]}
                  onPress={() => {
                    Linking.openURL('https://example.com/privacy-policy').catch(() => {
                      Alert.alert(t.error || 'Hata', 'Link açılamadı.');
                    });
                  }}
                  activeOpacity={0.7}
                >
                  <View style={styles.infoRowText}>
                    <Text style={[
                      styles.infoRowTitle,
                      isSmallScreen && styles.infoRowTitleSmall,
                      { fontSize: isSmallScreen ? 13 : 14 }
                    ]}>{t.gizlilikPolitikasi}</Text>
                    <Text style={[
                      styles.infoRowValue,
                      isSmallScreen && styles.infoRowValueSmall,
                      { 
                        color: activeColors.primary.main,
                        fontSize: isSmallScreen ? 13 : 14,
                      }
                    ]}>{t.ac}</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.linkRow,
                    isSmallScreen && styles.linkRowSmall,
                    {
                      paddingVertical: isSmallScreen ? 10 : 12,
                      marginBottom: isSmallScreen ? 8 : 8,
                    }
                  ]}
                  onPress={() => {
                    Linking.openURL('https://example.com/terms-of-service').catch(() => {
                      Alert.alert(t.error || 'Hata', 'Link açılamadı.');
                    });
                  }}
                  activeOpacity={0.7}
                >
                  <View style={styles.infoRowText}>
                    <Text style={[
                      styles.infoRowTitle,
                      isSmallScreen && styles.infoRowTitleSmall,
                      { fontSize: isSmallScreen ? 13 : 14 }
                    ]}>{t.kullanimKosullari}</Text>
                    <Text style={[
                      styles.infoRowValue,
                      isSmallScreen && styles.infoRowValueSmall,
                      { 
                        color: activeColors.primary.main,
                        fontSize: isSmallScreen ? 13 : 14,
                      }
                    ]}>{t.ac}</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.linkRow,
                    isSmallScreen && styles.linkRowSmall,
                    {
                      paddingVertical: isSmallScreen ? 10 : 12,
                      marginBottom: isSmallScreen ? 8 : 8,
                    }
                  ]}
                  onPress={() => {
                    Linking.openURL('https://example.com/disclaimer').catch(() => {
                      Alert.alert(t.error || 'Hata', 'Link açılamadı.');
                    });
                  }}
                  activeOpacity={0.7}
                >
                  <View style={styles.infoRowText}>
                    <Text style={[
                      styles.infoRowTitle,
                      isSmallScreen && styles.infoRowTitleSmall,
                      { fontSize: isSmallScreen ? 13 : 14 }
                    ]}>{t.sorumlulukReddi}</Text>
                    <Text style={[
                      styles.infoRowValue,
                      isSmallScreen && styles.infoRowValueSmall,
                      { 
                        color: activeColors.primary.main,
                        fontSize: isSmallScreen ? 13 : 14,
                      }
                    ]}>{t.ac}</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </ScrollView>

            <View style={[
              styles.modalFooter,
              isSmallScreen && styles.modalFooterSmall,
              { 
                borderTopWidth: 1,
                borderTopColor: activeColors.neutral.gray.medium,
                paddingHorizontal: isSmallScreen ? 16 : isTablet ? 24 : 20,
                paddingTop: isSmallScreen ? 16 : 20,
                paddingBottom: isSmallScreen ? 16 : 20,
              }
            ]}>
              <View style={[
                styles.modalButtonContainer,
                isSmallScreen && styles.modalButtonContainerSmall,
                {
                  maxWidth: isSmallScreen ? '100%' : isTablet ? Math.min(screenWidth * 0.85, 650) : Math.min(screenWidth * 0.8, 600),
                  width: isSmallScreen ? '100%' : 'auto',
                  flexDirection: isSmallScreen ? 'column' : 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'center',
                  paddingHorizontal: isSmallScreen ? 16 : isTablet ? 20 : 24,
                }
              ]}>
                <TouchableOpacity
                  style={[
                    styles.modalSaveButton,
                    styles.modalButton,
                    isSmallScreen && styles.modalButtonSmall,
                    { 
                      backgroundColor: activeColors.primary.main,
                      width: isSmallScreen ? '100%' : isTablet ? Math.min(screenWidth * 0.38, 300) : Math.min(screenWidth * 0.35, 280),
                      minWidth: isSmallScreen ? 0 : isTablet ? 180 : 160,
                      maxWidth: isSmallScreen ? '100%' : isTablet ? Math.min(screenWidth * 0.38, 300) : Math.min(screenWidth * 0.35, 280),
                      marginBottom: isSmallScreen ? 12 : 0,
                      marginRight: isSmallScreen ? 0 : isTablet ? 12 : 12,
                      marginLeft: 0,
                      alignSelf: 'center',
                    }
                  ]}
                  onPress={() => {
                    setShowSettingsModal(false);
                    setActiveTab('randiman');
                    Alert.alert(t.success, t.ayarlarKaydedildi);
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.modalSaveButtonText,
                    isSmallScreen && styles.modalSaveButtonTextSmall,
                    { 
                      color: activeColors.neutral.white,
                      fontSize: isSmallScreen ? 14 : 16,
                    }
                  ]}>{t.save}</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.modalCloseButton,
                    styles.modalButton,
                    isSmallScreen && styles.modalButtonSmall,
                    { 
                      backgroundColor: activeColors.neutral.gray.light, 
                      borderColor: activeColors.neutral.gray.medium,
                      width: isSmallScreen ? '100%' : isTablet ? Math.min(screenWidth * 0.38, 300) : Math.min(screenWidth * 0.35, 280),
                      minWidth: isSmallScreen ? 0 : isTablet ? 180 : 160,
                      maxWidth: isSmallScreen ? '100%' : isTablet ? Math.min(screenWidth * 0.38, 300) : Math.min(screenWidth * 0.35, 280),
                      marginLeft: 0,
                      marginRight: 0,
                      alignSelf: 'center',
                    }
                  ]}
                  onPress={() => {
                    setShowSettingsModal(false);
                    setActiveTab('randiman');
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={[
                    styles.modalCloseButtonText,
                    isSmallScreen && styles.modalCloseButtonTextSmall,
                    { 
                      color: activeColors.neutral.gray.darkest,
                      fontSize: isSmallScreen ? 14 : 16,
                    }
                  ]}>{t.close}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* İletişim Bilgisi Modal */}
      <Modal
        visible={showContactModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowContactModal(false)}
      >
        <View style={styles.contactModalOverlay}>
          <View style={[
            styles.contactModalContent,
            {
              backgroundColor: activeColors.neutral.white,
              maxWidth: isSmallScreen ? screenWidth * 0.9 : isTablet ? 500 : 450,
            }
          ]}>
            <View style={[
              styles.contactModalHeader,
              {
                backgroundColor: activeColors.neutral.white,
                borderBottomColor: activeColors.neutral.gray.medium,
              }
            ]}>
              <View style={styles.contactModalHeaderLeft}>
                {contactInfo.icon && (
                  <Ionicons 
                    name={contactInfo.icon} 
                    size={24} 
                    color={activeColors.primary.main} 
                    style={{ marginRight: 12 }}
                  />
                )}
                <Text style={[
                  styles.contactModalTitle,
                  {
                    color: activeColors.primary.dark,
                    fontSize: isSmallScreen ? 18 : 20,
                  }
                ]}>{contactInfo.type}</Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowContactModal(false)}
                style={styles.contactModalCloseButton}
              >
                <Ionicons 
                  name="close" 
                  size={24} 
                  color={activeColors.neutral.gray.darker} 
                />
              </TouchableOpacity>
            </View>
            
            <View style={[
              styles.contactModalBody,
              {
                padding: isSmallScreen ? 16 : 20,
              }
            ]}>
              <Text style={[
                styles.contactModalLabel,
                {
                  color: activeColors.neutral.gray.darkest,
                  fontSize: isSmallScreen ? 13 : 14,
                  marginBottom: 8,
                }
              ]}>{t.adres || 'Adres'}</Text>
              
              <TextInput
                style={[
                  styles.contactModalInput,
                  {
                    backgroundColor: activeColors.neutral.gray.light,
                    borderColor: activeColors.neutral.gray.medium,
                    color: activeColors.neutral.gray.darkest,
                    fontSize: isSmallScreen ? 14 : 16,
                  }
                ]}
                value={contactInfo.address}
                editable={false}
                selectTextOnFocus={true}
                multiline={false}
              />
              
              <View style={[
                styles.contactModalButtons,
                {
                  flexDirection: isSmallScreen ? 'column' : 'row',
                  marginTop: 20,
                }
              ]}>
                <TouchableOpacity
                  style={[
                    styles.contactModalButton,
                    styles.contactModalCopyButton,
                    {
                      backgroundColor: activeColors.neutral.gray.light,
                      borderColor: activeColors.neutral.gray.medium,
                      width: isSmallScreen ? '100%' : '48%',
                      marginRight: isSmallScreen ? 0 : 12,
                      marginBottom: isSmallScreen ? 12 : 0,
                    }
                  ]}
                  onPress={async () => {
                    try {
                      if (Platform.OS === 'web') {
                        await navigator.clipboard.writeText(contactInfo.address);
                      } else {
                        // React Native için Clipboard API kullanılamıyor, alternatif çözüm
                        Alert.alert(t.error || 'Hata', 'Bu özellik şu anda sadece web versiyonunda çalışmaktadır.');
                        return;
                      }
                      Alert.alert(t.success || 'Başarılı', t.kopyalandi || 'Adres panoya kopyalandı');
                    } catch (error) {
                      Alert.alert(t.error || 'Hata', 'Kopyalama başarısız oldu');
                    }
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons 
                    name="copy-outline" 
                    size={18} 
                    color={activeColors.neutral.gray.darkest} 
                    style={{ marginRight: 8 }}
                  />
                  <Text style={[
                    styles.contactModalButtonText,
                    {
                      color: activeColors.neutral.gray.darkest,
                      fontSize: isSmallScreen ? 14 : 16,
                    }
                  ]}>{t.kopyala || 'Kopyala'}</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.contactModalButton,
                    styles.contactModalOpenButton,
                    {
                      backgroundColor: activeColors.primary.main,
                      width: isSmallScreen ? '100%' : '48%',
                    }
                  ]}
                  onPress={() => {
                    Linking.openURL(contactInfo.url).catch(() => {
                      Alert.alert(t.error || 'Hata', 'Link açılamadı.');
                    });
                    setShowContactModal(false);
                  }}
                  activeOpacity={0.8}
                >
                  <Ionicons 
                    name="open-outline" 
                    size={18} 
                    color={activeColors.neutral.white} 
                    style={{ marginRight: 8 }}
                  />
                  <Text style={[
                    styles.contactModalButtonText,
                    {
                      color: activeColors.neutral.white,
                      fontSize: isSmallScreen ? 14 : 16,
                    }
                  ]}>{t.ac}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </WrapperComponent>
  );
}

// Dinamik stiller oluşturma fonksiyonu
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary.background,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
    paddingTop: 40,
    paddingBottom: 16,
    backgroundColor: 'transparent',
  },
  scrollContentWeb: {
    maxWidth: 650,
    width: '100%',
    alignSelf: 'center',
    paddingTop: 32,
    paddingBottom: 32,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    paddingHorizontal: 16,
    width: '100%',
    minHeight: 48,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    width: '100%',
  },
  titleUnderlineWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 12,
  },
  titleUnderline: {
    width: 50,
    height: 4,
    borderRadius: 100,
    transform: [{ scaleY: 0.3 }],
  },
  titleIcon: {
    opacity: 1,
    marginRight: 12,
    shadowColor: Colors.shadow.default,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  title: {
    fontWeight: '700',
    color: Colors.neutral.white,
    textAlign: 'center',
    flexWrap: 'nowrap',
    includeFontPadding: false,
    textAlignVertical: 'center',
    letterSpacing: 0.8,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  cardTitle: {
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 5,
    width: '100%',
    letterSpacing: 0.5,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    paddingBottom: 16,
    shadowColor: Colors.shadow.default,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    borderWidth: 1.5,
    borderColor: 'rgba(46, 125, 50, 0.15)',
  },
  cardSmall: {
    padding: 16,
    borderRadius: 16,
  },
  cardTablet: {
    padding: 32,
  },
  inputGroup: {
    marginBottom: 24,
    width: '100%',
    minWidth: 0,
  },
  inputLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    width: '100%',
    minWidth: 0,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primary.dark,
    marginLeft: 0,
    flex: 1,
    flexWrap: 'wrap',
    lineHeight: 21,
    letterSpacing: 0.2,
  },
  inputLabelSmall: {
    fontSize: 14,
    lineHeight: 19,
  },
  quickSelectContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    width: '100%',
    minWidth: 0,
    gap: 8,
  },
  quickSelectButton: {
    flex: 1,
    flexShrink: 1,
    backgroundColor: Colors.primary.lightest,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.primary.main,
    minHeight: 44,
    minWidth: 0,
    shadowColor: Colors.primary.main,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  quickSelectText: {
    color: Colors.primary.dark,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    flexWrap: 'wrap',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.neutral.white,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: Colors.neutral.gray.medium,
    minWidth: 0,
    width: '100%',
    transition: 'all 0.3s ease',
    shadowColor: Colors.shadow.light,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  inputWrapperFocused: {
    // Focus durumunda renk değişimi yok, sadece hafif shadow efekti
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    flex: 1,
    flexShrink: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    color: Colors.neutral.gray.darkest,
    minHeight: 44,
    maxHeight: 52,
    minWidth: 0,
    lineHeight: 22,
  },
  inputWrapperReadOnly: {
    backgroundColor: Colors.neutral.gray.lightest || '#F5F5F5',
    borderColor: Colors.neutral.gray.light || '#E0E0E0',
    borderWidth: 1.5,
    shadowOpacity: 0.05,
    elevation: 0.5,
  },
  inputReadOnly: {
    color: Colors.neutral.gray.darker || '#616161',
    fontWeight: '500',
  },
  inputSuffix: {
    flexShrink: 0,
    paddingRight: 16,
    paddingLeft: 8,
    fontSize: 13,
    color: Colors.neutral.gray.darker,
    fontWeight: '600',
    minWidth: 72,
    textAlign: 'right',
    letterSpacing: 0.2,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 24,
    gap: 12,
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
  },
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    flex: 0,
    width: '48%',
    minWidth: '48%',
    maxWidth: '48%',
    height: 48,
    borderWidth: 0,
    alignItems: 'stretch',
    justifyContent: 'center',
    shadowColor: Colors.shadow.default,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonPrimary: {
    borderColor: 'transparent',
  },
  buttonSecondary: {
    backgroundColor: Colors.neutral.gray.lightest || '#F5F5F5',
    borderWidth: 0,
    overflow: 'visible',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  buttonSecondarySmall: {
    height: 44,
    width: '48%',
  },
  buttonSecondaryTablet: {
    height: 52,
    width: '48%',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    paddingHorizontal: 16,
    flex: 1,
    width: '100%',
    borderRadius: 12,
  },
  buttonText: {
    color: Colors.neutral.white,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
    textAlign: 'center',
    flexWrap: 'nowrap',
    includeFontPadding: false,
  },
  buttonTextWeb: {
    fontSize: 15,
  },
  buttonSecondaryText: {
    color: Colors.neutral.gray.darkest,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
    textAlign: 'center',
    flexWrap: 'nowrap',
    includeFontPadding: false,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonTextDisabled: {
    opacity: 0.7,
  },
  // Responsive Button Styles
  buttonContainerSmall: {
    gap: 10,
    marginTop: 8,
    marginBottom: 20,
  },
  buttonContainerTablet: {
    gap: 14,
    marginTop: 12,
    marginBottom: 28,
  },
  buttonSmall: {
    borderRadius: 10,
    height: 44,
    width: '48%',
  },
  buttonTablet: {
    borderRadius: 14,
    height: 52,
    width: '48%',
  },
  buttonGradientSmall: {
    height: 44,
    paddingHorizontal: 14,
  },
  buttonGradientTablet: {
    height: 52,
    paddingHorizontal: 18,
  },
  buttonTextSmall: {
    fontSize: 13,
  },
  buttonTextTablet: {
    fontSize: 16,
  },
  resultContainer: {
    marginTop: 24,
  },
  resultCard: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 2,
    marginBottom: 16,
    shadowColor: Colors.shadow.default,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    // backgroundColor ve borderColor dinamik olarak ayarlanıyor
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultHeaderText: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.primary.dark,
    letterSpacing: 0.3,
  },
  resultCardsContainer: {
    width: '100%',
    marginVertical: 16,
    paddingHorizontal: 0,
  },
  resultCardsContainerVerySmall: {
    marginVertical: 8,
    paddingHorizontal: 2,
  },
  resultCardsContainerSmall: {
    marginVertical: 10,
    paddingHorizontal: 4,
  },
  resultCardsContainerTablet: {
    marginVertical: 16,
    paddingHorizontal: 8,
  },
  resultCardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    flexWrap: 'nowrap',
    width: '100%',
  },
  resultCard: {
    flex: 1,
    minWidth: 0,
    padding: 20,
    borderRadius: 12,
    backgroundColor: Colors.neutral.white,
    shadowColor: Colors.shadow.default,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultCardSecond: {
    marginLeft: 16,
  },
  resultCardSecondSmall: {
    marginLeft: 0,
    marginTop: 16,
  },
  resultCardSecondTablet: {
    marginLeft: 24,
  },
  // Responsive Result Card Styles
  resultCardsRowSmall: {
    flexDirection: 'column',
  },
  resultCardsRowTablet: {
    flexDirection: 'row',
  },
  resultCardVerySmall: {
    minWidth: '100%',
    maxWidth: '100%',
    padding: 16,
    marginLeft: 0,
    marginRight: 0,
    marginBottom: 16,
    flex: 0,
  },
  resultCardSmall: {
    minWidth: '100%',
    maxWidth: '100%',
    padding: 20,
    marginLeft: 0,
    marginRight: 0,
    marginBottom: 16,
    flex: 0,
  },
  resultCardTablet: {
    minWidth: 0,
    padding: 32,
    flex: 1,
  },
  resultCardLabelVerySmall: {
    fontSize: 10,
    letterSpacing: 0.5,
    marginBottom: 5,
  },
  resultCardLabelSmall: {
    fontSize: 11,
    marginBottom: 6,
  },
  resultCardLabelTablet: {
    fontSize: 14,
    marginBottom: 8,
  },
  resultCardValueVerySmall: {
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: -0.5,
    marginTop: 0,
    marginBottom: 2,
  },
  resultCardValueSmall: {
    fontSize: 20,
    lineHeight: 24,
    marginTop: 0,
    marginBottom: 3,
  },
  resultCardValueTablet: {
    fontSize: 30,
    lineHeight: 36,
    marginTop: 2,
    marginBottom: 6,
  },
  resultCardStatusVerySmall: {
    fontSize: 12,
    marginTop: 0,
  },
  resultCardStatusSmall: {
    fontSize: 13,
    marginTop: 0,
  },
  resultCardStatusTablet: {
    fontSize: 15,
    marginTop: 2,
  },
  resultCardUnitVerySmall: {
    fontSize: 13,
    marginTop: 2,
  },
  resultCardUnitSmall: {
    fontSize: 14,
    marginTop: 2,
  },
  resultCardUnitTablet: {
    fontSize: 16,
    marginTop: 4,
  },
  resultCardLabel: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    textAlign: 'center',
    width: '100%',
    marginBottom: 6,
  },
  resultCardValue: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 30,
    letterSpacing: -0.3,
    textAlign: 'center',
    width: '100%',
    marginTop: 0,
    marginBottom: 4,
  },
  resultCardStatus: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
    textAlign: 'center',
    width: '100%',
    marginTop: 0,
  },
  resultCardUnit: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.2,
    textAlign: 'center',
    width: '100%',
    marginTop: 2,
    opacity: 0.85,
  },
  resultDetailsContainer: {
    marginTop: 20,
    width: '100%',
  },
  resultDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.gray.light,
  },
  resultDetailRowLast: {
    borderBottomWidth: 0,
  },
  resultDetailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.neutral.gray.darker,
    flex: 1,
  },
  resultDetailValue: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'right',
    flex: 1,
  },
  resultStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 10,
  },
  resultStatCard: {
    flex: 1,
    backgroundColor: Colors.neutral.gray.lightest,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 70,
    borderWidth: 1,
    borderColor: Colors.neutral.gray.medium,
  },
  resultStatLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.neutral.gray.darker,
    marginBottom: 6,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  resultStatValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.neutral.gray.darkest,
    textAlign: 'center',
  },
  resultCardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  resultCardContentSmall: {
    flexDirection: 'column',
    gap: 16,
  },
  resultLeftSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 0,
    minHeight: 100,
  },
  resultLeftSectionSmall: {
    width: '100%',
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  resultRightSection: {
    flex: 1,
    alignItems: 'center',
    paddingLeft: 16,
    justifyContent: 'flex-start',
    paddingTop: 0,
    minHeight: 100,
  },
  resultRightSectionSmall: {
    width: '100%',
    paddingLeft: 0,
    paddingTop: 16,
  },
  resultDivider: {
    width: 1,
    height: '80%',
    backgroundColor: Colors.neutral.gray.medium,
    position: 'absolute',
    left: 0,
  },
  resultLabel: {
    fontSize: 13,
    marginBottom: 6,
    marginTop: 0,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    height: 17,
    lineHeight: 17,
    // color dinamik olarak ayarlanıyor
  },
  resultValueContainer: {
    marginVertical: 8,
    minHeight: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultValue: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 28,
  },
  resultStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    minHeight: 22,
  },
  resultStatus: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 17,
  },
  yeniFiyatLabel: {
    fontSize: 13,
    marginBottom: 6,
    marginTop: 0,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    height: 17,
    lineHeight: 17,
    // color dinamik olarak ayarlanıyor
  },
  yeniFiyatValue: {
    fontSize: 22,
    fontWeight: '700',
    marginVertical: 6,
    textAlign: 'center',
    lineHeight: 28,
    minHeight: 32,
    // color dinamik olarak ayarlanıyor
  },
  yeniFiyatUnit: {
    fontSize: 12,
    color: Colors.neutral.gray.darker,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 17,
    minHeight: 20,
  },
  netFiyatDivider: {
    height: 1,
    backgroundColor: Colors.neutral.gray.medium,
    marginVertical: 20,
    marginHorizontal: 0,
    width: '100%',
  },
  netFiyatContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
  },
  netFiyatLabel: {
    fontSize: 12,
    color: Colors.status.error,
    marginBottom: 8,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  netFiyatValue: {
    fontSize: 25,
    fontWeight: 'bold',
    color: Colors.status.error,
    marginVertical: 5,
    textAlign: 'center',
    lineHeight: 32,
  },
  infoContainer: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 0,
    overflow: 'hidden',
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: 'transparent',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    width: '100%',
    marginTop: 16,
  },
  tableHeader: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    shadowColor: 'transparent',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    borderRadius: 12,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    // backgroundColor dinamik olarak ayarlanıyor
  },
  tableHeaderText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.neutral.white,
    letterSpacing: 0.3,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: Colors.neutral.white,
    minHeight: 56,
  },
  tableRowLast: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  tableLabel: {
    fontSize: 15,
    color: Colors.neutral.gray.darker,
    fontWeight: '500',
    flex: 1,
    flexShrink: 1,
  },
  tableValue: {
    fontSize: 15,
    color: Colors.primary.dark,
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    flexShrink: 0,
    marginLeft: 16,
  },
  tableDivider: {
    height: 1,
    backgroundColor: Colors.neutral.gray.light,
    marginHorizontal: 20,
  },
  // Responsive Table Styles
  tableHeaderSmall: {
    padding: 14,
  },
  tableHeaderTablet: {
    padding: 24,
  },
  tableHeaderTextSmall: {
    fontSize: 14,
  },
  tableHeaderTextTablet: {
    fontSize: 18,
  },
  tableRowSmall: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    minHeight: 48,
  },
  tableRowTablet: {
    paddingVertical: 20,
    paddingHorizontal: 24,
    minHeight: 64,
  },
  tableLabelSmall: {
    fontSize: 13,
  },
  tableLabelTablet: {
    fontSize: 16,
  },
  tableValueSmall: {
    fontSize: 13,
    marginLeft: 8,
  },
  tableValueTablet: {
    fontSize: 16,
    marginLeft: 20,
  },
  tableDividerSmall: {
    marginHorizontal: 16,
  },
  tableDividerTablet: {
    marginHorizontal: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: Colors.neutral.gray.darker,
  },
  footer: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerText: {
    color: Colors.primary.lightest,
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  menuCardWrapper: {
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  menuTabSimple: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 28,
    minHeight: 46,
    minWidth: 180,
    width: '100%',
    maxWidth: '100%',
    borderRadius: 14,
    backgroundColor: Colors.neutral.white,
    shadowColor: Colors.shadow.default,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(46, 125, 50, 0.12)',
  },
  menuTabIcon: {
    marginRight: 7,
  },
  menuTabTextSimple: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primary.dark,
    letterSpacing: 0.3,
  },
  appPurposeCard: {
    marginTop: 16,
    marginBottom: 0,
    width: '100%',
    maxWidth: '100%',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    shadowColor: Colors.shadow.default,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  appPurposeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  appPurposeTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  appPurposeDesc: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'left',
  },
  tabContent: {
    minHeight: 200,
  },
  infoSection: {
    width: '100%',
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary.dark,
    marginLeft: 8,
  },
  infoDescription: {
    fontSize: 14,
    color: Colors.neutral.gray.darkest,
    lineHeight: 20,
    marginBottom: 16,
  },
  formulaBox: {
    backgroundColor: Colors.primary.lightest,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  formulaTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary.dark,
    marginBottom: 6,
  },
  formula: {
    fontSize: 12,
    color: Colors.neutral.gray.darkest,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    lineHeight: 18,
  },
  criteriaBox: {
    marginTop: 8,
  },
  criteriaTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary.dark,
    marginBottom: 10,
  },
  criteriaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  criteriaDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  criteriaText: {
    fontSize: 13,
    color: Colors.neutral.gray.darkest,
    lineHeight: 18,
  },
  settingsSection: {
    width: '100%',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.gray.medium,
  },
  settingContent: {
    flex: 1,
    marginLeft: 12,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primary.dark,
    marginBottom: 6,
  },
  settingDescription: {
    fontSize: 13,
    color: Colors.neutral.gray.darker,
    lineHeight: 18,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 14,
    color: Colors.neutral.gray.darker,
    marginTop: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.neutral.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
    paddingBottom: 0,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 800 : '100%',
    alignSelf: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    paddingBottom: 16,
    borderBottomWidth: 0,
    backgroundColor: Colors.neutral.white,
    position: 'relative',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary.dark,
    textAlign: 'center',
    flex: 1,
  },
  modalCloseButton: {
    padding: 4,
    position: 'absolute',
    right: 20,
    top: 20,
    width: 32,
    height: 32,
  },
  modalHeaderDivider: {
    height: 1,
    width: '100%',
    backgroundColor: Colors.neutral.gray.medium,
  },
  modalBody: {
    padding: 24,
    paddingTop: 16,
    paddingBottom: 16,
  },
  settingsGroup: {
    marginBottom: 24,
  },
  settingsGroupTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  settingRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 16,
  },
  settingRowText: {
    flex: 1,
    marginLeft: 16,
  },
  settingRowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.neutral.gray.darkest,
    marginBottom: 4,
  },
  settingRowDescription: {
    fontSize: 12,
    color: Colors.neutral.gray.darker,
    lineHeight: 16,
  },
  decimalSelector: {
    flexDirection: 'row',
    backgroundColor: Colors.neutral.gray.light,
    borderRadius: 8,
    padding: 2,
  },
  decimalButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginHorizontal: 2,
  },
  decimalButtonActive: {
    backgroundColor: Colors.primary.dark,
  },
  decimalButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.neutral.gray.darkest,
  },
  decimalButtonTextActive: {
    color: Colors.neutral.white,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  infoRowText: {
    flex: 1,
    marginLeft: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoRowTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.neutral.gray.darkest,
  },
  infoRowValue: {
    fontSize: 14,
    color: Colors.neutral.gray.darker,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    marginBottom: 16,
    justifyContent: 'space-between',
  },
  linkRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  linkIcon: {
    marginRight: 16,
  },
  linkArrow: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
    color: Colors.primary.main,
  },
  modalFooter: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral.gray.medium,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    width: 'auto',
    maxWidth: 600,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 0,
    marginBottom: 0,
  },
  modalButton: {
    flex: 0,
    minWidth: 180,
    maxWidth: 220,
    width: '45%',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    shadowColor: Colors.shadow.default,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.22,
    shadowRadius: 5,
    elevation: 4,
  },
  modalSaveButton: {
    backgroundColor: Colors.primary.main,
  },
  modalSaveButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.neutral.white,
  },
  modalCloseButton: {
    backgroundColor: Colors.neutral.gray.light,
    borderWidth: 1,
    borderColor: Colors.neutral.gray.medium,
  },
  modalCloseButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.neutral.gray.darkest,
  },
  languageSelector: {
    flexDirection: 'row',
    backgroundColor: Colors.neutral.gray.light,
    borderRadius: 8,
    padding: 2,
  },
  languageButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginHorizontal: 2,
  },
  languageButtonActive: {
    backgroundColor: Colors.primary.dark,
  },
  languageButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.neutral.gray.darkest,
  },
  languageButtonTextActive: {
    color: Colors.neutral.white,
  },
  // Responsive Modal Styles
  modalHeaderSmall: {
    padding: 20,
    paddingBottom: 16,
  },
  modalHeaderTablet: {
    padding: 32,
    paddingBottom: 24,
  },
  modalTitleSmall: {
    fontSize: 18,
  },
  modalTitleTablet: {
    fontSize: 22,
  },
  modalBodySmall: {
    padding: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  modalBodyTablet: {
    padding: 32,
    paddingTop: 24,
    paddingBottom: 24,
  },
  settingsGroupSmall: {
    marginBottom: 16,
  },
  settingsGroupTitleSmall: {
    fontSize: 14,
    marginBottom: 10,
  },
  settingsGroupTitleTablet: {
    fontSize: 18,
    marginBottom: 14,
  },
  settingRowSmall: {
    paddingVertical: 10,
    paddingHorizontal: 2,
    marginBottom: 10,
  },
  settingRowTitleSmall: {
    fontSize: 13,
    marginBottom: 3,
  },
  settingRowDescriptionSmall: {
    fontSize: 11,
    lineHeight: 14,
  },
  languageSelectorSmall: {
    padding: 1.5,
  },
  languageButtonSmall: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    marginHorizontal: 1.5,
  },
  languageButtonTextSmall: {
    fontSize: 12,
  },
  infoRowSmall: {
    marginBottom: 8,
  },
  infoRowTitleSmall: {
    fontSize: 13,
  },
  infoRowValueSmall: {
    fontSize: 13,
  },
  linkRowSmall: {
    paddingVertical: 10,
    paddingHorizontal: 2,
    marginBottom: 8,
  },
  modalFooterSmall: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  modalButtonContainerSmall: {
    flexDirection: 'column',
    width: '100%',
    maxWidth: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalButtonSmall: {
    minWidth: 0,
    maxWidth: '90%',
    width: 'auto',
    paddingVertical: 12,
    paddingHorizontal: 24,
    minHeight: 44,
    alignSelf: 'center',
  },
  modalSaveButtonTextSmall: {
    fontSize: 14,
  },
  modalCloseButtonTextSmall: {
    fontSize: 14,
  },
  contactModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  contactModalContent: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 16,
    width: '100%',
    maxWidth: 450,
    shadowColor: Colors.shadow.default,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  contactModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral.gray.medium,
  },
  contactModalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  contactModalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.primary.dark,
  },
  contactModalCloseButton: {
    padding: 4,
  },
  contactModalBody: {
    padding: 20,
  },
  contactModalLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.neutral.gray.darkest,
    marginBottom: 8,
  },
  contactModalInput: {
    backgroundColor: Colors.neutral.gray.light,
    borderWidth: 1,
    borderColor: Colors.neutral.gray.medium,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.neutral.gray.darkest,
    minHeight: 48,
  },
  contactModalButtons: {
    flexDirection: 'row',
    marginTop: 20,
  },
  contactModalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    minHeight: 48,
  },
  contactModalCopyButton: {
    backgroundColor: Colors.neutral.gray.light,
    borderWidth: 1,
    borderColor: Colors.neutral.gray.medium,
  },
  contactModalOpenButton: {
    backgroundColor: Colors.primary.main,
  },
  contactModalButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  socialIconsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 12,
  },
  socialIconButton: {
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  splashGradient: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashContent: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  splashLogo: {
    width: 200,
    height: 200,
    maxWidth: '60%',
    maxHeight: '60%',
  },
});

