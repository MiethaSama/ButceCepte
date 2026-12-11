# 💰 BütçeCepte

**Gelir ve giderlerini tek bakışta gör.**

![Sürüm](https://img.shields.io/badge/sürüm-1.0.0-4f46e5)
![Vue](https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Android](https://img.shields.io/badge/Android-Capacitor-3ddc84?logo=android&logoColor=white)
[![Lisans: MIT](https://img.shields.io/badge/lisans-MIT-yellow)](LICENSE)

BütçeCepte; gelirlerini ve harcamalarını hızlıca kaydedip bakiyeni, harcama dağılımını ve işlem geçmişini anlık olarak takip edebileceğin sade bir kişisel bütçe uygulamasıdır. Web'de çalışır ve **Capacitor** sayesinde Android uygulaması olarak da derlenebilir.

---

## ✨ Özellikler

- **Gelir / gider ekleme** — tutar, açıklama, kategori ve tarih ile hızlı kayıt
- **Akıllı tutar girişi** — `1.250,50`, `1250.5` veya `₺ 150,75` gibi farklı yazımları anlar
- **Toplam bakiye kartı** — toplam gelir, toplam gider ve gelirin ne kadarının harcandığını gösteren oran
- **Harcama dağılımı** — kategorilere göre renkli yığın çubuk ve yüzdelik döküm
- **İşlem geçmişi**
  - Güne göre gruplama (*Bugün*, *Dün*, tarih) ve her gün için net toplam
  - *Tümü / Gelir / Gider* filtresi
  - Başlık veya kategoriye göre arama (Türkçe karakter duyarlı)
- **Silmeyi geri al** — silinen işlem 5 saniye boyunca tek dokunuşla geri alınabilir
- **Kategoriler** — Market, Yeme-İçme, Ulaşım, Fatura, Kira, Sağlık, Eğlence, Giyim, Maaş, Ek Gelir, Yatırım, Hediye…
- **Kalıcı veri** — tüm işlemler cihazda `localStorage` içinde saklanır; sunucu ya da hesap gerekmez
- **Açık / koyu tema** — sistem temasına otomatik uyum
- **Duyarlı tasarım** — mobilde tek sütun, masaüstünde iki sütunlu yerleşim; çentikli ekranlar için *safe-area* desteği
- **Erişilebilirlik** — ARIA etiketleri, ekran okuyucu metinleri ve `prefers-reduced-motion` desteği
- **Türkçe yerelleştirme** — `tr-TR` para birimi (₺) ve tarih biçimleri

## 🛠️ Kullanılan Teknolojiler

| Alan | Teknoloji |
| --- | --- |
| Arayüz çatısı | [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`) |
| Dil | [TypeScript](https://www.typescriptlang.org/) |
| Durum yönetimi | [Pinia](https://pinia.vuejs.org/) |
| Derleme aracı | [Vite](https://vite.dev/) |
| Mobil (Android) | [Capacitor](https://capacitorjs.com/) |
| Tip kontrolü | `vue-tsc` |
| Stil | Saf CSS (CSS değişkenleri, `color-mix`, media query'ler) |
| Geliştirici araçları | Vue DevTools (Vite eklentisi) |

## 📁 Proje Yapısı

```
butce-cepte/
├── android/                    # Capacitor ile oluşturulan Android projesi
├── public/
├── src/
│   ├── assets/main.css         # Genel stiller ve tema değişkenleri
│   ├── components/
│   │   ├── BalanceCard.vue     # Bakiye, gelir ve gider özeti
│   │   ├── TransactionForm.vue # Yeni işlem formu
│   │   ├── SpendingBreakdown.vue # Kategoriye göre harcama dağılımı
│   │   ├── TransactionList.vue # Filtrelenebilir işlem geçmişi
│   │   └── UndoToast.vue       # "Geri al" bildirimi
│   ├── constants/categories.ts # Kategori, ikon ve renk tanımları
│   ├── stores/budget.ts        # Pinia store (işlemler + localStorage)
│   ├── utils/format.ts         # Para, tutar ve tarih yardımcıları
│   ├── App.vue
│   └── main.ts
├── capacitor.config.ts
├── LICENSE
├── vite.config.ts
└── package.json
```

## 🚀 Kurulum ve Çalıştırma

**Gereksinim:** Node.js `22.18+` veya `24.12+`

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Tip kontrolü + üretim derlemesi
npm run build

# Derlenen sürümü önizle
npm run preview
```

### 📱 Android olarak çalıştırma

[Android Studio](https://developer.android.com/studio) kurulu olmalıdır.

```bash
# Web uygulamasını derle
npm run build

# Derlenen dosyaları Android projesine kopyala
npx cap sync android

# Projeyi Android Studio'da aç ve cihazda/emülatörde çalıştır
npx cap open android
```

## 🔒 Gizlilik

BütçeCepte hiçbir veriyi dışarı göndermez. Tüm işlemler yalnızca kullandığın tarayıcıda ya da cihazda saklanır. Tarayıcı verilerini temizlersen kayıtların da silinir.

## 🗺️ Gelecek Fikirleri

- [ ] Aylık / dönemsel filtreleme ve raporlar
- [ ] İşlem düzenleme
- [ ] Verileri dışa / içe aktarma (CSV, JSON)
- [ ] Bütçe limiti ve uyarılar
- [ ] Grafiklerle aylık karşılaştırma

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır. Kodu kullanabilir, değiştirebilir ve dağıtabilirsin; tek şart lisans metnini ve telif bildirimini korumaktır.

---

<p align="center">Vue ile yapıldı 💜</p>
