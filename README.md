# PT Nuvio Türkçe

Nuvio için **yerel JavaScript sağlayıcı deposu**. Mobil, TV ve Android dahil
Nuvio'nun tam (sideload) sürümlerinde çalışır. Sağlayıcı kodları cihazda
Nuvio'nun kendi JavaScript motorunda çalışır; harici sunucu veya hesap gerekmez.

## Adresler (kopyala-yapıştır)

**Nuvio (Mobil + TV + Android, JS manifest — 285 sağlayıcı):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/manifest.json
```

**Katalog / eklenti listesi (7 katalog eklentisi):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/addons.json
```

**Koleksiyonlar:**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/collections.json
```

**CloudStream / Nuvio TV CS3 depo (298 `.cs3` uzantısı):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/plugins.json
```

**CloudStream repo manifest (alternatif):**
```
https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/repo.json
```

**Kısa kod:** `ptnuvio` ([SHORTCODE.md](SHORTCODE.md) / [shortcode.json](shortcode.json) — cutt.ly etkinleştirmesi bekliyor; bugün çalışan kısa adres: `https://is.gd/fr3o91`)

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
4. CS3 destekli tam sürümde CloudStream deposu olarak `repo.json` adresini ekle; katalog eklentilerini de ayrıca ekle.

> Mağaza (Play Store / App Store) sürümlerinde eklentiler tamamen kapalıdır.
> GitHub Releases üzerinden kurulan **tam/sideload** sürüm gerekir.

## Kapsam

| | |
|---|---|
| Nuvio JS sağlayıcısı | **285** (kataloglar ve canlı TV/M3U dahil) |
| JS kaynak girdisi | 20 |
| Katalog eklentisi | 7 |
| Koleksiyon | 1 |
| CloudStream `.cs3` uzantısı | 298 |
| Cihazda kayıtlı depo (yedek) | 20 + 4 eklenti |
| Platform | Nuvio Mobile, Nuvio TV, Android TV (tam sürüm) |
| Dil | Türkçe ağırlıklı |
| Format | HLS / M3U8 / MP4 / MKV |

Sağlayıcıların tam listesi: **[PROVIDERS.md](PROVIDERS.md)**

Katalog eklentileri, koleksiyonlar ve cihazda kayıtlı tüm depolar:
**[ADDONS.md](ADDONS.md)** / **[addons.json](addons.json)** /
**[collections.json](collections.json)** /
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
| [manitux-app/nuvio-test-plugins](https://github.com/manitux-app/nuvio-test-plugins) | 2 | belirtilmemiş |
| [ayruki (izlelan)](https://izlelan.com/manifest.json) | 38 | belirtilmemiş |
| [patr0nq/nuvioaddons](https://github.com/patr0nq/nuvioaddons) | 11 | belirtilmemiş |
| [Wiojelt/Nuvio-Addons](https://github.com/Wiojelt/Nuvio-Addons) | 27 | belirtilmemiş |
| [justemir84/nuvio-dexter-plugin](https://github.com/justemir84/nuvio-dexter-plugin) | 17 | belirtilmemiş |
| [jasoelys](https://nuvio.jasoelys.workers.dev/manifest.json) | 0 | belirtilmemiş |
| [burhanb3/nuvio-tr-hd](https://github.com/burhanb3/nuvio-tr-hd) · [manifest](https://burhanb3.github.io/nuvio-tr-hd/manifest.json) | 7 | belirtilmemiş |
| [onrcvndev/nuvio-plugin-tr](https://github.com/onrcvndev/nuvio-plugin-tr) | 3 | belirtilmemiş |
| [tvmatik/nuviotr-live](https://github.com/tvmatik/nuviotr-live) | 2 | belirtilmemiş |
| **Toplam** | **285** | |

Bu depo sağlayıcı kodlarını kopyalamaz; `manifest.json` her sağlayıcıyı kendi
kaynak deposundaki güncel dosyaya mutlak URL ile bağlar. Böylece upstream
düzeltmeleri yeniden derleme gerektirmeden kullanıcıya ulaşır. Tüm kaynaklardaki
filtreler kaldırılmıştır; canlı TV kataloğu (`anthology_tv`) ve M3U listeleri de
manifest içindedir. Canlı kataloglar aramada gecikme yaratabilir; istersen ilgili
sağlayıcıları Nuvio arayüzünden kapatabilirsin.

Kaynak listelerinden biri:
[NuvioTR/nuvio-tr-repos](https://github.com/NuvioTR/nuvio-tr-repos).

## Aynı depodaki CloudStream dizini

`plugins.json`, on sekiz CloudStream deposunun birleştirilmiş hâlidir (696 kayıt
→ 298 benzersiz `.cs3` uzantısı). Yalnızca CloudStream'de ve CS3 yükleyicisi olan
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
| WioSinema CS | 43 |
| TurkSinema CS | 118 |
| WioKids CS | 11 |
| WioAnime CS | 10 |
| MRC CS | 73 |
| NeO CS | 37 |
| BigBullApp CS | 138 |
| **Toplam** | **696 kayıt → 298 sağlayıcı** (113 mükerrer ayıklanmış) |

CloudStream: **Eklentiler → Depo ekle** yoluna `plugins.json` adresini değil,
`repo.json` adresini yapıştır (`https://raw.githubusercontent.com/ptmy53/nuvio-plugins/main/repo.json`).
CloudStream `repo.json` manifestini okur ve içindeki `pluginLists` üzerinden
`plugins.json` listesini çeker. `plugins.json` adresini doğrudan yapıştırmak
“Depo bulunamadı” hatasına yol açar.

## En fazla kaynak için (önerilen)

- **Nuvio Mobile (Android/iOS):** `manifest.json` ekle (285 JS sağlayıcı). Mobile yalnızca bunu çalıştırır.
- **Nuvio TV / Android TV tam sürüm:** `manifest.json` + `plugins.json` + katalog eklentileri.

## Neden 298 değil 285 sağlayıcı?

`plugins.json` içindeki 298 kayıt derlenmiş CloudStream uzantısıdır (`.cs3`).
Nuvio Mobile yalnızca JavaScript sağlayıcı çalıştırdığı için bu dosyalar orada
kullanılamaz. Bu depodaki `manifest.json`, Türkçe siteler için mevcut/portlanmış
Nuvio JavaScript sağlayıcılarını bir araya getirir (CloudStream Kotlin
kaynaklarının JS karşılıkları dahil). JavaScript portu bulunmayan CloudStream
uzantıları yalnızca CS3 destekli istemcilerde (`plugins.json`) kalır.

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
