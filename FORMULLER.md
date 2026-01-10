# Fındık Randıman Hesaplayıcı - Formüller

Bu dokümanda projede kullanılan tüm hesaplama formülleri açıklanmaktadır.

## 📊 Kullanılan Değişkenler

| Değişken | Açıklama | Birim |
|----------|----------|-------|
| **Kabuklu Fındık Miktarı** | Toplam kabuklu fındık ağırlığı | Gr |
| **Sağlam İç Fındık Miktarı** | Elek üstü sağlam iç fındık ağırlığı | Gr |
| **Buruşuk Fındık Miktarı** | Buruşuk, çürük, ezik fındık ağırlığı | Gr |
| **Çürük Fındık Miktarı** | Çürük fındık ağırlığı (opsiyonel) | Gr |
| **Güncel Referans Fiyat** | 50 randıman için referans fiyat | TL / Kg |
| **Randıman** | Hesaplanan randıman oranı | % |
| **Yeni Fiyat** | Hesaplanan randımana göre yeni fiyat | TL / Kg |
| **Çürükten Kaynaklı Randıman Kaybı** | Çürük fındıktan kaynaklanan randıman kaybı | % |
| **Çürükten Kaynaklı Fiyat Kaybı** | Çürük fındıktan kaynaklanan fiyat kaybı | TL / Kg |
| **Net Fiyat** | Çürük etkisi düşülmüş net fiyat | TL / Kg |

---

## 🧮 Hesaplama Formülleri

### 1. Randıman Hesaplama Formülü

Randıman, sağlam iç fındık ve buruşuk fındığın (yüzde 50 değerinde) toplamından çürük fındık miktarının çıkarılması ile hesaplanır. Çürük fındık, randımanı düşürür.

```
Randıman (%) = [[(Sağlam İç Fındık Miktarı) + [(Buruşuk Fındık Miktarı) × %50] - Çürük Fındık Miktarı] / (Kabuklu Fındık Miktarı)] × 100
```

#### Matematiksel Gösterim:

```
R = [(S + (B × 0.5) - Ç) / K] × 100
```

**Açıklama:**
- **R** = Randıman (%)
- **S** = Sağlam İç Fındık Miktarı (Gr)
- **B** = Buruşuk Fındık Miktarı (Gr)
- **Ç** = Çürük Fındık Miktarı (Gr) - Opsiyonel, girilmediğinde 0 olarak alınır
- **K** = Kabuklu Fındık Miktarı (Gr)

#### Örnek Hesaplama:

```
Kabuklu Fındık Miktarı = 250 Gr
Sağlam İç Fındık Miktarı = 125 Gr
Buruşuk Fındık Miktarı = 5 Gr
Çürük Fındık Miktarı = 3 Gr

Randıman = [(125 + (5 × 0.5) - 3) / 250] × 100
Randıman = [(125 + 2.5 - 3) / 250] × 100
Randıman = [124.5 / 250] × 100
Randıman = 0.498 × 100
Randıman = 49.8%
```

**Not:** Çürük fındık girilmediğinde, formül çürük fındık olmadan hesaplanır.

---

### 2. Yeni Fiyat Hesaplama Formülü

Yeni fiyat, hesaplanan randımanın referans randımana (50) oranı ile referans fiyatın çarpımı ile hesaplanır.

```
Yeni Fiyat (TL/Kg) = (Hesaplanan Randıman × Referans Fiyat) / Referans Randıman (50)
```

#### Matematiksel Gösterim:

```
F = (R × F₀) / R₀
```

**Açıklama:**
- **F** = Yeni Fiyat (TL/Kg)
- **R** = Hesaplanan Randıman (%)
- **F₀** = Referans Fiyat (50 randıman için TL/Kg)
- **R₀** = Referans Randıman (50)

#### Örnek Hesaplama:

```
Hesaplanan Randıman = 51%
Referans Fiyat = 300 TL/Kg
Referans Randıman = 50

Yeni Fiyat = (51 × 300) / 50
Yeni Fiyat = 15300 / 50
Yeni Fiyat = 306 TL/Kg
```

---

### 3. Çürük Fındık Hesaplamaları

Çürük fındık miktarı, randıman ve fiyat hesaplamalarında dikkate alınarak net fiyat hesaplanır.

#### 3.1. Çürükten Kaynaklı Randıman Kaybı

Çürük fındığın kabuklu fındığa oranı ile randıman kaybı hesaplanır.

```
Çürükten Kaynaklı Randıman Kaybı (%) = (Çürük Fındık Miktarı / Kabuklu Fındık Miktarı) × 100
```

#### Matematiksel Gösterim:

```
Rç = (Ç / K) × 100
```

**Açıklama:**
- **Rç** = Çürükten Kaynaklı Randıman Kaybı (%)
- **Ç** = Çürük Fındık Miktarı (Gr)
- **K** = Kabuklu Fındık Miktarı (Gr)

#### Örnek Hesaplama:

```
Kabuklu Fındık Miktarı = 250 Gr
Çürük Fındık Miktarı = 3 Gr

Çürükten Kaynaklı Randıman Kaybı = (3 / 250) × 100
Çürükten Kaynaklı Randıman Kaybı = 0.012 × 100
Çürükten Kaynaklı Randıman Kaybı = 1.2%
```

---

#### 3.2. Çürükten Kaynaklı Fiyat Kaybı

Çürükten kaynaklı randıman kaybının fiyata etkisi hesaplanır.

```
Çürükten Kaynaklı Fiyat Kaybı (TL/Kg) = (Çürükten Kaynaklı Randıman Kaybı × Referans Fiyat) / 50
```

#### Matematiksel Gösterim:

```
Fç = (Rç × F₀) / 50
```

**Açıklama:**
- **Fç** = Çürükten Kaynaklı Fiyat Kaybı (TL/Kg)
- **Rç** = Çürükten Kaynaklı Randıman Kaybı (%)
- **F₀** = Referans Fiyat (50 randıman için TL/Kg)

#### Örnek Hesaplama:

```
Çürükten Kaynaklı Randıman Kaybı = 1.2%
Referans Fiyat = 300 TL/Kg

Çürükten Kaynaklı Fiyat Kaybı = (1.2 × 300) / 50
Çürükten Kaynaklı Fiyat Kaybı = 360 / 50
Çürükten Kaynaklı Fiyat Kaybı = 7.2 TL/Kg
```

---

#### 3.3. Net Yeni Fiyat (Çürük Etkisi Düşülmüş)

Yeni fiyattan çürükten kaynaklı fiyat kaybı çıkarılarak net fiyat hesaplanır.

```
Net Fiyat (TL/Kg) = Yeni Fiyat - Çürükten Kaynaklı Fiyat Kaybı
```

#### Matematiksel Gösterim:

```
Net_Fiyat = Yeni_Fiyat − Fç
```

**Açıklama:**
- **Net_Fiyat** = Net Yeni Fiyat (TL/Kg)
- **Yeni_Fiyat** = Hesaplanan Yeni Fiyat (TL/Kg)
- **Fç** = Çürükten Kaynaklı Fiyat Kaybı (TL/Kg)

#### Örnek Hesaplama:

```
Yeni Fiyat = 306 TL/Kg
Çürükten Kaynaklı Fiyat Kaybı = 7.2 TL/Kg

Net Fiyat = 306 - 7.2
Net Fiyat = 298.8 TL/Kg
```

---

#### 3.4. Tek Satır Özet Formül

Net fiyat, tüm hesaplamaları tek satırda birleştirerek hesaplanabilir.

```
Net Fiyat (TL/Kg) = [(Randıman × Referans Fiyat) / 50] − [((Çürük Fındık / Kabuklu Fındık) × 100 × Referans Fiyat) / 50]
```

#### Matematiksel Gösterim:

```
Net_Fiyat = [(R × F₀) / 50] − [((Ç / K) × 100 × F₀) / 50]
```

**Açıklama:**
- **Net_Fiyat** = Net Yeni Fiyat (TL/Kg)
- **R** = Hesaplanan Randıman (%)
- **F₀** = Referans Fiyat (50 randıman için TL/Kg)
- **Ç** = Çürük Fındık Miktarı (Gr)
- **K** = Kabuklu Fındık Miktarı (Gr)

#### Örnek Hesaplama:

```
Randıman = 51%
Referans Fiyat = 300 TL/Kg
Çürük Fındık = 3 Gr
Kabuklu Fındık = 250 Gr

Net Fiyat = [(51 × 300) / 50] − [((3 / 250) × 100 × 300) / 50]
Net Fiyat = [15300 / 50] − [(1.2 × 300) / 50]
Net Fiyat = 306 − [360 / 50]
Net Fiyat = 306 − 7.2
Net Fiyat = 298.8 TL/Kg
```

---

### 4. Kabuk Hesaplama (Bilgi Amaçlı)

Kabuk miktarı, kabuklu fındıktan iç fındık, buruşuk ve çürük fındık miktarlarının çıkarılması ile hesaplanır.

```
Kabuk (Gr) = Kabuklu Fındık - Sağlam İç Fındık - Buruşuk Fındık - Çürük Fındık
```

#### Matematiksel Gösterim:

```
Kb = K - S - B - Ç
```

**Açıklama:**
- **Kb** = Kabuk Miktarı (Gr)
- **K** = Kabuklu Fındık Miktarı (Gr)
- **S** = Sağlam İç Fındık Miktarı (Gr)
- **B** = Buruşuk Fındık Miktarı (Gr)
- **Ç** = Çürük Fındık Miktarı (Gr) - Opsiyonel

#### Örnek Hesaplama:

```
Kabuklu Fındık = 250 Gr
Sağlam İç Fındık = 125 Gr
Buruşuk Fındık = 5 Gr
Çürük Fındık = 3 Gr

Kabuk = 250 - 125 - 5 - 3
Kabuk = 117 Gr
```

---

## ✅ Randıman Değerlendirme Kriterleri

Randıman değeri, aşağıdaki kriterlere göre değerlendirilir:

| Randıman Değeri | Durum | Renk |
|----------------|-------|------|
| **≥ 50%** | Normal | 🟢 Yeşil |
| **< 50%** | Normal Değerin Altında | 🔴 Kırmızı |

---

## 📝 Notlar

1. **Buruşuk Fındık Değeri**: Buruşuk fındık miktarı, randıman hesaplamasında %50 değerinde dikkate alınır.

2. **Çürük Fındık**: Çürük fındık miktarı, randıman hesaplamasında tam olarak çıkarılır (negatif etki). Çürük fındık, hem randımanı hem de fiyatı düşürür. Randıman hesaplamasında çürük fındık miktarı doğrudan çıkarıldığı için, net fiyat hesaplaması artık daha az kritiktir ancak bilgi amaçlı gösterilebilir.

3. **Referans Randıman**: Yeni fiyat hesaplamasında sabit olarak 50 değeri kullanılır.

4. **Birimler**: 
   - Tüm ağırlık değerleri **Gram (Gr)** cinsinden girilir.
   - Fiyat değerleri **TL / Kg** cinsinden gösterilir.

5. **Yuvarlama**: 
   - Randıman değeri 2 ondalık basamakla gösterilir.
   - Yeni fiyat değeri 2 ondalık basamakla gösterilir.
   - Net fiyat değeri 2 ondalık basamakla gösterilir.

6. **Çürük Fındık Etkisi**: 
   - Çürük fındık miktarı girildiğinde, net fiyat otomatik olarak hesaplanır.
   - Net fiyat, çürükten kaynaklı fiyat kaybı düşülmüş halidir.
   - Çürük fındık miktarı girilmediğinde, net fiyat yeni fiyat ile aynı olur.

---

## 🔄 Hesaplama Akışı

```
1. Kullanıcı girişleri alınır:
   - Kabuklu Fındık Miktarı
   - Sağlam İç Fındık Miktarı
   - Buruşuk Fındık Miktarı (opsiyonel)
   - Çürük Fındık Miktarı (opsiyonel)
   - Güncel Referans Fiyat (opsiyonel)

2. Randıman hesaplanır:
   Randıman = [(Sağlam İç + (Buruşuk × 0.5) - Çürük) / Kabuklu] × 100

3. Yeni Fiyat hesaplanır (Referans Fiyat girildiyse):
   Yeni Fiyat = (Randıman × Referans Fiyat) / 50

4. Çürük Fındık Hesaplamaları (Çürük Fındık girildiyse):
   a. Çürükten Kaynaklı Randıman Kaybı = (Çürük / Kabuklu) × 100
   b. Çürükten Kaynaklı Fiyat Kaybı = (Randıman Kaybı × Referans Fiyat) / 50
   c. Net Fiyat = Yeni Fiyat - Çürükten Kaynaklı Fiyat Kaybı

5. Kabuk hesaplanır (bilgi amaçlı):
   Kabuk = Kabuklu - Sağlam İç - Buruşuk - Çürük

6. Sonuçlar gösterilir:
   - Randıman Oranı (%)
   - Randıman Durumu (Normal / Normal Değerin Altında)
   - Yeni Fiyat (TL/Kg) - Eğer referans fiyat girildiyse
   - Net Fiyat (TL/Kg) - Eğer çürük fındık girildiyse
   - Hesaplama Detayları Tablosu
```

---

## 📅 Güncelleme Tarihi

Bu dokümantasyon son olarak **2024** yılında güncellenmiştir.

---

## 💡 İletişim

Formüllerle ilgili sorularınız veya önerileriniz için lütfen proje yöneticisi ile iletişime geçin.

