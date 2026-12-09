# Katalog / eklenti listesi (Nuvio TV + mobil)

`addons.json` dosyası, Nuvio'da ayrı manifest URL'si olarak eklenen katalog
tipi eklentileri içerir. Bunlar Nuvio JavaScript sağlayıcısı değildir;
**her biri Nuvio'da ayrıca eklenmelidir**.

Nuvio TV: **Ayarlar → İçerik ve Keşif → Eklentiler → URL veya kısa kod** alanına
aşağıdaki adresleri tek tek yapıştırıp **Ekle** ile onayla.

| Eklenti | Tür | Manifest URL |
|---|---|---|
| SUPREME | katalog (film/dizi/anime) | `https://supreme.aqvenr.workers.dev/eyJwcm92aWRlcnMiOlsidG9ycmVudGlvIiwidG9ycmVudHNkYiIsInBpcGUiLCJtZXRlb3IiLCJtZWRpYWZ1c2lvbiIsImV6dHYiLCJ0cGIiLCIxMzM3eCIsIm55YWEiLCJydXRvciIsImtuYWJlbiIsImJpdHNlYXJjaCIsImJ0NGciLCJ0b3Jsb2NrIiwidG9ycmVudGZ1bmsiLCJydXRyYWNrZXIiLCJ5b3VyYml0dG9ycmVudCIsImV4dCJdLCJxdWFsaXR5RmlsdGVyIjpbIjRrIl0sIm1pblNlZWRlcnMiOjAsInNvcnRPcmRlciI6InF1YWxpdHkifQ/manifest.json` |
| Popcorn Notes (TR altyazı) | altyazı / notlar | `https://popcorn-notes.lsoares.workers.dev/langs=tur&skip=facts,trivia,goofs,ratings,characters&scares=on&soundtrack=on&sdh=on/manifest.json` |
| Turkish Audio Finder | Türkçe ses kataloğu | `https://gokef.github.io/turkish-audio-finder/manifest.json` |
| Son Eklenenler (Türkçe Dublaj) | katalog | `https://mhtakif.github.io/SonEklenenler/manifest.json` |
| izlelan Katalog | katalog (izlelan eklentileriyle uyumlu) | `https://katalog.izlelan.com/manifest.json` |
| İzlemeli.com Katalog | katalog | `https://izlemeli.github.io/nuvio/tr/manifest.json` |
| Jasoelys Katalog | katalog | `https://katalog.jasoelys.workers.dev/manifest.json` |

Katalog listesi kaynağı: [NuvioTR/nuvio-tr-repos](https://github.com/NuvioTR/nuvio-tr-repos)

## Koleksiyonlar

`collections.json` içindeki koleksiyon URL'leri:

| Koleksiyon | URL |
|---|---|
| izlemeli.com Koleksiyon | `https://raw.githubusercontent.com/izlemeli/nuvio/refs/heads/main/collections.json` |

## Tüm depolar (cihaz yedeği)

Mi Box 3 üzerinde kayıtlı 20 depo ve eklenen katalog eklentileri:
**[backup/nuvio-device-repos.json](backup/nuvio-device-repos.json)** /
**[backup/nuvio-device-repos.md](backup/nuvio-device-repos.md)**

## JS sağlayıcılar ve CloudStream uzantıları

Tüm JS sağlayıcıları ve canlı TV kataloğu (`anthology_tv`, M3U listeleri
dahil) `manifest.json` içindedir: **[PROVIDERS.md](PROVIDERS.md)**

NuvioTR listesindeki 10 Nuvio JS eklentisi `manifest.json` kaynaklarına, 7
CloudStream `repo.json` deposu da `plugins.json` kaynaklarına eklendi.
