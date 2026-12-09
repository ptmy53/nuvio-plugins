#!/usr/bin/env node
// Builds a Nuvio-native provider manifest from maintained Turkish provider
// repositories. Nuvio Mobile only executes JavaScript providers; CloudStream
// .cs3 extensions are handled separately by plugins.json (Nuvio TV / Android TV
// full builds only).
//
// Provider code stays in its upstream repository. This manifest only references
// each provider by absolute URL, so upstream fixes reach users without a rebuild
// here and no third-party code is redistributed.

import { writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const SOURCES = [
  {
    id: "anthology",
    repo: "https://github.com/falsisdev/anthology",
    manifestUrl: "https://raw.githubusercontent.com/falsisdev/anthology/main/manifest.json",
  },
  {
    // Anthology sometimes removes working providers from its manifest; keep
    // known-good stream providers that still exist in the repo.
    id: "anthology-pinned",
    repo: "https://github.com/falsisdev/anthology",
    manifestUrl: "",
    entries: [
      { id: "sinewix", name: "SineWix", description: "SineWix film/dizi.", version: "1.8.36", author: "falsisdev", supportedTypes: ["movie","tv"], filename: "https://raw.githubusercontent.com/falsisdev/anthology/main/providers/sinewix.js", logo: "https://sinewix.com/favicon.ico", contentLanguage: ["tr"], formats: ["m3u8","mp4","mkv"] },
      { id: "vidlink", name: "Vidlink", description: "Vidlink global kaynak.", version: "1.8.36", author: "falsisdev", supportedTypes: ["movie","tv"], filename: "https://raw.githubusercontent.com/falsisdev/anthology/main/providers/vidlink.js", contentLanguage: ["en","tr"], formats: ["mp4","m3u8"] },
      { id: "vidmody", name: "Vidmody", description: "Vidmody çoklu ses.", version: "1.8.36", author: "falsisdev", supportedTypes: ["movie","tv"], filename: "https://raw.githubusercontent.com/falsisdev/anthology/main/providers/vidmody.js", contentLanguage: ["en","tr"], formats: ["m3u8"] }
    ]
  },
  {
    id: "csnuvio",
    repo: "https://github.com/csprofesor/csnuvio",
    manifestUrl: "https://raw.githubusercontent.com/csprofesor/csnuvio/main/manifest.json",
  },
  {
    id: "mooncrown",
    repo: "https://github.com/mooncrown04/nuviotr",
    manifestUrl: "https://raw.githubusercontent.com/mooncrown04/nuviotr/main/manifest.json",
    // Upstream manifest points to eklentiler/M3U/ListM3u.js (404); the real
    // file lives at providers/M3U/ListM3u.js in the same repo.
    filenameOverrides: {
      "m3u.mooncrown.addon": "providers/M3U/ListM3u.js"
    }
  },
  {
    id: "turkish-nuvio",
    repo: "https://github.com/fmustafayaman/turkish-nuvio",
    manifestUrl: "https://raw.githubusercontent.com/fmustafayaman/turkish-nuvio/main/manifest.json",
  },
  {
    // Ports of the same sites that appear in the newly merged CloudStream
    // repositories (BelgeselX, DiziBox, YesilCamTv, RecTV, ...), so those
    // sites become executable on Nuvio Mobile, not only on Nuvio TV.
    id: "bigbullapp",
    repo: "https://github.com/F0Rextasy/bigbullapp-cs",
    manifestUrl: "",
    entries: [
      {
        id: "belgeselx",
        name: "BelgeselX",
        description: "BelgeselX Türkçe belgesel dizileri; ok.ru ve CDN MP4 kaynakları.",
        version: "1.0.4",
        author: "F0Rextasy",
        supportedTypes: ["tv"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/belgeselx.js",
        logo: "https://belgeselx.com/favicon.ico",
        contentLanguage: ["tr"],
        formats: ["mp4"]
      },
      {
        id: "dizibox",
        name: "Dizibox",
        description: "Dizibox dizi kaynaklari (king.php -> sheila HLS).",
        version: "1.0.12",
        author: "F0Rextasy",
        supportedTypes: ["tv"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/dizibox.js",
        logo: "https://dizibox.live/favicon.ico",
        contentLanguage: ["tr"],
        formats: ["m3u8"]
      },
      {
        id: "inattvdizi",
        name: "İnatTV Dizi",
        description: "İnatTV yabancı, yerli ve platform dizileri kataloğu (imzalı liste + AES çözümleyici, HLS).",
        version: "1.0.3",
        author: "F0Rextasy",
        supportedTypes: ["tv"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/inattvdizi.js",
        contentLanguage: ["tr"],
        formats: ["m3u8"]
      },
      {
        id: "inattvfilmler",
        name: "İnatTV Filmler",
        description: "İnatTV yerli film kataloğu (imzalı liste + AES çözümleyici, HLS/MP4).",
        version: "1.0.5",
        author: "F0Rextasy",
        supportedTypes: ["movie"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/inattvfilmler.js",
        contentLanguage: ["tr"],
        formats: ["m3u8", "mp4"]
      },
      {
        id: "rectv",
        name: "RecTV",
        description: "RecTV resmî API film ve dizi kataloğu (token'lı m3u8).",
        version: "1.0.1",
        author: "F0Rextasy",
        supportedTypes: ["movie", "tv"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/rectv.js",
        logo: "https://rectv.org.tr/favicon.ico",
        contentLanguage: ["tr"],
        formats: ["m3u8"]
      },
      {
        id: "tlctr",
        name: "TLC Türkiye",
        description: "TLC Türkiye program arşivi; bölümler DYG imzalı HLS olarak açılır.",
        version: "1.0.3",
        author: "F0Rextasy",
        supportedTypes: ["tv"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/tlctr.js",
        logo: "https://tlctv.com.tr/favicon.ico",
        contentLanguage: ["tr"],
        formats: ["m3u8"]
      },
      {
        id: "webdramaturkey2",
        name: "WebdramaTurkey2",
        description: "WebdramaTurkey2 Kore/Cin/Japon dizileri, filmleri ve animeleri (Turkce altyazili).",
        version: "1.0.6",
        author: "F0Rextasy",
        supportedTypes: ["movie", "tv"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/webdramaturkey2.js",
        logo: "https://webdramaturkey2.com/favicon.ico",
        contentLanguage: ["tr"],
        formats: ["m3u8"]
      },
      {
        id: "yesilcamtv",
        name: "YesilCamTv",
        description: "Yeşilçam TV: klasik Türk filmleri; Rumble HLS kaliteleri ve doğrudan MP4 akışları.",
        version: "1.0.7",
        author: "F0Rextasy",
        supportedTypes: ["movie"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/yesilcamtv.js",
        logo: "https://yesilcamtv.com.tr/favicon.ico",
        contentLanguage: ["tr"],
        formats: ["m3u8", "mp4"]
      },
      {
        id: "dmax",
        name: "DMAX",
        description: "DMAX Türkiye program arşivi; bölümler player/info HLS adresiyle açılır.",
        version: "1.0.4",
        author: "F0Rextasy",
        supportedTypes: ["tv"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/dmax.js",
        logo: "https://dmax.com.tr/favicon.ico",
        contentLanguage: ["tr"],
        formats: ["m3u8"]
      },
      {
        id: "dizikorea3",
        name: "Dizikorea3",
        description: "Dizikorea3 Kore dizileri arsivi (HLS + Turkce altyazi).",
        version: "1.0.9",
        author: "F0Rextasy",
        supportedTypes: ["tv"],
        filename: "https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/dizikorea3.js",
        logo: "https://dizikorea3.com/favicon.ico",
        contentLanguage: ["tr"],
        formats: ["m3u8"]
      }
    ]
  },
  {
    id: "wekmed",
    repo: "https://github.com/Wekmed/nuvio",
    manifestUrl: "https://raw.githubusercontent.com/Wekmed/nuvio/main/manifest.json",
  },
  {
    // Repos currently registered on the TV box (Mi Box 3). Provider code stays
    // in the upstream repo; only absolute URLs are stored in our manifest.
    id: "mhr-1453",
    repo: "https://github.com/mhr-1453/nuvio-mhr-1453",
    manifestUrl: "https://raw.githubusercontent.com/mhr-1453/nuvio-mhr-1453/refs/heads/main/manifest.json"
  },
  {
    id: "re-cox",
    repo: "https://github.com/re-cox/cloudstream-dizi-repo",
    manifestUrl: "https://raw.githubusercontent.com/re-cox/cloudstream-dizi-repo/main/nuvio/manifest.json"
  },
  {
    // Bulk-import every remaining bigbullapp Nuvio JS provider not already
    // covered above. These are real getStreams() scrapers (same repo as the
    // hand-picked ports) and give Nuvio much wider source coverage.
    id: "bigbullapp-bulk",
    repo: "https://github.com/F0Rextasy/bigbullapp-cs",
    manifestUrl: "",
    entries: [
      "aniarsiv","animeler","animetr","animexe","asyadizi","asyadizileriizle","asyafanatikleri","asyafilmizle","asyamax","asyawatch","atv","bicaps","birasyadizi","buzfilmizle3","canlidizi","cizgisite","ddizimag","diziabi","diziasia","dizibaba","dizibol","dizican","dizicehennemi","dizidad","dizifilmizle","dizifon","dizigecesi","dizigom","diziizle","dizikutusu","dizilab","dizilla","dizimanya","dizirella","diziroll","dizisol","dizist","dramadizilerim","dramadunyam","dramavakti","filmburada","filmcibaba","filmdozu","filmgecesi","filmifullizle","filmizle","filmizlech","filmizlehell","filmizyon","filmkovasi","filmmakinesi","filmmirasim","fullhdfilmizlesene","hdfilmcehennemi2","hdfilmdiziizle","hdfilmizlebest","hdkore","izle7","izlefilm","jetfilmizle","kanald","koreanturk","kralfilmizle","lovefilm","minidiziizle","minikacocuk","minikago","netfilmizle","nowtv","onepacetr","onlinedizi","onlinefilmizle","p720pizle","roketdizi","sezonlukdizi","shortizle","showtv","sinemaizle","sinemakolik","sinemetrik","sinezy","startv","toruko","trt1","turkanimetv","turkcecizgi","turkcedizi","tv2","tv8","ultrafilmizle","venusfilmizle","webfilmizle","weboo","yerlidiziler","youtubedizifilm","zdizi","zipfilmizle"
    ].map((id) => ({
      id,
      name: id.replace(/(^|[-_])(\p{L})/gu, (_, p, c) => (p ? " " : "") + c.toUpperCase()),
      description: `${id} Nuvio sağlayıcısı (bigbullapp-cs).`,
      version: "1.0.0",
      author: "F0Rextasy",
      supportedTypes: /anime|cocuk|cizgi|minika/.test(id) ? ["movie", "tv"] : /film|sinema/.test(id) && !/dizi/.test(id) ? ["movie", "tv"] : ["movie", "tv"],
      filename: `https://raw.githubusercontent.com/F0Rextasy/bigbullapp-cs/master/nuvio/providers/${id}.js`,
      contentLanguage: ["tr"],
      formats: ["m3u8", "mp4"]
    }))
  },
  {
    id: "plugin-manitux",
    repo: "https://github.com/manitux-app/nuvio-test-plugins",
    manifestUrl: "https://raw.githubusercontent.com/manitux-app/nuvio-test-plugins/refs/heads/main/manifest.json"
  },
  {
    id: "plugin-izlelan",
    repo: "https://github.com/ayruki",
    manifestUrl: "https://izlelan.com/manifest.json"
  },
  {
    id: "plugin-patron",
    repo: "https://github.com/patr0nq/nuvioaddons",
    manifestUrl: "https://raw.githubusercontent.com/patr0nq/nuvioaddons/refs/heads/main/manifest.json"
  },
  {
    id: "plugin-wiojelt-wiosinema",
    repo: "https://github.com/Wiojelt/Nuvio-Addons",
    manifestUrl: "https://raw.githubusercontent.com/Wiojelt/Nuvio-Addons/main/manifest.json"
  },
  {
    id: "plugin-wiojelt-wiocinema",
    repo: "https://github.com/Wiojelt/Nuvio-Addons",
    manifestUrl: "https://raw.githubusercontent.com/Wiojelt/Nuvio-Addons/main/wiocinema/manifest.json"
  },
  {
    id: "plugin-dexter",
    repo: "https://github.com/justemir84/nuvio-dexter-plugin",
    manifestUrl: "https://raw.githubusercontent.com/justemir84/nuvio-dexter-plugin/main/manifest.json"
  },
  {
    id: "plugin-jasoelys",
    repo: "",
    manifestUrl: "https://nuvio.jasoelys.workers.dev/manifest.json"
  },
  {
    id: "plugin-burhanb3",
    repo: "https://github.com/burhanb3/nuvio-tr-hd",
    manifestUrl: "https://burhanb3.github.io/nuvio-tr-hd/manifest.json"
  },
  {
    id: "plugin-cvnflix",
    repo: "https://github.com/onrcvndev/nuvio-plugin-tr",
    manifestUrl: "https://raw.githubusercontent.com/onrcvndev/nuvio-plugin-tr/main/manifest.json"
  },
  {
    id: "plugin-tvmatik",
    repo: "https://github.com/tvmatik/nuviotr-live",
    manifestUrl: "https://raw.githubusercontent.com/tvmatik/nuviotr-live/refs/heads/main/manifest.json"
  },
];

const MANIFEST_HEADER = {
  name: "PT Nuvio Türkçe",
  version: "1.1.0",
  description:
    "Türkçe film, dizi ve anime için Nuvio yerel JavaScript sağlayıcıları (__COUNT__). Mobil, TV ve Android dahil tüm Nuvio tam sürümlerinde çalışır.",
  author: "ptmy53"
};

function absoluteUrl(value, base) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  try {
    const resolved = new URL(raw, base);
    if (resolved.protocol !== "https:") {
      throw new Error(`unexpected URL scheme ${resolved.protocol} for ${raw}`);
    }
    return resolved.toString();
  } catch (error) {
    if (error?.message?.startsWith("unexpected URL scheme")) throw error;
    return raw;
  }
}

function stringList(value) {
  return Array.isArray(value) ? value.map((item) => String(item).trim()).filter(Boolean) : [];
}

function normalizeEntry(scraper, source) {
  const supportedTypes = stringList(scraper.supportedTypes);
  const contentLanguage = stringList(scraper.contentLanguage);
  const formats = stringList(scraper.formats);
  const override = source.filenameOverrides?.[String(scraper.id || "").trim()];
  const filename = absoluteUrl(override || scraper.filename, source.manifestUrl);
  return {
    ...scraper,
    id: String(scraper.id || "").trim(),
    name: String(scraper.name || "").trim(),
    description: String(scraper.description || "").trim(),
    version: String(scraper.version || "1.0.0").trim(),
    author: String(scraper.author || "").trim(),
    supportedTypes: supportedTypes.length ? supportedTypes : ["movie", "tv"],
    filename,
    enabled: scraper.enabled !== false,
    logo: absoluteUrl(scraper.logo, source.manifestUrl) || undefined,
    contentLanguage: contentLanguage.length ? contentLanguage : ["tr"],
    formats: formats.length ? formats : ["m3u8", "mp4"]
  };
}

async function fetchManifest(source) {
  if (source.entries) return { scrapers: source.entries };
  const response = await fetch(source.manifestUrl, {
    headers: { "user-agent": "nuvio-plugins-merge/1.0" }
  });
  if (!response.ok) {
    throw new Error(`${source.id}: HTTP ${response.status} for ${source.manifestUrl}`);
  }
  const manifest = await response.json();
  if (!manifest || !Array.isArray(manifest.scrapers)) {
    throw new Error(`${source.id}: not a Nuvio provider manifest`);
  }
  return manifest;
}

const scrapers = [];
const report = { generatedAt: new Date().toISOString(), sources: [], providers: [] };
const seenIds = new Map();
const seenName = new Map();

for (const source of SOURCES) {
  const manifest = await fetchManifest(source);
  const include = source.includeIds ? new Set(source.includeIds) : null;
  const exclude = new Set(source.excludeIds || []);
  const excludeTypes = new Set(source.excludeTypes || []);
  let selected = 0;

  for (const scraper of manifest.scrapers) {
    if (!scraper || typeof scraper !== "object") continue;
    if (include && !include.has(scraper.id)) continue;
    if (exclude.has(scraper.id)) continue;
    if (stringList(scraper.supportedTypes).some((type) => excludeTypes.has(type.toLowerCase()))) {
      continue;
    }
    const entry = normalizeEntry(scraper, source);
    if (!entry.id || !entry.name || !entry.filename) {
      throw new Error(`${source.id}: scraper ${scraper.id || "?"} is missing id/name/filename`);
    }
    if (!/^https:\/\//i.test(entry.filename)) {
      throw new Error(`${source.id}/${entry.id}: provider URL is not https`);
    }
    if (seenIds.has(entry.id)) {
      console.warn(`skip duplicate id ${source.id}/${entry.id} (already from ${seenIds.get(entry.id)})`);
      continue;
    }
    seenIds.set(entry.id, source.id);

    const nameKey = entry.name.toLocaleLowerCase("tr");
    if (seenName.has(nameKey)) {
      console.warn(`skip duplicate name ${source.id}/${entry.id} "${entry.name}" (already ${seenName.get(nameKey)})`);
      continue;
    }
    seenName.set(nameKey, `${source.id}/${entry.id}`);
    scrapers.push(entry);
    report.providers.push({
      id: entry.id,
      name: entry.name,
      source: source.id,
      version: entry.version,
      filename: entry.filename,
      supportedTypes: entry.supportedTypes
    });
    selected += 1;
  }

  if (include) {
    const missing = [...include].filter((id) => !manifest.scrapers.some((scraper) => scraper.id === id));
    if (missing.length) {
      throw new Error(`${source.id}: missing expected provider(s): ${missing.join(", ")}`);
    }
  }

  report.sources.push({
    id: source.id,
    repo: source.repo,
    manifestUrl: source.manifestUrl,
    upstreamScrapers: manifest.scrapers.length,
    selected
  });
}

scrapers.sort((a, b) => a.name.localeCompare(b.name, "tr"));

const manifest = {
  ...MANIFEST_HEADER,
  description: MANIFEST_HEADER.description.replace("__COUNT__", String(scrapers.length)),
  scrapers
};
report.total = scrapers.length;

await mkdir(path.join(ROOT, ".cache"), { recursive: true });
await writeFile(path.join(ROOT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
await writeFile(
  path.join(ROOT, ".cache", "nuvio-report.json"),
  JSON.stringify(report, null, 2) + "\n"
);

const sourceLabels = new Map(SOURCES.map((source) => [source.id, source.repo]));
const rows = scrapers
  .map((entry) => {
    const platforms = entry.disabledPlatforms?.length
      ? `kapalı: ${entry.disabledPlatforms.join(", ")}`
      : "tümü";
    const settings = entry.hasSettings ? "var" : "—";
    return `| ${entry.name.replaceAll("|", "\\|")} | ${stringList(entry.supportedTypes).join(", ")} | ${stringList(entry.formats).join(", ")} | ${settings} | ${platforms} | ${entry.version} | ${sourceLabels.get(report.providers.find((item) => item.id === entry.id)?.source) || ""} |`;
  })
  .join("\n");

const providersDoc = `# Nuvio Sağlayıcıları

\`manifest.json\` tarafından yüklenen ${scrapers.length} yerel JavaScript sağlayıcısı.
Bu dosya \`npm run build:nuvio\` ile otomatik üretilir.

| Sağlayıcı | Türler | Formatlar | Ayarlar | Platform | Sürüm | Kaynak |
|---|---|---|---|---|---|---|
${rows}
`;
await writeFile(path.join(ROOT, "PROVIDERS.md"), providersDoc);

console.log(`manifest.json: ${scrapers.length} Nuvio providers`);
for (const source of report.sources) {
  console.log(`  ${source.id}: ${source.selected}/${source.upstreamScrapers} selected`);
}
