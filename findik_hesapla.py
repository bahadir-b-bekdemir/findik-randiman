"""
Fındık Alım-Satım ve Kalite Kontrol Hesaplama Modülü
=====================================================

Bu modül, Türkiye'deki fındık ticaretinde kullanılan standart randıman ve fiyat 
hesaplama sistemini uygular. Tüm hesaplamalar sektör standartlarına uygundur.

Kullanım:
    result = findik_hesapla(
        k=1000,  # Kabuklu fındık numune ağırlığı (gram)
        s=420,   # Sağlam iç fındık ağırlığı (gram)
        m=530,   # Sağlam + buruşuk iç fındık ağırlığı (gram)
        c=40,    # Çürük iç fındık ağırlığı (gram)
        p=210    # 50 randıman baz fiyat (TL/kg)
    )
    print(result)
"""


def findik_hesapla(k, s, m=None, b=None, c=0, p=0):
    """
    Fındık randıman ve fiyat hesaplama fonksiyonu.
    
    Parametreler:
    ------------
    k : float
        Kabuklu fındık numune ağırlığı (gram)
    s : float
        Sağlam iç fındık ağırlığı (gram)
    m : float, optional
        Sağlam + buruşuk iç fındık ağırlığı (gram). 
        Eğer verilmezse m = s + b formülünden hesaplanır.
    b : float, optional
        Buruşuk iç fındık ağırlığı (gram).
        Eğer verilmezse b = m - s formülünden hesaplanır.
    c : float, default=0
        Çürük iç fındık ağırlığı (gram)
    p : float, default=0
        50 randıman baz fiyat (TL/kg)
    
    Döndürür:
    --------
    dict : Tüm hesaplama sonuçlarını içeren sözlük
    
    Hesaplanan Değerler:
    -------------------
    - toplam_ic: Toplam iç fındık ağırlığı (m + c)
    - kabuk_atik: Kabuk + atık ağırlığı
    - toplam_ic_orani: Toplam iç fındık oranı (%)
    - kullanilabilir_ic_orani: Kullanılabilir iç oranı (%)
    - saglam_ic_orani: Sağlam iç oranı (%)
    - burusuk_ic_orani: Buruşuk iç oranı (%)
    - curuk_ic_orani: Çürük iç oranı (numuneye göre) (%)
    - curuk_kusur_orani: Çürük kusur oranı (içler içindeki) (%)
    - kabuk_orani: Kabuk oranı (%)
    - randiman: Randıman (en önemli değer)
    - ayarlanmis_fiyat: Randımana göre ayarlanmış kg fiyat
    - ceza_orani: Çürük kusur oranı > %5 ise ceza oranı
    - cezali_fiyat: Ceza uygulanmış fiyat
    """
    
    # ========== HATA KONTROLLERİ ==========
    if k <= 0:
        raise ValueError("Kabuklu fındık ağırlığı (k) sıfırdan büyük olmalıdır.")
    if s < 0:
        raise ValueError("Sağlam iç fındık ağırlığı (s) negatif olamaz.")
    if c < 0:
        raise ValueError("Çürük iç fındık ağırlığı (c) negatif olamaz.")
    
    # m ve b değerlerini hesapla veya doğrula
    if m is None and b is None:
        raise ValueError("m (sağlam + buruşuk) veya b (buruşuk) değerlerinden biri verilmelidir.")
    
    if m is None:
        # m verilmemişse, b'den hesapla
        if b is None or b < 0:
            raise ValueError("Buruşuk iç fındık ağırlığı (b) geçerli bir değer olmalıdır.")
        m = s + b
    else:
        if m < 0:
            raise ValueError("Sağlam + buruşuk iç fındık ağırlığı (m) negatif olamaz.")
        if b is None:
            # b verilmemişse, m'den hesapla
            b = m - s
        else:
            if b < 0:
                raise ValueError("Buruşuk iç fındık ağırlığı (b) negatif olamaz.")
            # m ve b ikisi de verilmişse, tutarlılık kontrolü yap
            if abs(m - (s + b)) > 0.01:  # Küçük yuvarlama hatalarına tolerans
                raise ValueError(f"m ({m}) değeri s + b ({s + b}) ile uyumlu değil.")
    
    # Mantıksal kontroller
    if s > m:
        raise ValueError(f"Sağlam iç fındık ({s}g) sağlam + buruşuk ({m}g) değerinden büyük olamaz.")
    
    if m + c > k:
        raise ValueError(f"Toplam iç fındık ({m + c}g) kabuklu fındık ({k}g) değerinden büyük olamaz.")
    
    # ========== HESAPLAMALAR ==========
    
    # 1. Toplam iç fındık ağırlığı
    toplam_ic = round(m + c, 2)
    
    # 2. Kabuk + atık ağırlığı
    kabuk_atik = round(k - toplam_ic, 2)
    
    # 3. Toplam iç fındık oranı (%)
    toplam_ic_orani = round((toplam_ic / k) * 100, 2)
    
    # 4. Kullanılabilir iç oranı (%)
    # (Sağlam + buruşuk) / kabuklu * 100
    kullanilabilir_ic_orani = round((m / k) * 100, 2)
    
    # 5. Sağlam iç oranı (%)
    saglam_ic_orani = round((s / k) * 100, 2)
    
    # 6. Buruşuk iç oranı (%)
    burusuk_ic_orani = round((b / k) * 100, 2)
    
    # 7. Çürük iç oranı (numuneye göre) (%)
    curuk_ic_orani = round((c / k) * 100, 2)
    
    # 8. Çürük kusur oranı (içler içindeki) (%)
    # Genelde %5 üzeri ceza sebebi
    if toplam_ic > 0:
        curuk_kusur_orani = round((c / toplam_ic) * 100, 2)
    else:
        curuk_kusur_orani = 0.0
    
    # 9. Kabuk oranı (%)
    kabuk_orani = round((kabuk_atik / k) * 100, 2)
    
    # 10. RANDIMAN (en önemli değer)
    # Buruşuk iç %50 katkı sağlar, çürük sağlam iç fındıktan düşülür
    # Eğer çürük varsa, sağlam iç fındıktan çürük miktarını çıkarıp hesapla
    # Formül: (max(0, s - c) + 0.5 * b) / k * 100
    saglam_ic_eksik_curuk = max(0, s - c)  # Çürük varsa sağlam iç fındıktan düş
    randiman = round(((saglam_ic_eksik_curuk + 0.5 * b) / k) * 100, 2)
    
    # 11. Randımana göre ayarlanmış kg fiyat
    # Formül: p * (randıman / 50)
    if p > 0:
        ayarlanmis_fiyat = round(p * (randiman / 50), 2)
    else:
        ayarlanmis_fiyat = 0.0
    
    # 12. Çürük kusur oranı > %5 ise ceza hesaplama
    ceza_orani = 0.0
    cezali_fiyat = ayarlanmis_fiyat
    
    if curuk_kusur_orani > 5.0:
        # %2 katsayılı basit ceza örneği
        # Ceza oranı = (çürük kusur oranı - %5) * 2
        ceza_orani = round(max(0, (curuk_kusur_orani - 5.0) * 2), 2)
        cezali_fiyat = round(ayarlanmis_fiyat * (1 - ceza_orani / 100), 2)
    
    # ========== SONUÇ DİCT ==========
    result = {
        # Girdi değerleri
        'k': k,
        's': s,
        'm': m,
        'b': b,
        'c': c,
        'p': p,
        
        # Hesaplanan ağırlıklar
        'toplam_ic': toplam_ic,
        'kabuk_atik': kabuk_atik,
        
        # Hesaplanan oranlar (%)
        'toplam_ic_orani': toplam_ic_orani,
        'kullanilabilir_ic_orani': kullanilabilir_ic_orani,
        'saglam_ic_orani': saglam_ic_orani,
        'burusuk_ic_orani': burusuk_ic_orani,
        'curuk_ic_orani': curuk_ic_orani,
        'curuk_kusur_orani': curuk_kusur_orani,
        'kabuk_orani': kabuk_orani,
        
        # Randıman ve fiyat
        'randiman': randiman,
        'ayarlanmis_fiyat': ayarlanmis_fiyat,
        'ceza_orani': ceza_orani,
        'cezali_fiyat': cezali_fiyat,
    }
    
    return result


def formatli_sonuc(result):
    """
    Hesaplama sonuçlarını güzel formatlı string olarak döndürür.
    
    Parametreler:
    ------------
    result : dict
        findik_hesapla() fonksiyonundan dönen sonuç sözlüğü
    
    Döndürür:
    --------
    str : Formatlı sonuç metni
    """
    output = []
    output.append("=" * 50)
    output.append("FINDIK RANDIMAN VE FİYAT HESAPLAMA SONUÇLARI")
    output.append("=" * 50)
    output.append("")
    
    # Girdi bilgileri
    output.append("GİRDİ BİLGİLERİ:")
    output.append(f"  Numune Ağırlığı (Kabuklu): {result['k']:.2f} g")
    output.append(f"  Sağlam İç:                {result['s']:.2f} g")
    output.append(f"  Buruşuk İç:               {result['b']:.2f} g")
    output.append(f"  Çürük İç:                 {result['c']:.2f} g")
    if result['p'] > 0:
        output.append(f"  50 Randıman Baz Fiyat:    {result['p']:.2f} TL/kg")
    output.append("")
    
    # Ağırlık özeti
    output.append("AĞIRLIK ÖZETİ:")
    output.append(f"  Toplam İç:                 {result['toplam_ic']:.2f} g")
    output.append(f"  Kabuk + Atık:             {result['kabuk_atik']:.2f} g")
    output.append("")
    
    # Oranlar
    output.append("ORANLAR (%):")
    output.append(f"  Toplam İç Oranı:          {result['toplam_ic_orani']:.2f}%")
    output.append(f"  Kullanılabilir İç Oranı:  {result['kullanilabilir_ic_orani']:.2f}%")
    output.append(f"  Sağlam İç Oranı:         {result['saglam_ic_orani']:.2f}%")
    output.append(f"  Buruşuk İç Oranı:        {result['burusuk_ic_orani']:.2f}%")
    output.append(f"  Çürük İç Oranı:          {result['curuk_ic_orani']:.2f}%")
    output.append(f"  Çürük Kusur Oranı:       {result['curuk_kusur_orani']:.2f}%")
    output.append(f"  Kabuk Oranı:             {result['kabuk_orani']:.2f}%")
    output.append("")
    
    # Randıman ve fiyat
    output.append("RANDIMAN VE FİYAT:")
    output.append(f"  RANDIMAN:                 {result['randiman']:.2f}%")
    if result['p'] > 0:
        output.append(f"  50 Randıman Fiyat:        {result['p']:.2f} TL/kg")
        output.append(f"  Ayarlanmış Fiyat:        {result['ayarlanmis_fiyat']:.2f} TL/kg")
        if result['ceza_orani'] > 0:
            output.append(f"  Çürük Kusur Ceza Oranı:  {result['ceza_orani']:.2f}%")
            output.append(f"  Ceza Uygulanmış Fiyat:  {result['cezali_fiyat']:.2f} TL/kg")
            output.append(f"  ⚠️  Çürük kusur oranı %5'i aştığı için ceza uygulanmıştır!")
        elif result['curuk_kusur_orani'] > 0:
            output.append(f"  ✓ Çürük kusur oranı normal seviyede (%5 altı)")
    output.append("")
    output.append("=" * 50)
    
    return "\n".join(output)


# ========== TEST ÖRNEKLERİ ==========
if __name__ == "__main__":
    import sys
    import io
    # UTF-8 encoding için stdout'u ayarla
    if sys.platform == 'win32':
        sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    print("\n" + "=" * 50)
    print("TEST 1: Örnek Hesaplama")
    print("=" * 50 + "\n")
    
    # Örnek 1: Normal durum
    result1 = findik_hesapla(
        k=1000,  # 1000 gram kabuklu
        s=420,   # 420 gram sağlam iç
        m=530,   # 530 gram sağlam + buruşuk
        c=40,    # 40 gram çürük
        p=210    # 210 TL/kg (50 randıman baz fiyat)
    )
    print(formatli_sonuc(result1))
    
    print("\n" + "=" * 50)
    print("TEST 2: Sadece b (buruşuk) verilmiş")
    print("=" * 50 + "\n")
    
    # Örnek 2: Sadece b verilmiş
    result2 = findik_hesapla(
        k=1000,
        s=420,
        b=110,   # Buruşuk verilmiş, m otomatik hesaplanacak
        c=40,
        p=210
    )
    print(formatli_sonuc(result2))
    
    print("\n" + "=" * 50)
    print("TEST 3: Çürük kusur oranı yüksek (ceza uygulanacak)")
    print("=" * 50 + "\n")
    
    # Örnek 3: Yüksek çürük oranı
    result3 = findik_hesapla(
        k=1000,
        s=400,
        m=500,
        c=80,    # Yüksek çürük oranı
        p=210
    )
    print(formatli_sonuc(result3))
    
    print("\n" + "=" * 50)
    print("TEST 4: Fiyat olmadan sadece randıman hesaplama")
    print("=" * 50 + "\n")
    
    # Örnek 4: Fiyat olmadan
    result4 = findik_hesapla(
        k=500,
        s=225,
        m=250,
        c=10
    )
    print(formatli_sonuc(result4))

