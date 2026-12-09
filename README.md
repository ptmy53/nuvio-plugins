# PT Nuvio Türkçe

Nuvio için **yerel JavaScript sağlayıcı deposu**. Mobil, TV ve Android dahil
Nuvio'nun tam (sideload) sürümlerinde çalışır. Sağlayıcı kodları cihazda
Nuvio'nun kendi JavaScript motorunda çalışır; harici sunucu veya hesap gerekmez.

## Adresler (kopyala-yapıştır)

**Nuvio (Mobil + TV + Android, JS plugin manifest):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/manifest.json
```

**CloudStream / Nuvio TV CS3 depo (plugins.json):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/plugins.json
```

**CloudStream repo manifest (alternatif):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/repo.json
```

### Nuvio Mobile (Android / iPhone, tam sürüm)

1. **Ayarlar → İçerik ve Keşif → Eklentiler** bölümünü aç.
2. **Depo ekle / Plugin manifest URL** alanına yukarıdaki adresi yapıştır.
3. **Kur** de, ardından **sağlayıcıları** tek tek etkinleştir.
4. **“Eklenti sağlayıcılarını genel olarak etkinleştir”** anahtarının açık olduğundan emin ol.

### Nuvio TV / Android TV (tam sürüm)

1. **Ayarlar → İçerik ve Keşif → Eklentiler → Depo ekle** bölümünü aç.
2. Adresi yapıştır (kumandayla yazmak istersen yalnızca `ptmy53/nuvio-plugins` de yeterli).
3. Depo yüklendikten sonra sağlayıcıları aç ve **Test** ile doğrula.

> Mağaza (Play Store / App Store) sürümlerinde eklentiler tamamen kapalıdır.
> GitHub Releases üzerinden kurulan **tam/sideload** sürüm gerekir.

## Kapsam

| | |
|---|---|
| Nuvio JS sağlayıcısı | **178** |
| Kaynak depo | 9 |
| Platform | Nuvio Mobile, Nuvio TV, Android TV (tam sürüm) |
| Dil | Türkçe ağırlıklı |
| Format | HLS / M3U8 / MP4 / MKV |

Sağlayıcıların tam listesi: **[PROVIDERS.md](PROVIDERS.md)**

Katalog eklentileri ve cihazda kayıtlı tüm depolar: **[ADDONS.md](ADDONS.md)** / **[addons.json](addons.json)** / **[backup/nuvio-device-repos.json](backup/nuvio-device-repos.json)**

### Kaynaklar ve lisanslar

| Depo | Seçilen | Lisans |
|---|---:|---|
| [falsisdev/anthology](https://github.com/falsisdev/anthology) | 35 | GPL-3.0 |
| [csprofesor/csnuvio](https://github.com/csprofesor/csnuvio) | 15 | belirtilmemiş |
| [mooncrown04/nuviotr](https://github.com/mooncrown04/nuviotr) | 4 | belirtilmemiş |
| [fmustafayaman/turkish-nuvio](https://github.com/fmustafayaman/turkish-nuvio) | 3 | GPL-3.0 |
| [F0Rextasy/bigbullapp-cs](https://github.com/F0Rextasy/bigbullapp-cs) | 101 | MIT |
| [Wekmed/nuvio](https://github.com/Wekmed/nuvio) | 6 | belirtilmemiş |
| [mhr-1453/nuvio-mhr-1453](https://github.com/mhr-1453/nuvio-mhr-1453) | 6 | belirtilmemiş |
| [re-cox/cloudstream-dizi-repo](https://github.com/re-cox/cloudstream-dizi-repo) | 1 | belirtilmemiş |

Bu depo sağlayıcı kodlarını kopyalamaz; `manifest.json` her sağlayıcıyı kendi
kaynak deposundaki güncel dosyaya mutlak URL ile bağlar. Böylece upstream
düzeltmeleri yeniden derleme gerektirmeden kullanıcıya ulaşır.

## Aynı depodaki CloudStream dizini

`plugins.json`, on bir CloudStream deposunun birleştirilmiş hâlidir (137 `.cs3`
uzantısı). Yalnızca CloudStream'de ve CS3 yükleyicisi olan Nuvio TV Android tam
sürümünde kullanılabilir; **Nuvio Mobile `.cs3` çalıştıramaz**.

| Kaynak | Kayıt |
|---|---:|
| PLT Stream | 5 |
| Manitux CS Plugins | 9 |
| BTVault | 64 |
| CloudStreamHub | 25 |
| Personal CloudStream | 25 |
| Kekik CloudStream (feroxx) | 37 |
| Nik CloudStream (nikyokki) | 52 |
| Sinetech (GitLatte) | 12 |
| Bushido (Bushidotv) | 9 |
| BlackHope CloudStream Plugins | 13 |
| CS Kraptor (aytzey) | 67 |
| **Toplam** | **318 kayıt → 137 sağlayıcı** |

```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/plugins.json
```

CloudStream: **Eklentiler → Depo ekle** yoluna bu adresi yapıştır.

## En fazla kaynak için (önerilen)

- **Nuvio Mobile (Android/iOS):** `manifest.json` ekle (178 JS sağlayıcı). Mobile yalnızca bunu çalıştırır.
- **Nuvio TV / Android TV tam sürüm:** **ikisini de ekle**. `manifest.json` + `plugins.json`. Böylece JS sağlayıcılar + 137 CloudStream `.cs3` uzantısı birlikte çalışır.

## Neden 137 değil 178 sağlayıcı?

`plugins.json` içindeki 137 kayıt derlenmiş CloudStream uzantısıdır (`.cs3`).
Nuvio Mobile yalnızca JavaScript sağlayıcı çalıştırdığı için bu dosyalar orada
kullanılamaz. Bu depodaki `manifest.json`, Türkçe siteler için mevcut/portlanmış
Nuvio JavaScript sağlayıcılarını bir araya getirir (CloudStream Kotlin
kaynaklarının JS karşılıkları dahil). JavaScript portu bulunmayan CloudStream
uzantıları yalnızca CS3 destekli istemcilerde (`plugins.json`) kalır.

Yeni CloudStream kaynakları (Kekik, Nik, Sinetech, Bushido, BlackHope, CS
Kraptor) için eşleşen sitelerin JS portları eklendi: BelgeselX, DiziBox, İnatTV,
RecTV, TLC Türkiye, WebdramaTurkey2, YesilCamTv, DMAX, Dizikorea3, FilmEkseni,
SetFilm, Diziyo, DiziLife, CizgiMax, ÇizgiVeDizi, FullHDFilmizlesene; ayrıca
bigbullapp-cs deposundaki Türkçe Nuvio scraper havuzu topluca dahil edildi.

Canlı TV / kanal kataloğu sağlayıcıları, her dizi aramasında çalışıp gecikme
yaratmaması için akış manifestine alınmamıştır. Canlı kanallar için Anthology
deposunu ayrıca ekleyebilirsin.

Canlı TV / kanal kataloğu sağlayıcıları, her dizi aramasında çalışıp gecikme
yaratmaması için akış manifestine alınmamıştır. Canlı kanallar için Anthology
deposunu ayrıca ekleyebilirsin.

## Yeniden üretme

```bash
npm run build            # plugins.json + manifest.json + PROVIDERS.md
npm run build:nuvio      # yalnızca Nuvio manifesti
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
