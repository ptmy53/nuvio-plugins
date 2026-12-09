# PT Nuvio Türkçe

Nuvio için **yerel JavaScript sağlayıcı deposu**. Mobil, TV ve Android dahil
Nuvio'nun tam (sideload) sürümlerinde çalışır. Sağlayıcı kodları cihazda
Nuvio'nun kendi JavaScript motorunda çalışır; harici sunucu veya hesap gerekmez.

## Adresler (kopyala-yapıştır)

**Nuvio (Mobil + TV + Android, JS manifest — 178 sağlayıcı):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/manifest.json
```

**Katalog / eklenti listesi (SUPREME, Popcorn Notes, Turkish Audio Finder, Son Eklenenler):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/addons.json
```

**CloudStream / Nuvio TV CS3 depo (118 `.cs3` uzantısı):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/plugins.json
```

**CloudStream repo manifest (alternatif):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/repo.json
```

### Nuvio Mobile (Android / iPhone, tam sürüm)

1. **Ayarlar → İçerik ve Keşif → Eklentiler** bölümünü aç.
2. **Depo ekle / Plugin manifest URL** alanına `manifest.json` adresini yapıştır.
3. **Kur** de, ardından **sağlayıcıları** tek tek etkinleştir.
4. **“Eklenti sağlayıcılarını genel olarak etkinleştir”** anahtarının açık olduğundan emin ol.
5. Katalog eklentilerini ([ADDONS.md](ADDONS.md) listesi) ayrı manifest URL'leri olarak ekle.

### Nuvio TV / Android TV (tam sürüm)

1. **Ayarlar → İçerik ve Keşif → Eklentiler → Depo ekle** bölümünü aç.
2. `manifest.json` adresini yapıştır (kumandayla yazmak istersen yalnızca `ptmy53/nuvio-plugins` de yeterli).
3. Depo yüklendikten sonra sağlayıcıları aç ve **Test** ile doğrula.
4. CS3 destekli tam sürümde `plugins.json` adresini de ekle; katalog eklentilerini de ayrıca ekle.

> Mağaza (Play Store / App Store) sürümlerinde eklentiler tamamen kapalıdır.
> GitHub Releases üzerinden kurulan **tam/sideload** sürüm gerekir.

## Kapsam

| | |
|---|---|
| Nuvio JS sağlayıcısı | **178** (kataloglar ve canlı TV/M3U dahil) |
| JS kaynak girdisi | 10 (8 benzersiz depo) |
| Katalog eklentisi | 4 |
| CloudStream `.cs3` uzantısı | 118 |
| Cihazda kayıtlı depo (yedek) | 20 + 4 eklenti |
| Platform | Nuvio Mobile, Nuvio TV, Android TV (tam sürüm) |
| Dil | Türkçe ağırlıklı |
| Format | HLS / M3U8 / MP4 / MKV |

Sağlayıcıların tam listesi: **[PROVIDERS.md](PROVIDERS.md)**

Katalog eklentileri ve cihazda kayıtlı tüm depolar:
**[ADDONS.md](ADDONS.md)** / **[addons.json](addons.json)** /
**[backup/nuvio-device-repos.json](backup/nuvio-device-repos.json)**

### Kaynaklar ve lisanslar

| Depo | Seçilen | Lisans |
|---|---:|---|
| [falsisdev/anthology](https://github.com/falsisdev/anthology) | 36 | GPL-3.0 |
| [csprofesor/csnuvio](https://github.com/csprofesor/csnuvio) | 18 | belirtilmemiş |
| [mooncrown04/nuviotr](https://github.com/mooncrown04/nuviotr) | 10 | belirtilmemiş |
| [fmustafayaman/turkish-nuvio](https://github.com/fmustafayaman/turkish-nuvio) | 2 | GPL-3.0 |
| [F0Rextasy/bigbullapp-cs](https://github.com/F0Rextasy/bigbullapp-cs) | 99 | MIT |
| [Wekmed/nuvio](https://github.com/Wekmed/nuvio) | 7 | belirtilmemiş |
| [mhr-1453/nuvio-mhr-1453](https://github.com/mhr-1453/nuvio-mhr-1453) | 5 | belirtilmemiş |
| [re-cox/cloudstream-dizi-repo](https://github.com/re-cox/cloudstream-dizi-repo) | 1 | belirtilmemiş |
| **Toplam** | **178** | |

Bu depo sağlayıcı kodlarını kopyalamaz; `manifest.json` her sağlayıcıyı kendi
kaynak deposundaki güncel dosyaya mutlak URL ile bağlar. Böylece upstream
düzeltmeleri yeniden derleme gerektirmeden kullanıcıya ulaşır. Tüm kaynaklardaki
filtreler kaldırılmıştır; canlı TV kataloğu (`anthology_tv`) ve M3U listeleri de
manifest içindedir. Canlı kataloglar aramada gecikme yaratabilir; istersen ilgili
sağlayıcıları Nuvio arayüzünden kapatabilirsin.

## Aynı depodaki CloudStream dizini

`plugins.json`, on bir CloudStream deposunun birleştirilmiş hâlidir (266 kayıt →
118 benzersiz `.cs3` uzantısı). Yalnızca CloudStream'de ve CS3 yükleyicisi olan
Nuvio TV Android tam sürümünde kullanılabilir; **Nuvio Mobile `.cs3` çalıştıramaz**.

| Kaynak | Kayıt |
|---|---:|
| PLT Stream | 5 |
| Manitux CS Plugins | 9 |
| BTVault | 31 |
| CloudStreamHub | 25 |
| Personal CloudStream | 25 |
| Kekik CloudStream (feroxx) | 37 |
| Nik CloudStream (nikyokki) | 52 |
| Sinetech (GitLatte) | 12 |
| Bushido (Bushidotv) | 9 |
| BlackHope CloudStream Plugins | 13 |
| CS Kraptor (aytzey) | 48 |
| **Toplam** | **266 kayıt → 118 sağlayıcı** (56 mükerrer ayıklanmış) |

CloudStream: **Eklentiler → Depo ekle** yoluna bu adresi yapıştır.

## En fazla kaynak için (önerilen)

- **Nuvio Mobile (Android/iOS):** `manifest.json` ekle (178 JS sağlayıcı). Mobile yalnızca bunu çalıştırır.
- **Nuvio TV / Android TV tam sürüm:** `manifest.json` + `plugins.json` + katalog eklentileri.

## Neden 118 değil 178 sağlayıcı?

`plugins.json` içindeki 118 kayıt derlenmiş CloudStream uzantısıdır (`.cs3`).
Nuvio Mobile yalnızca JavaScript sağlayıcı çalıştırdığı için bu dosyalar orada
kullanılamaz. Bu depodaki `manifest.json`, Türkçe siteler için mevcut/portlanmış
Nuvio JavaScript sağlayıcılarını bir araya getirir (CloudStream Kotlin
kaynaklarının JS karşılıkları dahil). JavaScript portu bulunmayan CloudStream
uzantıları yalnızca CS3 destekli istemcilerde (`plugins.json`) kalır.

Yeni CloudStream kaynakları (Kekik, Nik, Sinetech, Bushido, BlackHope, CS
Kraptor) için eşleşen sitelerin JS portları eklendi: BelgeselX, DiziBox, İnatTV,
RecTV, TLC Türkiye, WebdramaTurkey2, YesilCamTv, DMAX, Dizikorea3, FilmEkseni,
SetFilm, Diziyo, DiziLife, CizgiMax, ÇizgiVeDizi, FullHDFilmizlesene; ayrıca
bigbullapp-cs ve cihazdaki diğer depoların (mhr-1453, re-cox) Türkçe Nuvio
scraper havuzu topluca dahil edildi.

## Yeniden üretme

```bash
npm run build            # plugins.json + manifest.json + PROVIDERS.md
npm run build:nuvio      # yalnızca Nuvio manifesti
npm run build:cloudstream # yalnızca CloudStream dizini
npm run build:offline    # CloudStream dizinini son önbellekten üret
npm run validate         # yapı + tüm sağlayıcı URL'lerini doğrula
npm run test             # yeni provider'ları gerçek getStreams ile test et
```

`.github/workflows/rebuild.yml` her hafta kaynakları yeniler ve değişiklikleri
otomatik commit eder.

## Yasal not

Bu depo hiçbir video içeriği barındırmaz ve hiçbir kaynağa erişim sağlamaz.
Sağlayıcı kodları ilgili yazarlara aittir ve kendi lisanslarına tabidir. Kaynak
sitelerin kullanım koşullarına ve bulunduğun ülkenin telif mevzuatına uymak
kullanıcının sorumluluğundadır.
