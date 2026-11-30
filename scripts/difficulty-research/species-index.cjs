// Zorluk araştırması 2026-11, 1. parti: bütün canlı türlerinin listesini ve katalogda kayıtlı kaynak adreslerini çıkarır.
// Çıktı: docs/research/difficulty-2026-11/species-index.json. Katalog verisini değiştirmez; yalnız okur.
// Kullanım: node scripts/difficulty-research/species-index.cjs
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");
const ts = require("typescript");

const projectRoot = path.resolve(__dirname, "..", "..");
const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function resolveTypeScriptImports(request, parent, ...rest) {
  if (request.startsWith(".") && parent?.filename) {
    const candidate = path.resolve(path.dirname(parent.filename), request);
    if (!path.extname(candidate) && fs.existsSync(`${candidate}.ts`)) return originalResolveFilename.call(this, `${request}.ts`, parent, ...rest);
  }
  return originalResolveFilename.call(this, request, parent, ...rest);
};
require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }, fileName: filename }).outputText;
  module._compile(output, filename);
};
const load = (file) => require(path.join(projectRoot, file));
const { speciesCatalog, generatedSourceSpeciesIds } = load("src/data/catalog-species.ts");
const { speciesCare } = load("src/data/species-care.ts");
const { speciesBehavior } = load("src/data/species-behavior.ts");
const { ACCEPTED_CARE_SOURCE } = load("src/lib/data-coverage.ts");
// İndirilecekler: bakım alanları için kabul edilen kaynaklar (src/lib/data-coverage.ts → ACCEPTED_CARE_SOURCE) ve FishBase.
// Diğer adresler (mağaza, makale, ikinci kademe hobi siteleri) listede kalır ama indirilmez: zorluk alanı için kabul edilmiş kaynak değiller.
const isAccepted = (url) => { try { return ACCEPTED_CARE_SOURCE.test(new URL(url).hostname.toLowerCase()); } catch { return false; } };

const generated = new Set(generatedSourceSpeciesIds);
const siteOf = (url) => {
  const host = new URL(url).hostname.replace(/^www\./, "");
  if (host.includes("seriouslyfish")) return "seriouslyfish";
  if (host.includes("fishi-pedia") || /^fishipedia\./.test(host)) return "fishipedia";
  if (host.includes("fishkeeper.co.uk")) return "fishkeeper";
  if (host.includes("practicalfishkeeping")) return "pfk";
  if (host.includes("ornamentalfish.org")) return "oata";
  if (host.includes("scotcat")) return "scotcat";
  if (host.includes("fishbase")) return "fishbase";
  if (host.includes("wirbellose")) return "wirbellose";
  return host;
};

const species = speciesCatalog.map((p) => {
  const urls = new Map();
  const add = (url, where) => {
    if (!url || typeof url !== "string" || !/^https?:\/\//.test(url)) return;
    const site = siteOf(url);
    const entry = urls.get(url) ?? { url, site, download: isAccepted(url) || site === "fishbase", foundIn: [] };
    if (!entry.foundIn.includes(where)) entry.foundIn.push(where);
    urls.set(url, entry);
  };
  add(p.sourceUrl, generated.has(p.id) ? "species.sourceUrl(generated)" : "species.sourceUrl");
  for (const u of p.additionalSourceUrls ?? []) add(u, "species.additionalSourceUrls");
  for (const [field, list] of Object.entries(p.secondarySources ?? {})) for (const u of list) add(u, `species.secondarySources.${field}`);
  const care = speciesCare[p.id];
  for (const [field, u] of Object.entries(care?.sources ?? {})) add(u, `care.sources.${field}`);
  for (const rec of speciesBehavior[p.id] ?? []) {
    add(rec.sourceUrl, `behavior.${rec.flag}${rec.tier === "secondary" ? "(secondary)" : ""}`);
    for (const u of rec.additionalSourceUrls ?? []) add(u, `behavior.${rec.flag}.additional${rec.tier === "secondary" ? "(secondary)" : ""}`);
  }
  return {
    id: p.id,
    commonName: p.commonName,
    scientificName: p.scientificName,
    category: p.category,
    waterTypes: p.waterTypes ?? ["freshwater"],
    currentDifficulty: care?.difficulty ? { value: care.difficulty, sourceUrl: care.sources?.difficulty ?? null, verifiedAt: care.verifiedAt } : null,
    generatedSourceOnly: generated.has(p.id) && urls.size === 1,
    urls: [...urls.values()],
  };
}).sort((a, b) => a.id.localeCompare(b.id));

const out = path.join(projectRoot, "docs/research/difficulty-2026-11/species-index.json");
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
fs.writeFileSync(out, JSON.stringify({ generatedAt: today, count: species.length, species }, null, 1) + "\n");
const urlCount = species.reduce((n, s) => n + s.urls.length, 0);
const bySite = {};
for (const s of species) for (const u of s.urls) bySite[u.site] = (bySite[u.site] ?? 0) + 1;
const dl = species.flatMap((s) => s.urls.filter((u) => u.download));
const dlBySite = {};
for (const u of dl) dlBySite[u.site] = (dlBySite[u.site] ?? 0) + 1;
console.log(JSON.stringify({ toDownload: dl.length, uniqueToDownload: new Set(dl.map((u) => u.url)).size, dlBySite, speciesWithoutDownloadable: species.filter((s) => !s.urls.some((u) => u.download)).map((s) => s.id) }, null, 1));
console.log(JSON.stringify({ species: species.length, withDifficulty: species.filter((s) => s.currentDifficulty).length, noUrl: species.filter((s) => !s.urls.length).length, generatedOnly: species.filter((s) => s.generatedSourceOnly).length, urlCount }, null, 1));
