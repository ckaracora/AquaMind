// Dil altyapısı 3 ve 3b (karar 0021): dil dosyasının motor kodlarından kurduğu Türkçe metnin sözcükleri motorun kendi Türkçe metniyle
// birebir aynı olmalıdır; dil dosyasının yazdığı her sayı biçimleyiciden geçer ve değeri motorun metnindeki sayıyla aynıdır. Veri:
// altın fikstürün 1.033 vakası ve fikstürde geçmeyen kodları tetikleyen küçük senaryolar. Ayrıca motor kaynağındaki her kodun dil
// dosyasında karşılığı olduğu, dil dosyasında kullanılmayan kod kalmadığı ve her kodun en az bir kez sınandığı denetlenir. 3b'nin sayı
// ve birim yazımı (dilin ayırıcıları, galon tercihi) örnek cümlelerle ayrıca sınanır.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { Aquarium, Equipment, Livestock, WaterParameters } from "@aquamind/domain";
import { createAnalyzer, MARINE_NITRATE_LIMIT, MARINE_SPECIFIC_GRAVITY_DANGER_LIMITS, MARINE_SPECIFIC_GRAVITY_SAFE, NITRATE_ABOVE_TAP_LIMIT, TAP_WATER_NITRATE_LIMIT, type EquipmentProfileInput, type HealthAnalysis, type KnowledgeResolver, type SpeciesProfileInput } from "@aquamind/compatibility-engine";
import { createDisplayFormat, loadLocaleBundle, localeBundle, messagesFor, type VolumeUnit } from "@aquamind/localization";
import { engineMessagesFor, engineTextFormat, type EngineMessages, type EngineTextFormat, type EngineTextParams } from "@aquamind/localization/engine";
import { catalogTranslator } from "@aquamind/localization/catalog";
import { EQUIPMENT_NOTE_PARAMS, SPECIES_CATALOG_LIST_PARAMS, SPECIES_CATALOG_PARAMS, SPECIES_NAME_LIST_PARAMS, SPECIES_NAME_PARAMS, engineMetricText, engineWarningText, translateCatalogParams } from "@/lib/engine-text";
import { MARINE_NITRATE_LIMIT_PPM, MARINE_SPECIFIC_GRAVITY_SAFE_MAX, MARINE_SPECIFIC_GRAVITY_SAFE_MIN, NITRATE_ABOVE_TAP_LIMIT_PPM, TAP_WATER_NITRATE_LIMIT_PPM } from "../../../packages/localization/src/messages/tr-engine";
import { MARINE_SPECIFIC_GRAVITY_DANGER_BOUNDS, marineSpecificGravityDangerBound } from "../../../packages/localization/src/messages/engine-limits";

const tr = engineMessagesFor("tr");
await loadLocaleBundle("en");
await loadLocaleBundle("es");
const en = engineMessagesFor("en");
const es = engineMessagesFor("es");
const formatFor = (volume: VolumeUnit) => engineTextFormat(createDisplayFormat("tr", { temperature: "celsius", volume, dateFormat: "day-first" }));
const liters = formatFor("liters");
const gallons = formatFor("gallons");
const engineSource = readFileSync(fileURLToPath(new URL("../../../packages/compatibility-engine/src/index.ts", import.meta.url)), "utf8");
const fixture = JSON.parse(readFileSync(fileURLToPath(new URL("../../../packages/compatibility-engine/test/fixtures/golden-v1.json", import.meta.url)), "utf8")) as Array<{ name: string; result: HealthAnalysis }>;

/** Motor kaynağındaki uyarı kodları: `code:` ifadesindeki tırnaklı adlar (koşullu kodlar dahil; karşılaştırılan değerler, ör. `==="saltwater"`, sayılmaz). */
const sourceWarningCodes = new Set([...engineSource.matchAll(/[{,]code:([^,]+?),params:/g)].flatMap((match) => [...match[1].matchAll(/(?<!=)"([A-Za-z]+)"/g)].map((name) => name[1])));
/** Motor kaynağındaki ölçüt açıklama kodları: `detailCode:` ifadeleri ve açıklama seçen dizilerin ilk öğeleri. */
const sourceDetailCodes = new Set([
  ...[...engineSource.matchAll(/detailCode:([^,]+?),detailParams:/g)].flatMap((match) => [...match[1].matchAll(/"([A-Za-z]+)"/g)].map((name) => name[1])),
  ...[...engineSource.matchAll(/const (?:compatibilityDetail|filterDetail|heaterDetail):[^=]+=(.+);/g)].flatMap((match) => [...match[1].matchAll(/\["([A-Za-z]+)",/g)].map((name) => name[1])),
]);

const seenWarningCodes = new Set<string>();
const seenDetailCodes = new Set<string>();

/**
 * Sınama biçimleyicisi: dil dosyasının biçimlediği her sayıyı değeri ve iki yuvarlama payıyla işaretler ("⟦13.04~0.05~0.05⟧"). İlk pay
 * motorun yazımı içindir (hacim ve adet motorda yuvarlanmadan yazılır, çevrim/saat ve santimetre bir ondalıkla, su ölçümü `digits`
 * ondalıkla, sıcaklık iki ondalıkla), ikincisi gerçek Türkçe biçimleyicinin yazımı içindir (adet ve hacim en çok bir ondalık; su ölçümü en az
 * `digits` ondalık; sıcaklık °C olarak en az iki ondalık hassasiyetle, motor 1.14.0).
 */
const mark = (value: number, engineTolerance: number, shownTolerance: number) => `⟦${value}~${engineTolerance}~${shownTolerance}⟧`;
const probe: EngineTextFormat = {
  number: (value) => mark(value, 0, 0.05),
  cycles: (value) => mark(value, 0.05, 0.05),
  measurement: (value, digits = 3) => mark(value, 0.5 * 10 ** -digits, 0.5 * 10 ** -digits),
  // Özgül ağırlık (1.22.0, karar 0048): motor dört ondalığa kadar, dil dosyası en az üç ondalıkla yazar.
  specificGravity: (value) => mark(value, 0.00005, 0.0005),
  volume: (liters) => `${mark(liters, 0, 0.05)} L`,
  length: (cm) => `${mark(cm, 0.05, 0.05)} cm`,
  temperature: (celsius) => `${mark(celsius, 0.005, 0.005)} °C`,
  temperatureNumber: (celsius) => mark(celsius, 0.005, 0.005),
};
const MARK = /⟦([^⟧]*)⟧/;
/** Motorun sayı yazımı: ondalık nokta ya da virgül, binlik ayırıcı yok, çok büyük ya da küçük değerde üslü yazım. */
const ENGINE_NUMBER = "(-?\\d+(?:[.,]\\d+)?(?:e[+-]?\\d+)?)";
/** Türkçe sayı yazımı: binlik nokta, ondalık virgül. Ondalık nokta ("13.0") bu kalıba uymaz. */
const TURKISH_NUMBER = "(-?(?:\\d{1,3}(?:\\.\\d{3})+|\\d+)(?:,\\d+)?)";
const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const readEngine = (token: string) => Number(token.replace(",", "."));
const readTurkish = (token: string) => Number(token.replace(/\./g, "").replace(",", "."));

/** İşaretlerin dışında kalan her şey `text` ile birebir aynı olmalı; işaretli her sayı `text`te pay içinde aynı değerle yazılmalı. */
function expectMarkedNumbers(probed: string, text: string, number: string, read: (token: string) => number, tolerance: 1 | 2, label: string) {
  const parts = probed.split(MARK);
  const match = new RegExp(`^${parts.map((part, index) => (index % 2 ? number : escapeRegExp(part))).join("")}$`).exec(text);
  expect(match, `${label}\n  dil dosyası: ${probed}\n  karşılaştırılan: ${text}`).not.toBeNull();
  parts.forEach((part, index) => {
    if (index % 2 === 0) return;
    const fields = part.split("~").map(Number);
    const token = match![(index + 1) / 2];
    expect(Math.abs(read(token) - fields[0]), `${label}: ${part} ↔ ${token}`).toBeLessThanOrEqual(fields[tolerance] + 1e-9);
  });
}

/** Sözcükler ve değerler motorun Türkçe metniyle aynı; gerçek Türkçe biçimleyicinin yazdığı sayılar da Türkçe yazımlı ve aynı değerde. */
function expectSameWords(probed: string, shown: string, engine: string, label: string) {
  expectMarkedNumbers(probed, engine, ENGINE_NUMBER, readEngine, 1, `${label} (motor)`);
  expectMarkedNumbers(probed, shown, TURKISH_NUMBER, readTurkish, 2, `${label} (ekran)`);
}

function expectSameText(analysis: HealthAnalysis, label: string) {
  for (const metric of analysis.metrics) {
    seenDetailCodes.add(metric.detailCode);
    expect(Object.prototype.hasOwnProperty.call(tr.metricDetails, metric.detailCode), `${label}: ölçüt kodu dil dosyasında yok: ${metric.detailCode}`).toBe(true);
    const text = engineMetricText(tr, probe, metric);
    expect(text.label, `${label}: ${metric.key}`).toBe(metric.label);
    expectSameWords(text.detail, engineMetricText(tr, liters, metric).detail, metric.detail, `${label}: ${metric.key}`);
  }
  for (const warning of analysis.warnings) {
    seenWarningCodes.add(warning.code);
    expect(Object.prototype.hasOwnProperty.call(tr.warnings, warning.code), `${label}: uyarı kodu dil dosyasında yok: ${warning.code}`).toBe(true);
    const text = engineWarningText(tr, probe, warning);
    const shown = engineWarningText(tr, liters, warning);
    expectSameWords(text.title, shown.title, warning.title, `${label}: ${warning.code} başlık`);
    expectSameWords(text.message, shown.message, warning.message, `${label}: ${warning.code}`);
  }
}

// Fikstürde geçmeyen kodlar için küçük bir çözümleyici (gerçek kataloğa dokunmaz).
const species: Record<string, SpeciesProfileInput> = {
  plain: { id: "plain", commonName: "Sakin tür", adultSizeCm: 4, minVolumeL: 40, minTankLengthCm: 45, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.5 },
  unverified: { id: "unverified", commonName: "Doğrulanmamış tür", adultSizeCm: 4, minVolumeL: 40, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.5 },
  nipper: { id: "nipper", commonName: "Isıran tür", adultSizeCm: 6, minVolumeL: 60, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.8, behavior: { finNipper: { source: "Seriously Fish", condition: "Küçük gruplarda belirgin" } } },
  target: { id: "target", commonName: "Uzun yüzgeçli tür", adultSizeCm: 6, minVolumeL: 60, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.8, behavior: { finNipTarget: { source: "Seriously Fish" } } },
  snailEater: { id: "snailEater", commonName: "Salyangoz yiyen tür", adultSizeCm: 10, minVolumeL: 100, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 1, behavior: { eatsSnails: { source: "Fishkeeper", condition: "Küçük salyangozları kabuğundan çeker" } } },
  snail: { id: "snail", commonName: "Salyangoz türü", adultSizeCm: 2, minVolumeL: 10, minGroup: 1, temperature: [20, 28], ph: [6.5, 8], wasteFactor: 0.2 },
  halfCm: { id: "halfCm", commonName: "Buçuklu tür", adultSizeCm: 4.5, minVolumeL: 40, minTankLengthCm: 45, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.5 },
  // Altın fikstürün tür çiftleri katalogla değişir (karar 0031); bu iki davranış kodu stub ile de sınanır.
  shrimpEater: { id: "shrimpEater", commonName: "Karides yiyen tür", adultSizeCm: 8, minVolumeL: 60, minTankLengthCm: 60, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.8, behavior: { eatsShrimp: { source: "Fishkeeper", condition: "Küçük karidesler" } } },
  dwarfShrimp: { id: "dwarfShrimp", commonName: "Cüce karides türü", adultSizeCm: 3, minVolumeL: 20, minGroup: 1, temperature: [20, 28], ph: [6.5, 8], wasteFactor: 0.15 },
  hunter: { id: "hunter", commonName: "Fırsatçı avcı tür", adultSizeCm: 15, minVolumeL: 100, minTankLengthCm: 80, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 1, behavior: { eatsSmallFish: { source: "Seriously Fish" } } },
  marine: { id: "marine", commonName: "Deniz türü", waterTypes: ["saltwater"], adultSizeCm: 5, minVolumeL: 100, minGroup: 1, temperature: [24, 27], ph: [8, 8.4], wasteFactor: 0.5, specificGravity: [1.02, 1.026] },
  // Motor 1.14.0 (karar 0037): ölçülen değer (iki yön, ortak aralığın yokluğu, tek nokta), soğuk su, ısıtıcı ve genişlik senaryoları.
  coldRange: { id: "coldRange", commonName: "Serin su türü", adultSizeCm: 4, minVolumeL: 40, minGroup: 1, temperature: [10, 18], ph: [7.8, 8.5], wasteFactor: 0.5 },
  warmEdge: { id: "warmEdge", commonName: "Ilık uçlu tür", adultSizeCm: 4, minVolumeL: 40, minGroup: 1, temperature: [27, 30], ph: [7.5, 8], wasteFactor: 0.5 },
  goldfishStub: { id: "goldfishStub", commonName: "Soğuk su balığı", group: "coldwater", adultSizeCm: 10, minVolumeL: 100, minGroup: 1, temperature: [4, 25], ph: [6, 8], wasteFactor: 1 },
  tropicalStub: { id: "tropicalStub", commonName: "Tropikal tür", group: "tetra", adultSizeCm: 4, minVolumeL: 40, minGroup: 1, temperature: [23, 28], ph: [6, 7.5], wasteFactor: 0.5 },
  hotStub: { id: "hotStub", commonName: "Sıcak su türü", adultSizeCm: 4, minVolumeL: 40, minGroup: 1, temperature: [25, 30], ph: [6, 7.5], wasteFactor: 0.5 },
  wide: { id: "wide", commonName: "Geniş isteyen tür", adultSizeCm: 20, minVolumeL: 200, minTankLengthCm: 100, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 1 },
  wideNoLength: { id: "wideNoLength", commonName: "Uzunluksuz geniş tür", adultSizeCm: 20, minVolumeL: 200, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 1 },
  // Motor 1.15.0 (karar 0040): kaynağın önerdiği çift ya da grupta "tek tutulmalı" çıkmadığı için bu kod altın fikstürde kalmadı.
  loner: { id: "loner", commonName: "Tek tutulan tür", adultSizeCm: 8, minVolumeL: 60, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.8, behavior: { conspecificAggression: { source: "Seriously Fish", value: "all", condition: "Çok büyük akvaryum hariç" } } },
  // 2026-11-14 (veri sprinti son kapı 2): altın fikstürün tür çiftleri yeni türlerle kaydı; "akıntı ihtiyaçları farklı" ölçüt kodu stub ile de sınanır.
  lowFlowStub: { id: "lowFlowStub", commonName: "Sakin su türü", adultSizeCm: 4, minVolumeL: 40, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], flow: "low", wasteFactor: 0.5 },
  highFlowStub: { id: "highFlowStub", commonName: "Akıntı seven tür", adultSizeCm: 4, minVolumeL: 40, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], flow: "high", wasteFactor: 0.5 },
  // Motor 1.19.0 (karar 0044): farklı palyaço türleri, kaynağın kabul ettiği çift, çelişkili karides ve davranış kaydı.
  clownA: { id: "clownA", commonName: "Birinci palyaço", waterTypes: ["saltwater"], adultSizeCm: 11, minVolumeL: 100, minGroup: 1, temperature: [24, 27], wasteFactor: 1, behavior: { incompatibleGroup: { source: "Fishkeeper", group: "clownfish" } } },
  clownB: { id: "clownB", commonName: "İkinci palyaço", waterTypes: ["saltwater"], adultSizeCm: 17, minVolumeL: 100, minGroup: 1, temperature: [24, 27], wasteFactor: 1, behavior: { incompatibleGroup: { source: "Fishkeeper", group: "clownfish" } } },
  pairStub: { id: "pairStub", commonName: "Çift tutulabilen tür", adultSizeCm: 8, minVolumeL: 60, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.8, behavior: { conspecificAggression: { source: "Fishkeeper", value: "all", condition: "Tek ya da uyumlu bir çift", pairAccepted: true } } },
  conflictShrimp: { id: "conflictShrimp", commonName: "Çelişkili karides avcısı", adultSizeCm: 6, minVolumeL: 40, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.5, behavior: { eatsShrimp: { source: "Practical Fishkeeping", condition: "Küçük karidesler", conflict: true } } },
  conflictBehavior: { id: "conflictBehavior", commonName: "Çelişkili davranışlı tür", adultSizeCm: 4, minVolumeL: 40, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.5, behavior: { finNipper: { source: "Seriously Fish", conflict: true } } },
  // Motor 1.20.0 (karar 0045): hacmi ya da uzunluğu ikinci kademeden (çapraz kontrollü hobi kaynakları) gelen türler.
  secondaryVolume: { id: "secondaryVolume", commonName: "Hobi hacimli tür", adultSizeCm: 4, minVolumeL: 40, minTankLengthCm: 45, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.5, secondarySources: { minVolumeL: ["https://a.example/1", "https://b.example/1", "https://c.example/1"] } },
  secondaryLength: { id: "secondaryLength", commonName: "Hobi uzunluklu tür", adultSizeCm: 20, minVolumeL: 100, minTankLengthCm: 100, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 1, secondarySources: { minTankLengthCm: ["https://a.example/2", "https://b.example/2", "https://c.example/2"] } },
  // Motor 1.21.0 (karar 0046): cinsiyet, kaynağın kabul ettiği büyük grup, adıyla ve sayısal boyla yazılan av, toplam alan.
  maleStub: { id: "maleStub", commonName: "Erkekleri kavgacı tür", adultSizeCm: 6, minVolumeL: 40, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.6, behavior: { conspecificAggression: { source: "Seriously Fish", value: "males" } } },
  groupStub: { id: "groupStub", commonName: "Büyük grupta tutulan tür", adultSizeCm: 6, minVolumeL: 60, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.6, behavior: { conspecificAggression: { source: "Fishkeeper", value: "all", pairAccepted: true, groupFrom: 9, condition: "Küçük gruplarda ölümler sık görülür" } } },
  groupNoPairStub: { id: "groupNoPairStub", commonName: "Çifti kabul edilmeyen grup türü", adultSizeCm: 6, minVolumeL: 60, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.6, behavior: { conspecificAggression: { source: "Fishkeeper", value: "all", groupFrom: 7 } } },
  namedHunter: { id: "namedHunter", commonName: "Adıyla av sayan tür", adultSizeCm: 30, minVolumeL: 80, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 0.5, behavior: { eatsSmallFish: { source: "Fishkeeper", preyIds: ["plain"] } } },
  sizeHunter: { id: "sizeHunter", commonName: "Av boyu bilinen tür", adultSizeCm: 15, minVolumeL: 100, minGroup: 1, temperature: [22, 27], ph: [6, 7.5], wasteFactor: 1, behavior: { eatsSmallFish: { source: "Seriously Fish", maxPreyCm: 4.5 } } },
};
const devices: Record<string, EquipmentProfileInput> = {
  skimmer: { id: "skimmer", category: "filter", brand: "Stub", model: "Skimmer", auxiliaryFiltration: true },
  weakFlow: { id: "weakFlow", category: "filter", brand: "Stub", model: "Zayıf", ratedFlowLph: 200 },
  sized: { id: "sized", category: "filter", brand: "Stub", model: "Önerili", recommendedMaxL: 60 },
  flowOnly: { id: "flowOnly", category: "filter", brand: "Stub", model: "Debili", ratedFlowLph: 120 },
  unverifiedFilter: { id: "unverifiedFilter", category: "filter", brand: "Stub", model: "Doğrulanmamış", ratedFlowLph: 600 },
  rangeHeaterA: { id: "rangeHeaterA", category: "heater", brand: "Stub", model: "Aralıklı A", recommendedMinL: 50, recommendedMaxL: 100 },
  rangeHeaterB: { id: "rangeHeaterB", category: "heater", brand: "Stub", model: "Aralıklı B", recommendedMinL: 50, recommendedMaxL: 100 },
  bareHeater: { id: "bareHeater", category: "heater", brand: "Stub", model: "Verisiz" },
  wattHeater: { id: "wattHeater", category: "heater", brand: "Stub", model: "Yalnız watt", powerW: 100 },
  strong: { id: "strong", category: "filter", brand: "Stub", model: "Güçlü", ratedFlowLph: 2000 },
  big: { id: "big", category: "filter", brand: "Stub", model: "Büyük", recommendedMaxL: 600 },
  sized2: { id: "sized2", category: "filter", brand: "Stub", model: "Önerili 2", recommendedMaxL: 60 },
  bareFilter1: { id: "bareFilter1", category: "filter", brand: "Stub", model: "Verisiz 1" },
  bareFilter2: { id: "bareFilter2", category: "filter", brand: "Stub", model: "Verisiz 2" },
  bareFilter3: { id: "bareFilter3", category: "filter", brand: "Stub", model: "Verisiz 3" },
  bareFilter4: { id: "bareFilter4", category: "filter", brand: "Stub", model: "Verisiz 4" },
  notedFilter: { id: "notedFilter", category: "filter", brand: "Stub", model: "Notlu", capacityDataNote: "Üretici debi yayımlamıyor." },
  substrateHeater: { id: "substrateHeater", category: "heater", brand: "Stub", model: "Taban kablosu", powerW: 10, recommendedMinL: 40, recommendedMaxL: 120, passiveComponent: true },
  // Motor 1.23.0 (karar 0049): üreticisi sabit sıcaklık kontrolü olmadığını yazan ısıtıcılar (Dophin AH-1002 gibi).
  unregulatedHeater: { id: "unregulatedHeater", category: "heater", brand: "Stub", model: "Kontrolsüz", powerW: 100, recommendedMinL: 50, recommendedMaxL: 200, requiresExternalTemperatureControl: true },
  unregulatedHeater2: { id: "unregulatedHeater2", category: "heater", brand: "Stub", model: "Kontrolsüz 2", powerW: 100, recommendedMinL: 50, recommendedMaxL: 200, requiresExternalTemperatureControl: true },
};
const resolver: KnowledgeResolver = {
  speciesForLivestock: (item) => (item.catalogId ? species[item.catalogId] : undefined),
  profileForEquipment: (item) => (item.catalogId ? devices[item.catalogId] : undefined),
  isVerifiedSpeciesProfile: (profile) => profile !== undefined && profile.id !== "unverified",
  isVerifiedEquipmentProfile: (profile) => profile !== undefined && profile.id !== "unverifiedFilter",
};
const analyze = createAnalyzer(resolver);
const tank = (overrides: Partial<Aquarium> = {}): Aquarium => ({ id: "a", name: "Senaryo", type: "freshwater", lengthCm: 100, widthCm: 40, heightCm: 50, netVolumeLiters: 160, setupDate: "2026-01-01", ...overrides });
const animal = (catalogId: string, category: Livestock["category"] = "fish", quantity = 1): Livestock => ({ id: `l-${catalogId}`, aquariumId: "a", catalogId, commonName: species[catalogId]?.commonName ?? catalogId, category, quantity, addedAt: "2026-01-01" });
const device = (catalogId: string, category: Equipment["category"] = devices[catalogId]?.category ?? "filter"): Equipment => ({ id: `e-${catalogId}`, aquariumId: "a", catalogId, category, installedAt: "2026-01-01" });
const reading = (values: Partial<WaterParameters>): WaterParameters => ({ id: "w", aquariumId: "a", measuredAt: "2026-01-01T10:00:00Z", ...values });

const scenarios: Array<[string, HealthAnalysis]> = [
  ["eşleşmeyen ve doğrulanmamış kayıtlar", analyze(tank(), [animal("plain"), animal("unknown"), animal("unverified")], [device("unknownFilter", "filter"), device("unverifiedFilter")])],
  ["yalnız yüzey skimmeri", analyze(tank(), [animal("plain")], [device("skimmer")])],
  ["yetersiz etiket debisi", analyze(tank(), [animal("plain")], [device("weakFlow")])],
  ["karışık filtre, uygun hacmin üstünde", analyze(tank({ netVolumeLiters: 120 }), [animal("plain")], [device("sized"), device("flowOnly")])],
  ["karışık filtre, sınırın üstünde", analyze(tank({ netVolumeLiters: 300 }), [animal("plain")], [device("sized"), device("flowOnly")])],
  ["iki aralıklı ısıtıcı, watt yok", analyze(tank(), [animal("plain")], [device("rangeHeaterA"), device("rangeHeaterB")])],
  ["verisiz ısıtıcı", analyze(tank(), [animal("plain")], [device("bareHeater")])],
  // Altın fikstürde yalnız watt değerli ısıtıcı kalmadı (Boyu DR ısıtıcılarının gücü 2026-10-30 örnek denetiminde hesaptan çekildi).
  ["yalnız watt değerli ısıtıcı, uygun hacim", analyze(tank({ netVolumeLiters: 100 }), [animal("plain")], [device("wattHeater")])],
  ["tuzluluk aralık dışında", analyze(tank({ type: "saltwater" }), [animal("marine")], [], reading({ specificGravity: 1.01, temperature: 25, ph: 8.2 }))],
  ["geçersiz iki ölçüm", analyze(tank(), [animal("plain")], [], reading({ ammonia: -1, nitrate: Number.NaN }))],
  ["geçersiz tek ölçüm", analyze(tank(), [animal("plain")], [], reading({ nitrite: -1 }))],
  ["amonyak, pH ve sıcaklık yok", analyze(tank(), [animal("plain")], [], reading({ ammonia: 0.5 }))],
  ["zehirli amonyak ve yüksek nitrit", analyze(tank(), [animal("plain")], [], reading({ ammonia: 1, ph: 8.5, temperature: 28, nitrite: 0.5, nitrate: 120 }))],
  ["düşük amonyak ve nitrit", analyze(tank(), [animal("plain")], [], reading({ ammonia: 0.05, ph: 6.5, temperature: 24, nitrite: 0.1, nitrate: 60 }))],
  ["deniz akvaryumunda yüksek nitrat", analyze(tank({ type: "saltwater" }), [animal("marine")], [], reading({ nitrate: 150, specificGravity: 1.024 }))],
  ["yüzgeç ısırma", analyze(tank(), [animal("nipper"), animal("target")], [])],
  ["salyangoz yiyen balık", analyze(tank(), [animal("snailEater"), animal("snail", "snail", 3)], [])],
  ["güçlü akıntı", analyze(tank({ netVolumeLiters: 100 }), [animal("plain")], [device("strong")])],
  ["1.000 litrenin üstünde küçük filtre", analyze(tank({ netVolumeLiters: 1200 }), [animal("plain")], [device("big")])],
  // 1.18.0 (karar 0043): hacim gerekenin yarısının üstünde (25 L ≥ 20 L), yalnız İsviçre ölçü sınırı kırmızı.
  ["buçuklu boyda çok küçük akvaryum", analyze(tank({ lengthCm: 12, widthCm: 8, heightCm: 10, netVolumeLiters: 25 }), [animal("halfCm")], [])],
  ["üretici önerisinin hemen üstünde", analyze(tank({ netVolumeLiters: 600.01 }), [animal("plain")], [device("big")])],
  ["sınırı çok az aşan nitrit ve çok düşük amonyak", analyze(tank(), [animal("plain")], [], reading({ ammonia: 0.0001, ph: 6.5, temperature: 24, nitrite: 0.2004 }))],
  ["deniz akvaryumunda sınırı çok az aşan nitrat", analyze(tank({ type: "saltwater" }), [animal("marine")], [], reading({ nitrate: 100.0004, specificGravity: 1.024 }))],
  ["tatlı suda tehlike sınırını çok az aşan nitrat", analyze(tank(), [animal("plain")], [], reading({ nitrate: 100.0004 }))],
  ["tatlı suda uyarı sınırını çok az aşan nitrat", analyze(tank(), [animal("plain")], [], reading({ nitrate: 50.0004 }))],
  ["altı ondalıkta bile ayırt edilmeyen değerler", analyze(tank({ netVolumeLiters: 600.0000001 }), [animal("plain")], [device("big")], reading({ ammonia: 1e-7, ph: 6.5, temperature: 24, nitrite: 0.2000004 }))],
  // Örneklerde başka türlü açılmayan dallar: "ve N ekipman daha", kaynağın kapasite notu, elle girilen değer, acı su, birden çok önerili filtre.
  ["kapasitesi eksik beş cihaz", analyze(tank(), [animal("plain")], ["bareFilter1", "bareFilter2", "bareFilter3", "bareFilter4", "bareHeater"].map((id) => device(id)))],
  ["notlu tek cihaz", analyze(tank(), [animal("plain")], [device("notedFilter")])],
  ["elle girilen debi", analyze(tank(), [animal("plain")], [{ id: "e-manual", aquariumId: "a", category: "filter", brand: "Listede", model: "Yok", installedAt: "2026-01-01", userRatedFlowLph: 800 }])],
  ["acı su akvaryumunda tatlı su türü", analyze(tank({ type: "brackish" }), [animal("plain")], [])],
  ["iki önerili filtrenin toplamının üstünde", analyze(tank({ netVolumeLiters: 150 }), [animal("plain")], [device("sized"), device("sized2")])],
  // Motor 1.13.0: deniz akvaryumunun OATA hedefleri (karar 0029, 0030).
  // 1.16.0 (karar 0041): yalnız balıklı hedefin üst sınırı 1,025; hedef dışı sarı için 1,026.
  ["deniz: yalnız balık, hedef dışı tuzluluk, pH ve nitrat", analyze(tank({ type: "saltwater" }), [animal("marine")], [], reading({ specificGravity: 1.026, ph: 8.4, nitrate: 40, temperature: 25 }))],
  ["deniz: güvenli aralığın üstünde tuzluluk", analyze(tank({ type: "saltwater" }), [animal("marine")], [], reading({ specificGravity: 1.03, ph: 8.1, temperature: 25 }))],
  ["karides yiyen balık ve cüce karides", analyze(tank({ netVolumeLiters: 150 }), [animal("shrimpEater"), animal("dwarfShrimp", "shrimp", 5)], [])],
  ["fırsatçı avcı ve küçük balık", analyze(tank({ netVolumeLiters: 150 }), [animal("hunter"), animal("plain")], [])],
  ["deniz: omurgasızlı, düşük KH ve pH", analyze(tank({ type: "saltwater" }), [animal("marine"), animal("snail", "snail")], [], reading({ specificGravity: 1.022, ph: 7.9, kh: 6.5, temperature: 25 }))],
  // Motor 1.14.0 (karar 0037): yeni uyarıların bütün dalları (ölçüm uyarısında üç yön, ortak aralığın yokluğu ve tek nokta; soğuk su uyarısında
  // aralık ve tek nokta; ısıtıcı uyarısında taban kablosu; genişlik uyarısında kaynağın uzunluğu olan ve olmayan tür).
  ["ölçüm aralığın üstünde", analyze(tank(), [animal("plain")], [], reading({ temperature: 28, ph: 8 }))],
  ["ölçüm aralığın altında", analyze(tank(), [animal("plain")], [], reading({ temperature: 20, ph: 5.5 }))],
  ["ölçüm iki yönde, ortak aralık yok", analyze(tank(), [animal("plain"), animal("coldRange")], [], reading({ temperature: 20, ph: 7.6 }))],
  ["ortak sıcaklık ve pH tek nokta", analyze(tank(), [animal("plain"), animal("warmEdge")], [], reading({ temperature: 28, ph: 7.8 }))],
  ["soğuk su türü ve tropikal balık", analyze(tank({ netVolumeLiters: 200 }), [animal("goldfishStub"), animal("tropicalStub")], [])],
  ["soğuk su türü ve tropikal balık, tek nokta", analyze(tank({ netVolumeLiters: 200 }), [animal("goldfishStub"), animal("hotStub")], [])],
  ["yalnız taban ısıtma kablosu", analyze(tank(), [animal("tropicalStub")], [device("substrateHeater")])],
  ["yalnız genişliği yetmeyen balıklar", analyze(tank({ lengthCm: 80, widthCm: 35, heightCm: 40, netVolumeLiters: 150 }), [animal("wide"), animal("wideNoLength")], [])],
  ["tek tutulması gereken türden iki birey", analyze(tank(), [animal("loner", "fish", 2)], [])],
  ["düşük ve yüksek akıntı isteyen türler", analyze(tank({ netVolumeLiters: 150 }), [animal("lowFlowStub"), animal("highFlowStub")], [])],
  // Motor 1.16.0 (karar 0041): canlısız akvaryumda amonyak ya da nitrit; değerlerin üç birleşimi (ikisi, yalnız amonyak, yalnız nitrit).
  ["canlısız akvaryumda amonyak ve nitrit", analyze(tank(), [], [], reading({ ammonia: 2, ph: 7, temperature: 24, nitrite: 0.5 }))],
  ["canlısız akvaryumda yalnız amonyak", analyze(tank(), [], [], reading({ ammonia: 0.25, nitrite: 0 }))],
  ["canlısız akvaryumda yalnız nitrit", analyze(tank(), [], [], reading({ ammonia: 0, nitrite: 0.1 }))],
  // Motor 1.17.0 (karar 0042): güvenli aralığın bir okuma basamağı dışı sarı; yalnız balıkta alt uç (yön "low"), omurgasızlıda üst uç.
  ["deniz: yalnız balık, sınır bandında düşük tuzluluk", analyze(tank({ type: "saltwater" }), [animal("marine")], [], reading({ specificGravity: 1.016, ph: 8.1, nitrate: 10, temperature: 25 }))],
  ["deniz: omurgasızlı, sınır bandında yüksek tuzluluk", analyze(tank({ type: "saltwater" }), [animal("marine"), animal("snail", "snail")], [], reading({ specificGravity: 1.027, ph: 8.1, kh: 9, temperature: 25 }))],
  // Motor 1.18.0 (karar 0043): net hacim gerekenin yarısından küçük; kaynağın uzunluğu olan (akvaryum daha kısa) ve olmayan tür.
  ["gerekenin yarısından küçük akvaryum, uzunluk da kısa", analyze(tank({ lengthCm: 40, netVolumeLiters: 15 }), [animal("plain", "fish", 2)], [])],
  ["gerekenin yarısından küçük akvaryum, kaynak uzunluk vermiyor", analyze(tank({ netVolumeLiters: 15 }), [animal("coldRange")], [])],
  // Motor 1.19.0 (karar 0044).
  ["farklı palyaço türleri", analyze(tank({ type: "saltwater", netVolumeLiters: 300 }), [animal("clownA"), animal("clownB")], [])],
  ["kaynağın kabul ettiği çift", analyze(tank(), [animal("pairStub", "fish", 2)], [])],
  ["kaynakları çelişen balık ve cüce karides", analyze(tank({ netVolumeLiters: 150 }), [animal("conflictShrimp"), animal("dwarfShrimp", "shrimp", 5)], [])],
  ["davranışı yalnız çelişkili kayıtla bilinen tür", analyze(tank(), [animal("plain"), animal("conflictBehavior")], [])],
  // Motor 1.20.0 (karar 0045): ikinci kademe hacim gerekenin yarısından küçük (uzunluk da kısa), ikinci kademe uzunluk İsviçre sınırının altında,
  // ikinci kademe hacim yalnız sınırda ve genişliği yetmeyen tür.
  ["ikinci kademe hacim, gerekenin yarısından küçük", analyze(tank({ lengthCm: 40, netVolumeLiters: 15 }), [animal("secondaryVolume", "fish", 2)], [])],
  ["ikinci kademe uzunluk, İsviçre sınırının altında", analyze(tank({ lengthCm: 50, widthCm: 50, heightCm: 50, netVolumeLiters: 150 }), [animal("secondaryLength")], [])],
  ["ikinci kademe hacim, alan sınırda", analyze(tank({ netVolumeLiters: 30 }), [animal("secondaryVolume")], [])],
  ["ikinci kademe uzunluk, akvaryum dar", analyze(tank({ lengthCm: 80, widthCm: 30, heightCm: 50, netVolumeLiters: 150 }), [animal("secondaryLength")], [])],
  // Kontrol turu (2026-11-15): kabul edilen kaynağın hacmi yarısından küçük, ikinci kademe uzunluk da kısa (`lengthSecondary`).
  ["kabul edilen hacim yarısından küçük, ikinci kademe uzunluk da kısa", analyze(tank({ lengthCm: 90, netVolumeLiters: 40 }), [animal("secondaryLength")], [])],
  // Motor 1.21.0 (karar 0046).
  ["iki birey erkek diye girildi", analyze(tank(), [{ ...animal("maleStub", "fish", 2), gender: "male" }], [])],
  ["kaynağın kabul ettiği büyük grubun altında", analyze(tank(), [animal("groupStub", "fish", 3)], [])],
  ["çifti kabul edilmeyen tür büyük grubun altında", analyze(tank(), [animal("groupNoPairStub", "fish", 4)], [])],
  ["kaynak avı adıyla sayıyor", analyze(tank(), [animal("namedHunter", "other"), animal("plain")], [])],
  ["kaynak av boyunu sayıyla veriyor", analyze(tank(), [animal("sizeHunter"), animal("halfCm")], [])],
  ["türlerin toplam alan ihtiyacı yüksek", analyze(tank({ netVolumeLiters: 55 }), [animal("plain"), animal("halfCm"), animal("tropicalStub")], [])],
  // Motor 1.23.0 (karar 0049).
  ["sabit sıcaklık kontrolü olmayan tek ısıtıcı", analyze(tank(), [animal("plain")], [device("big"), device("unregulatedHeater")])],
  ["sabit sıcaklık kontrolü olmayan aynı modelden iki ısıtıcı", analyze(tank(), [animal("plain")], [device("big"), device("unregulatedHeater"), device("unregulatedHeater")])],
  // Motor 1.24.0 (karar 0051): biri harici termostata bağlı.
  ["sabit sıcaklık kontrolü olmayan iki ısıtıcı, biri harici termostata bağlı", analyze(tank(), [animal("plain")], [device("big"), { ...device("unregulatedHeater"), externalThermostatConnected: true }, device("unregulatedHeater2")])],
  ["sabit sıcaklık kontrolü olmayan iki ayrı ısıtıcı", analyze(tank(), [animal("plain")], [device("big"), device("unregulatedHeater"), device("unregulatedHeater2")])],
  ["sabit sıcaklık kontrolü olmayan ısıtıcı, yanında termostatlı ısıtıcı", analyze(tank(), [animal("plain")], [device("big"), device("unregulatedHeater"), device("wattHeater")])],
];
const scenario = (name: string) => scenarios.find(([label]) => label === name)![1];
const warningOf = (analysis: HealthAnalysis, code: string) => analysis.warnings.find((warning) => warning.code === code)!;
const metricOf = (analysis: HealthAnalysis, key: string) => analysis.metrics.find((metric) => metric.key === key)!;

describe("motor metinleri dil dosyasından (karar 0021, 3. paket)", () => {
  it("altın fikstürün her vakasında Türkçe metnin sözcükleri ve sayıların değeri motorunkiyle aynı", () => {
    expect(fixture.length).toBeGreaterThan(1000);
    for (const { name, result } of fixture) expectSameText(result, name);
  }, 30_000); // 1.033 vaka, iki biçimleyiciyle: sıcak çalıştırmada ~2 sn, soğuk ve paralel çalıştırmada 5 sn'yi aşabilir.

  it("fikstürde geçmeyen kodları tetikleyen senaryolarda da aynı", () => {
    for (const [name, analysis] of scenarios) expectSameText(analysis, name);
  });

  it("motorun her kodu dil dosyasında var, dil dosyasında kullanılmayan kod yok, her kod en az bir kez sınandı", () => {
    // 1.13.0: beş deniz suyu kodu (karar 0030). 1.14.0 (karar 0037): yedi yeni uyarı kodu; ölçüt kodlarından `communityCaution` çıktı,
    // `filterNotRecorded` ve `heaterNotRecorded` geldi. 1.16.0 (karar 0041): `cycleIncomplete`. 1.18.0 (karar 0043): `spaceTooSmall`.
    // 1.19.0 (karar 0044): `conspecificPair` ve `incompatibleGroup` (uyarı), `incompatibleGroup` (ölçüt).
    // 1.21.0 (karar 0046): `conspecificSmallGroup` ve `spaceTotal` (uyarı), `spaceTotal` (ölçüt).
    // 1.23.0 (karar 0049): `externalThermostatRequired` (uyarı).
    expect(sourceWarningCodes.size).toBe(67);
    expect(sourceDetailCodes.size).toBe(41);
    expect(new Set(Object.keys(tr.warnings))).toEqual(sourceWarningCodes);
    expect(new Set(Object.keys(tr.metricDetails))).toEqual(sourceDetailCodes);
    expect(new Set(Object.keys(tr.metricLabels))).toEqual(new Set(fixture[0].result.metrics.map((metric) => metric.key)));
    expect([...sourceWarningCodes].filter((code) => !seenWarningCodes.has(code))).toEqual([]);
    expect([...sourceDetailCodes].filter((code) => !seenDetailCodes.has(code))).toEqual([]);
  });

  it("dil dosyasında karşılığı olmayan kodda motorun Türkçe metnine düşer", () => {
    const warning = { level: "warning" as const, title: "Başlık", message: "Metin", code: "unknownCode", params: {} };
    expect(engineWarningText(tr, liters, warning)).toEqual({ title: "Başlık", message: "Metin" });
    const metric = { key: "unknown", label: "Ad", score: 50, status: "warning" as const, detail: "Açıklama", detailCode: "unknownCode", detailParams: {} };
    expect(engineMetricText(tr, liters, metric)).toEqual({ label: "Ad", detail: "Açıklama" });
    // Nesnenin kendi üyeleri (constructor, toString) kod sayılmaz; motorun metnine düşülür.
    for (const code of ["constructor", "toString", "__proto__"]) {
      expect(engineWarningText(tr, liters, { ...warning, code })).toEqual({ title: "Başlık", message: "Metin" });
      expect(engineMetricText(tr, liters, { ...metric, key: code, detailCode: code })).toEqual({ label: "Ad", detail: "Açıklama" });
    }
  });

  it("3b: sayılar dilin ayırıcılarıyla yazılır", () => {
    expect(engineWarningText(tr, liters, warningOf(scenario("güçlü akıntı"), "strongFlow")).message).toBe("Tahmini 13,0 çevrim/saat. Düşük akıntı seven türler için çıkışı dağıtmayı düşün.");
    expect(engineWarningText(tr, liters, warningOf(scenario("1.000 litrenin üstünde küçük filtre"), "filterTooSmallManufacturer")).message).toBe(
      "Akvaryumun net hacmi (1.200 L), filtrenin üreticisinin önerdiği en büyük hacmin (600 L) %50'den fazla üstünde. Akvaryuma uygun bir filtre ekleyin.",
    );
    expect(engineWarningText(tr, liters, warningOf(scenario("buçuklu boyda çok küçük akvaryum"), "spaceSevere")).message).toMatch(
      /^Kayıtlı adet için minimum 40 L ve 45 cm uzunluk referansı kullanıldı\. .* katalogdaki 4,5 cm yetişkin boyu .*: uzunluk en az 13,5 cm, su derinliği en az 4,5 cm\.$/,
    );
  });

  it("1.14.0: sıcaklık kullanıcının biriminde yazılır (°F); yuvarlama aşılan sınırı gizlemez", () => {
    const fahrenheit = engineTextFormat(createDisplayFormat("tr", { temperature: "fahrenheit", volume: "liters", dateFormat: "day-first" }));
    const above = warningOf(scenario("ölçüm aralığın üstünde"), "speciesTemperatureOutOfRange");
    expect(engineWarningText(tr, liters, above).message).toBe("Son ölçüm 28 °C; bu değer Sakin tür için kaynaktaki aralığın üstünde. Seçilen canlıların ortak aralığı 22–27 °C; sıcaklığı yavaşça bu aralığa getirin.");
    expect(engineWarningText(tr, fahrenheit, above).message).toBe("Son ölçüm 82,4 °F; bu değer Sakin tür için kaynaktaki aralığın üstünde. Seçilen canlıların ortak aralığı 71,6–80,6 °F; sıcaklığı yavaşça bu aralığa getirin.");
    const edge = analyze(tank(), [animal("plain")], [], reading({ temperature: 27.004, ph: 7.501 }));
    expect(engineWarningText(tr, liters, warningOf(edge, "speciesTemperatureOutOfRange")).message).toMatch(/^Son ölçüm 27,004 °C; /);
    expect(engineWarningText(tr, liters, warningOf(edge, "speciesPhOutOfRange")).message).toMatch(/^Son ölçüm pH 7,501; .* ortak pH aralığı 6–7,5; /);
    const heater = warningOf(scenario("yalnız taban ısıtma kablosu"), "heaterMissing");
    expect(engineWarningText(tr, liters, heater).message).toBe(
      "Akvaryumda suyu ısıtan kayıtlı bir ısıtıcı yok. Taban ısıtma kablosu suyu ısıtmak için değildir. Kaynaklara göre Tropikal tür için su en az 23 °C olmalı. Isıtıcınız varsa ekipman sayfasından ekleyin; yoksa akvaryuma uygun bir ısıtıcı kurun.",
    );
    expect(engineWarningText(tr, fahrenheit, heater).message).toContain("Tropikal tür için su en az 73,4 °F olmalı.");
    expect(engineWarningText(tr, fahrenheit, warningOf(scenario("soğuk su türü ve tropikal balık, tek nokta"), "coldwaterWithTropical")).message).toBe(
      "Soğuk su balığı soğuk su türü, Sıcak su türü tropikal balık. Seçilen canlıların ortak sıcaklığı yalnız 77 °F. Soğuk su türlerini tropikal balıklardan ayrı bir akvaryumda tutmayı düşünün.",
    );
  });

  it("3b: dil dosyası sayıyı kendisi yazmaz, her sayı biçimleyiciden geçer", () => {
    // Bütün sayı değişkenleri ayırt edilebilir bir değerle değiştirilip sınama biçimleyicisiyle yazılır. İşaretler ve metin değişkenleri
    // (adlar, katalog metni) çıkarılınca geriye yalnız kalıbın sabit sayıları kalmalıdır: %50, 100 ppm, 50 ppm, 3× 2× 1×, "0 olmalıdır".
    const allowed = new Set(["0", "1", "2", "3", "50", "100"]);
    const leaks = new Set<string>();
    const sentinel = (params: EngineTextParams) => Object.fromEntries(Object.entries(params).map(([key, value]) => [key, typeof value === "number" ? 987654.321 : value]));
    const leftover = (text: string, params: EngineTextParams) => {
      let rest = text.split(MARK).filter((_, index) => index % 2 === 0).join("");
      // Uzun değerler önce çıkarılır: ad, katalog metninin içinde de geçebilir.
      const values = Object.values(params).flat().filter((value): value is string => typeof value === "string" && value !== "");
      for (const value of values.sort((a, b) => b.length - a.length)) rest = rest.split(value).join("");
      return rest.match(/\d+/g) ?? [];
    };
    for (const analysis of [...fixture.map(({ result }) => result), ...scenarios.map(([, analysis]) => analysis)]) {
      for (const warning of analysis.warnings) {
        const text = engineWarningText(tr, probe, { ...warning, params: sentinel(warning.params) });
        for (const digits of [...leftover(text.title, warning.params), ...leftover(text.message, warning.params)]) if (!allowed.has(digits)) leaks.add(`${warning.code}: ${digits}`);
      }
      for (const metric of analysis.metrics) {
        const text = engineMetricText(tr, probe, { ...metric, detailParams: sentinel(metric.detailParams) });
        for (const digits of leftover(text.detail, metric.detailParams)) if (!allowed.has(digits)) leaks.add(`${metric.detailCode}: ${digits}`);
      }
    }
    expect([...leaks]).toEqual([]);
  });

  it("3b: yuvarlama, uyarının söylediği farkı ya da sıfırdan büyük değeri gizlemez", () => {
    expect([liters.number(1200), liters.cycles(4), liters.length(13.5)]).toEqual(["1.200", "4,0", "13,5 cm"]);
    expect([liters.measurement(0.25), liters.measurement(0.012345, 4), liters.measurement(0), liters.measurement(0.0001)]).toEqual(["0,25", "0,0123", "0", "0,0001"]);
    expect([liters.measurement(0.2004, 3, 0.2), liters.measurement(0.2, 3, 0.2004)]).toEqual(["0,2004", "0,2"]);
    expect([liters.volume(600.01, 600), liters.volume(600, 600.01), liters.volume(600, 600)]).toEqual(["600,01 L", "600 L", "600 L"]);
    expect([gallons.volume(600.01, 600), gallons.volume(600, 600.01), gallons.volume(0.1), gallons.volume(0)]).toEqual(["158,51 gal", "158,5 gal", "0,03 gal", "0 gal"]);
    expect(engineWarningText(tr, liters, warningOf(scenario("üretici önerisinin hemen üstünde"), "filterOverManufacturer")).message).toMatch(
      /^Akvaryumun net hacmi \(600,01 L\), filtrenin üreticisinin önerdiği en büyük hacmin \(600 L\) üstünde\./,
    );
    const water = scenario("sınırı çok az aşan nitrit ve çok düşük amonyak");
    expect(engineWarningText(tr, liters, warningOf(water, "nitriteHigh")).message).toMatch(/^Nitrit 0,2004 ppm; güvenli üst sınır 0,2 ppm\./);
    expect(engineWarningText(tr, liters, warningOf(water, "ammoniaDetected")).message).toMatch(/^Toplam amonyak 0,0001 ppm\./);
    // Altı ondalık yetmeyince anlamlı basamak artırılır: farklı iki değer hiçbir zaman aynı, sıfırdan büyük değer hiçbir zaman "0" yazılmaz.
    expect([liters.measurement(1e-7), liters.measurement(0.2000004, 3, 0.2), liters.measurement(0.2, 3, 0.2000004)]).toEqual(["0,0000001", "0,2000004", "0,2"]);
    expect([liters.volume(600.0000001, 600), liters.volume(600, 600.0000001)]).toEqual(["600,0000001 L", "600 L"]);
    expect(gallons.volume(600.0000001, 600)).not.toBe(gallons.volume(600, 600.0000001));
    const tiny = scenario("altı ondalıkta bile ayırt edilmeyen değerler");
    expect(engineWarningText(tr, liters, warningOf(tiny, "nitriteHigh")).message).toMatch(/^Nitrit 0,2000004 ppm; güvenli üst sınır 0,2 ppm\./);
    expect(engineWarningText(tr, liters, warningOf(tiny, "ammoniaDetected")).message).toMatch(/^Toplam amonyak 0,0000001 ppm\./);
    expect(engineWarningText(tr, liters, warningOf(tiny, "filterOverManufacturer")).message).toMatch(/^Akvaryumun net hacmi \(600,0000001 L\), filtrenin üreticisinin önerdiği en büyük hacmin \(600 L\) üstünde\./);
    // Kalıptaki sabit sınırlar da değerle karşılaştırılır; sabitler motorunkilerle aynıdır.
    expect([MARINE_NITRATE_LIMIT_PPM, TAP_WATER_NITRATE_LIMIT_PPM, NITRATE_ABOVE_TAP_LIMIT_PPM]).toEqual([MARINE_NITRATE_LIMIT, TAP_WATER_NITRATE_LIMIT, NITRATE_ABOVE_TAP_LIMIT]);
    expect([MARINE_SPECIFIC_GRAVITY_SAFE_MIN, MARINE_SPECIFIC_GRAVITY_SAFE_MAX]).toEqual([...MARINE_SPECIFIC_GRAVITY_SAFE]);
    expect(engineWarningText(tr, liters, warningOf(scenario("deniz akvaryumunda sınırı çok az aşan nitrat"), "nitrateTooHighSaltwater")).message).toMatch(
      /^Nitrat 100,0004 ppm; deniz akvaryumu için üst sınır 100 ppm\./,
    );
    expect(engineWarningText(tr, liters, warningOf(scenario("tatlı suda tehlike sınırını çok az aşan nitrat"), "nitrateTooHigh")).message).toMatch(/^Nitrat 100,0004 ppm\. /);
    expect(engineWarningText(tr, liters, warningOf(scenario("tatlı suda uyarı sınırını çok az aşan nitrat"), "nitrateHigh")).message).toMatch(/^Nitrat 50,0004 ppm\. /);
  });

  it("1.17.0 (karar 0042): özgül ağırlık ölçümü aştığı sınırla aynı görünmez (üç dil)", () => {
    // Kesin tehlikede aşılan kesin tehlike sınırı (1,0159 "1,016" yazılırsa sarı bandın sınırı sanılır), sarıda hedefin aşılan ucu
    // (1,0251 "1,025" yazılırsa hedefin içi sanılır) karşılaştırılır. Üç ondalıklı ölçüm olduğu gibi yazılır.
    expect(MARINE_SPECIFIC_GRAVITY_DANGER_BOUNDS).toEqual(MARINE_SPECIFIC_GRAVITY_DANGER_LIMITS);
    const fishOnly = () => [animal("marine")];
    const reef = () => [animal("marine"), animal("snail", "snail")];
    const metricUnits = { temperature: "celsius", volume: "liters", dateFormat: "day-first" } as const;
    const formats: Array<[EngineMessages, EngineTextFormat]> = [[tr, liters], [en, engineTextFormat(createDisplayFormat("en", metricUnits))], [es, engineTextFormat(createDisplayFormat("es", metricUnits))]];
    /** Üç dilde ölçümün yazımı (TR, EN, ES), uyarının bulunduğu yerden alınır: Türkçe ve İspanyolca "ölçüm X.", İngilizce "reading X.". */
    const reading3 = (specificGravity: number, animals: Livestock[], code: string) => {
      const warning = warningOf(analyze(tank({ type: "saltwater" }), animals, [], reading({ specificGravity, ph: 8.1, kh: 9, nitrate: 10, temperature: 25 })), code);
      expect(warning, `${specificGravity} ${code}`).toBeDefined();
      return formats.map(([messages, format]) => /(?:ölçüm|reading|medición:) ([\d.,]+)\./.exec(engineWarningText(messages, format, warning).message)?.[1]);
    };
    const danger = "marineSpecificGravityDanger";
    const band = "marineSpecificGravity";
    // Kesin tehlike: yalnız balıkta 1,016'nın altı ve 1,027'nin üstü, omurgasızlıda 1,017'nin altı ve 1,027'nin üstü.
    expect(reading3(1.0159, fishOnly(), danger)).toEqual(["1,0159", "1.0159", "1.0159"]);
    expect(reading3(1.0271, fishOnly(), danger)).toEqual(["1,0271", "1.0271", "1.0271"]);
    expect(reading3(1.0169, reef(), danger)).toEqual(["1,0169", "1.0169", "1.0169"]);
    expect(reading3(1.0271, reef(), danger)).toEqual(["1,0271", "1.0271", "1.0271"]);
    expect(reading3(1.015, fishOnly(), danger)).toEqual(["1,015", "1.015", "1.015"]);
    expect(reading3(1.028, reef(), danger)).toEqual(["1,028", "1.028", "1.028"]);
    // Sarı: hedefin aşılan ucu.
    expect(reading3(1.0251, fishOnly(), band)).toEqual(["1,0251", "1.0251", "1.0251"]);
    expect(reading3(1.0169, fishOnly(), band)).toEqual(["1,0169", "1.0169", "1.0169"]);
    expect(reading3(1.0239, reef(), band)).toEqual(["1,0239", "1.0239", "1.0239"]);
    expect(reading3(1.0261, reef(), band)).toEqual(["1,0261", "1.0261", "1.0261"]);
    expect(reading3(1.016, fishOnly(), band)).toEqual(["1,016", "1.016", "1.016"]);
    expect(reading3(1.027, reef(), band)).toEqual(["1,027", "1.027", "1.027"]);
    // Bandın içindeki dört ondalıklı ölçüm sarıdır; aştığı hedef ucundan uzaksa üç ondalıkla yazılır.
    expect(reading3(1.0161, fishOnly(), band)).toEqual(["1,016", "1.016", "1.016"]);
    // Tam cümle (Türkçe); güvenli aralık sabitten.
    const full = warningOf(analyze(tank({ type: "saltwater" }), fishOnly(), [], reading({ specificGravity: 1.0159, ph: 8.1, temperature: 25 })), danger);
    expect(engineWarningText(tr, liters, full).message).toBe("Son ölçüm 1,0159. OATA'nın hiçbir ev akvaryumu hedefi bu değeri kapsamıyor (1,017–1,026). Tuzluluğu yavaşça hedefe getirin.");
    // 1.22.0 (karar 0048): özgül ağırlık sondaki sıfırı atmadan üç ondalıkla yazılır ("1,020", "1,02" değil); üç dilde.
    const high = warningOf(analyze(tank({ type: "saltwater" }), fishOnly(), [], reading({ specificGravity: 1.026, ph: 8.1, temperature: 25 })), band);
    expect(formats.map(([messages, format]) => engineWarningText(messages, format, high).message)).toEqual([
      "OATA'nın yalnız balıklı akvaryum hedefi 1,020–1,025 (1,017'ye kadar kabul edilebilir); son ölçüm 1,026.",
      "OATA's target for a fish-only aquarium is 1.020–1.025 (acceptable down to 1.017); latest reading 1.026.",
      "El objetivo de OATA para un acuario solo con peces es 1.020–1.025 (aceptable: 1.017 como mínimo); última medición: 1.026.",
    ]);
    const thirty = warningOf(analyze(tank({ type: "saltwater" }), fishOnly(), [], reading({ specificGravity: 1.03, ph: 8.1, temperature: 25 })), danger);
    expect(engineWarningText(tr, liters, thirty).message).toMatch(/^Son ölçüm 1,030\. /);
    expect(thirty.message).toMatch(/^Son ölçüm 1,030\. /);
    // Aşılan sınır: hedef ve yöne göre; bilinmeyen hedefte yok (yazım eskisi gibi).
    expect([
      marineSpecificGravityDangerBound("fishOnly", "low"), marineSpecificGravityDangerBound("fishOnly", "high"),
      marineSpecificGravityDangerBound("invertebrates", "low"), marineSpecificGravityDangerBound("invertebrates", "high"),
      marineSpecificGravityDangerBound("other", "high"),
    ]).toEqual([1.016, 1.027, 1.017, 1.027, undefined]);
  });

  it.each(["tr-engine.ts", "en-engine.ts", "es-engine.ts"])("3b: dil dosyasında sayı türündeki hiçbir değer metne biçimleyicisiz girmez (tip denetimi, bütün dallar; %s)", async (name) => {
    // Çalışma zamanı denetimleri yalnız açılan dalları görür; bu denetim TypeScript tip bilgisiyle dosyanın tamamını tarar ve izin
    // listesiyle çalışır. Sayı türündeki (ya da sayı içeren birleşik türdeki) her ifade yalnız şunlardan biri olabilir: biçimleyicinin
    // (`f.`) bağımsız değişkeni, karşılaştırmanın ya da koşulun parçası, dizi sırası, ad tanımı, sayı sabiti tanımı. Başka her kullanım
    // (şablon parçası, birleştirme, `String()`, `JSON.stringify`, `toString`, köşeli parantezli çağrı, dizi içinde `join`...) hatadır.
    const ts = (await import("typescript")).default;
    type Node = import("typescript").Node;
    const file = fileURLToPath(new URL(`../../../packages/localization/src/messages/${name}`, import.meta.url));
    const program = ts.createProgram([file], { strict: true, noEmit: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler });
    const checker = program.getTypeChecker();
    const source = program.getSourceFile(file)!;
    /** Değişkenleri okuyan yardımcılar (`p[key] as number` gibi); içleri taranmaz. */
    const readers = new Set(["num", "str", "list", "flag"]);
    const comparisons = new Set([
      ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken, ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsToken,
      ts.SyntaxKind.LessThanToken, ts.SyntaxKind.GreaterThanToken, ts.SyntaxKind.LessThanEqualsToken, ts.SyntaxKind.GreaterThanEqualsToken,
    ]);
    const numeric = (node: Node) => {
      const type = checker.getTypeAtLocation(node);
      return [type, ...(type.isUnion() ? type.types : [])].some((part) => (part.flags & (ts.TypeFlags.NumberLike | ts.TypeFlags.BigIntLike)) !== 0);
    };
    const allowed = (node: Node) => {
      const parent = node.parent;
      if (ts.isCallExpression(parent) && parent.arguments.some((argument) => argument === node)) {
        const callee = parent.expression;
        // `Boolean(n)` yalnız doğru/yanlış verir; İngilizce dosyadaki `plural(n, tekil, çoğul)` yalnız sözcüğü seçer. Sayı metne girmez.
        if (ts.isIdentifier(callee) && (callee.text === "Boolean" || callee.text === "plural")) return true;
        if (!ts.isPropertyAccessExpression(callee)) return false;
        if (ts.isIdentifier(callee.expression) && callee.expression.text === "f") return true;
        // Dizi kesme konumu (`names.slice(0, -1)`): sonuç yine dizidir, sayı metne girmez.
        return callee.name.text === "slice" && checker.typeToString(checker.getTypeAtLocation(callee.expression)).endsWith("[]");
      }
      if (ts.isConditionalExpression(parent) && parent.condition === node) return true;
      if ((ts.isIfStatement(parent) || ts.isWhileStatement(parent) || ts.isDoStatement(parent)) && parent.expression === node) return true;
      if (ts.isBinaryExpression(parent) && comparisons.has(parent.operatorToken.kind)) return true;
      if (ts.isPrefixUnaryExpression(parent) && parent.operator === ts.SyntaxKind.ExclamationToken) return true;
      if (ts.isElementAccessExpression(parent) && parent.argumentExpression === node) return true;
      if ((ts.isParameter(parent) || ts.isVariableDeclaration(parent) || ts.isBindingElement(parent)) && parent.name === node) return true;
      if (ts.isVariableDeclaration(parent) && parent.initializer === node && ts.isNumericLiteral(node)) return true;
      // Sabit sınırların içe ve dışa aktarımı (`engine-limits.ts`) metin değildir.
      if (ts.isImportSpecifier(parent) || ts.isExportSpecifier(parent)) return true;
      return false;
    };
    const problems: string[] = [];
    const visit = (node: Node) => {
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && readers.has(node.name.text)) return;
      // Yalnız en dıştaki sayı ifadesi değerlendirilir (`a - 1` içindeki `a` değil, `a - 1`); tip yazımları ifade değildir.
      if (ts.isExpression(node) && !ts.isPartOfTypeNode(node) && numeric(node) && !(ts.isExpression(node.parent) && numeric(node.parent)) && !allowed(node)) {
        problems.push(`${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}: ${node.getText()}`);
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
    expect(problems).toEqual([]);
  }, 30_000);

  it.each(["tr-engine.ts", "en-engine.ts", "es-engine.ts"])("3b: dil dosyası her değişkeni kendi türünün okuyucusuyla okur (sayıyı metin gibi okumak yasak; %s)", async (name) => {
    // Tip denetimi okuyucuların (`num`, `str`, `list`, `flag`) verdiği türe güvenir; sayı olan bir değişkeni `str` ile okumak onu
    // metin gibi gösterir. Motorun gerçekten gönderdiği türler fikstürden ve senaryolardan toplanır. Dil dosyası söz dizimi ağacıyla
    // taranır: okuyucuya yapılan her başvuru doğrudan bir çağrı olmalı (takma ad ya da değer olarak geçirme yok), çağrı `(p, "ad")`
    // biçiminde sabit bir adla yapılmalı, ad motorun gönderdiği değişkenlerden olmalı ve türü okuyucuyla aynı olmalıdır.
    const kinds = new Map<string, Set<string>>();
    for (const analysis of [...fixture.map(({ result }) => result), ...scenarios.map(([, analysis]) => analysis)]) {
      // 1.18.0 (karar 0043): "Değerlendirilemeyenler" tablosu da aynı dosyadadır; değişkenleri motorun `unevaluated` listesinden.
      for (const params of [...analysis.warnings.map((warning) => warning.params), ...analysis.metrics.map((metric) => metric.detailParams), ...(analysis.unevaluated ?? []).map((item) => item.params)]) {
        for (const [key, value] of Object.entries(params)) kinds.set(key, (kinds.get(key) ?? new Set<string>()).add(Array.isArray(value) ? "list" : typeof value));
      }
    }
    const expected: Record<string, string> = { num: "number", str: "string", list: "list", flag: "boolean" };
    const ts = (await import("typescript")).default;
    const file = fileURLToPath(new URL(`../../../packages/localization/src/messages/${name}`, import.meta.url));
    const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.ES2022, true);
    const problems: string[] = [];
    let reads = 0;
    const visit = (node: import("typescript").Node) => {
      if (ts.isIdentifier(node) && Object.hasOwn(expected, node.text)) {
        const reader = node.text;
        const parent = node.parent;
        const where = `${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}: ${parent.getText()}`;
        if (ts.isVariableDeclaration(parent) && parent.name === node) {
          // Okuyucunun kendi tanımı.
        } else if (!ts.isCallExpression(parent) || parent.expression !== node) {
          problems.push(`${where} (okuyucu doğrudan çağrılmalı)`);
        } else {
          reads++;
          const [params, key, ...rest] = parent.arguments;
          if (!params || !ts.isIdentifier(params) || params.text !== "p" || !key || !ts.isStringLiteral(key) || rest.length) problems.push(`${where} (çağrı (p, "ad") biçiminde olmalı)`);
          else if (!kinds.has(key.text)) problems.push(`${where} (motor bu değişkeni göndermiyor)`);
          else if ([...kinds.get(key.text)!].some((kind) => kind !== expected[reader])) problems.push(`${where} (motorda ${[...kinds.get(key.text)!].join("/")})`);
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
    expect(reads).toBeGreaterThan(40);
    expect(problems).toEqual([]);
  });

  it("3b: hacimler ayarlardaki birimle yazılır (galon)", () => {
    const big = scenario("1.000 litrenin üstünde küçük filtre");
    expect(engineWarningText(tr, gallons, warningOf(big, "filterTooSmallManufacturer")).message).toBe(
      "Akvaryumun net hacmi (317 gal), filtrenin üreticisinin önerdiği en büyük hacmin (158,5 gal) %50'den fazla üstünde. Akvaryuma uygun bir filtre ekleyin.",
    );
    expect(engineMetricText(tr, gallons, metricOf(big, "filter")).detail).toBe("Üretici önerisi en fazla 158,5 gal");
    expect(engineWarningText(tr, gallons, warningOf(scenario("buçuklu boyda çok küçük akvaryum"), "spaceSevere")).message).toMatch(/^Kayıtlı adet için minimum 10,6 gal ve 45 cm uzunluk/);
    // Galon tercihinde dil dosyasının yazdığı hiçbir hacim litre değildir (katalogdan gelen metin değişkenleri hariç).
    for (const [name, analysis] of scenarios) {
      for (const warning of analysis.warnings.filter((item) => item.code !== "husbandryCaution" && item.code !== "communityCaution" && item.code !== "tankLengthNote")) {
        expect(engineWarningText(tr, gallons, warning).message, `${name}: ${warning.code}`).not.toMatch(/\d L\b/);
      }
      for (const metric of analysis.metrics) expect(engineMetricText(tr, gallons, metric).detail, `${name}: ${metric.key}`).not.toMatch(/\d L\b/);
    }
  });

  /** Bir dil dosyasının her kodda biçimleyiciye yaptığı çağrılar (aşağıdaki iki test). */
  const formatCalls = (messages: EngineMessages) => {
    // Her yazımda biçimleyicinin hangi yöntemiyle, hangi değişkenin, kaç ondalıkla ve hangi sırayla yazıldığı kaydedilir. Yanlış yöntem
    // ya da ondalık (ör. su ölçümünü bir ondalıklı adet gibi yazmak, iki değerin ondalıklarını değiştirmek) değeri çoğu örnekte
    // değiştirmediği ve sınama biçimleyicisinin payı dil dosyasının seçtiği ondalıktan türediği için yukarıdaki karşılaştırmalardan kaçabilir.
    const used = new Map<string, Set<string>>();
    const original = new Map<string, Set<string>>();
    /** Bir yazımda biçimleyiciye yapılan çağrıları "yöntem(ondalık):değişken" olarak sırayla kaydeder. */
    const calls = (params: EngineTextParams, render: (format: EngineTextFormat) => unknown) => {
      const list: string[] = [];
      const note = (method: string, value: number) => {
        const keys = Object.entries(params).filter(([, param]) => param === value).map(([key]) => key);
        list.push(`${method}:${keys.length ? keys.join("/") : "sabit"}`);
        return "0";
      };
      render({
        number: (value) => note("number", value),
        cycles: (value) => note("cycles", value),
        measurement: (value, digits = 3) => note(`measurement(${digits})`, value),
        specificGravity: (value) => note("specificGravity", value),
        volume: (value) => note("volume", value),
        length: (value) => note("length", value),
        temperature: (value) => note("temperature", value),
        temperatureNumber: (value) => note("temperatureNumber", value),
      });
      return list;
    };
    const add = (map: Map<string, Set<string>>, code: string, list: string[]) => list.length && map.set(code, (map.get(code) ?? new Set<string>()).add(list.join(" ")));
    // Tablo için her sayı değişkenine ayrı bir değer verilir; böylece kaydedilen yöntem değişkenine kesin bağlanır ve tablo verideki
    // rastlantısal eşitliklere (ör. hazır kayıt = toplam kayıt) bağlı olmaz. Bu değerler sayıya bağlı dalları (`=== 1`, sıfır) değiştirdiği
    // için gerçek verideki çağrılar da kaydedilir ve tablodaki bir sıranın alt dizisi olmaları istenir.
    const record = (code: string, params: EngineTextParams, render: (params: EngineTextParams, format: EngineTextFormat) => unknown) => {
      let next = 0;
      const distinct = Object.fromEntries(Object.entries(params).map(([key, value]) => [key, typeof value === "number" ? 1000 + ++next * 1.25 : value]));
      add(used, code, calls(distinct, (format) => render(distinct, format)));
      add(original, code, calls(params, (format) => render(params, format)));
    };
    for (const analysis of [...fixture.map(({ result }) => result), ...scenarios.map(([, analysis]) => analysis)]) {
      for (const warning of analysis.warnings) record(`uyarı ${warning.code}`, warning.params, (params, format) => engineWarningText(messages, format, { ...warning, params }));
      for (const metric of analysis.metrics) record(`ölçüt ${metric.detailCode}`, metric.detailParams, (params, format) => engineMetricText(messages, format, { ...metric, detailParams: params }));
    }
    const methodsOf = (sequence: string) => sequence.split(" ").map((call) => call.slice(0, call.indexOf(":")));
    const isSubsequence = (small: string[], large: string[]) => {
      let index = 0;
      for (const item of large) if (item === small[index]) index++;
      return index === small.length;
    };
    const unexplained = [...original].flatMap(([code, sequences]) =>
      [...sequences].filter((sequence) => ![...(used.get(code) ?? [])].some((full) => isSubsequence(methodsOf(sequence), methodsOf(full)))).map((sequence) => `${code}: ${sequence}`),
    );
    const table = Object.fromEntries([...used].map(([code, sequences]) => [code, [...sequences].sort().join(" | ")]));
    return { unexplained, table };
  };

  it("3b: her kod sayısını doğru türde yazar (adet, çevrim/saat, su ölçümü, hacim, uzunluk, sıcaklık)", () => {
    const { unexplained, table } = formatCalls(tr);
    expect(unexplained).toEqual([]);
    expect(table).toEqual({
      "ölçüt estimatedOk": "number:watts",
      "ölçüt groupLow": "number:count",
      "ölçüt loadRatio": "number:percent",
      "ölçüt manufacturerMax": "volume:liters",
      "ölçüt mixedMax": "volume:liters",
      "ölçüt ratedTurnover": "cycles:turnover",
      "ölçüt recordsReady": "number:ready number:total number:userValue",
      "ölçüt spaceLimited": "number:count",
      "ölçüt spaceSevere": "number:count",
      "uyarı ammoniaDetected": "measurement(3):total",
      "uyarı ammoniaToxic": "measurement(4):free measurement(3):limit",
      "uyarı ammoniaWorstCase": "measurement(3):total measurement(3):limit",
      "uyarı coldwaterWithTropical": "temperatureNumber:min temperature:max",
      "uyarı conspecificMales": "number:count | number:count number:males",
      "uyarı conspecificSmallGroup": "number:groupFrom number:count",
      "uyarı cycleIncomplete": "measurement(3):ammonia | measurement(3):ammonia measurement(3):nitrite | measurement(3):nitrite",
      "uyarı filterCapacityLow": "volume:volume volume:liters",
      "uyarı filterFlowInsufficient": "cycles:turnover",
      "uyarı filterFlowLow": "cycles:turnover cycles:min",
      "uyarı filterOverManufacturer": "volume:volume volume:liters",
      "uyarı filterTooSmallManufacturer": "volume:volume volume:liters",
      "uyarı filterTooSmallMixed": "volume:volume volume:liters",
      "uyarı groupLow": "number:count number:min",
      "uyarı heaterMissing": "temperature:min",
      "uyarı marineKh": "measurement(3):min measurement(3):max measurement(2):value",
      "uyarı marineNitrate": "measurement(3):max measurement(2):value",
      "uyarı marinePh": "measurement(3):min measurement(3):max measurement(2):value",
      "uyarı marineSpecificGravity": "specificGravity:min specificGravity:max specificGravity:acceptableMin specificGravity:value | specificGravity:min specificGravity:max specificGravity:value",
      "uyarı marineSpecificGravityDanger": "specificGravity:value specificGravity:sabit specificGravity:sabit",
      "uyarı missingCapacity": "number:remaining",
      "uyarı nitrateHigh": "measurement(3):value measurement(3):sabit",
      "uyarı nitrateTooHigh": "measurement(3):value measurement(3):sabit measurement(3):sabit",
      "uyarı nitrateTooHighSaltwater": "measurement(3):value measurement(3):sabit",
      "uyarı nitriteDetected": "measurement(3):value",
      "uyarı nitriteHigh": "measurement(3):value measurement(3):limit",
      "uyarı salinityOutOfRange": "number:count",
      "uyarı smallFishPredation": "length:maxPrey",
      "uyarı spaceLimited": "volume:volume | volume:volume length:length",
      "uyarı spaceNarrow": "volume:volume length:length length:width length:size length:minWidth | volume:volume length:width length:size length:minWidth",
      "uyarı spaceTotal": "volume:total volume:aquariumVolume",
      "uyarı spaceTooSmall": "number:count volume:volume volume:aquariumVolume | number:count volume:volume volume:aquariumVolume length:length length:tankLength",
      "uyarı spaceSevere": "volume:volume length:length length:size length:minLength length:minDepth | volume:volume length:size length:minLength length:minDepth",
      "uyarı speciesPhOutOfRange": "measurement(2):value | measurement(2):value measurement(2):min measurement(2):max",
      "uyarı speciesTemperatureOutOfRange": "temperature:value | temperature:value temperatureNumber:min temperature:max",
      "uyarı strongFlow": "cycles:turnover",
      "uyarı temperatureRangeNarrow": "temperature:value",
      "uyarı unmatchedAnimals": "number:count",
      "uyarı unmatchedEquipment": "number:count",
      "uyarı unverifiedAnimals": "number:count",
      "uyarı unverifiedEquipment": "number:count",
    });
  });

  it.each([["İngilizce", en], ["İspanyolca", es]] as const)("5: %s dosya her sayıyı Türkçe dosyayla aynı yöntem ve ondalıkla yazar (cümle sırası farklı olabilir)", (_name, messages) => {
    const sorted = (table: Record<string, string>) =>
      Object.fromEntries(Object.entries(table).map(([code, sequences]) => [code, sequences.split(" | ").map((sequence) => sequence.split(" ").sort().join(" ")).sort().join(" | ")]));
    const other = formatCalls(messages);
    expect(other.unexplained).toEqual([]);
    expect(sorted(other.table)).toEqual(sorted(formatCalls(tr).table));
  });

  it("motor metinleri dil paketinin ana girişine bağlı değil (yalnız sağlık sayfasının paketine girer)", () => {
    for (const file of ["index.ts", "messages/tr.ts"]) {
      const source = readFileSync(fileURLToPath(new URL(`../../../packages/localization/src/${file}`, import.meta.url)), "utf8");
      expect(source, file).not.toMatch(/from "\.\/(?:messages\/)?(?:tr-)?engine"/);
    }
  });
});

describe("katalogdan gelen değişkenlerin çevirisi (karar 0021, 4. paket)", () => {
  // Katalogdan gelen Türkçe metin taşımayan metin değişkenleri: kaynak adları (özel ad), ekipman adı (marka ve model), dilden bağımsız
  // kodlar (akvaryum türü, deniz suyu profili ve yönü, geçersiz ölçüm alanları). Ekipmanın kapasite notu katalog metnidir (5. paket).
  // 1.19.0 (karar 0044): `group` birbirine karıştırılmayan türlerin dilden bağımsız grup kodudur (ör. "clownfish"); dil dosyası adını kendisi yazar.
  // 1.21.0 (karar 0046): `explicit` avın kaynakta nasıl yazıldığının dilden bağımsız kodudur ("named", "size").
  const notSpeciesCatalog = new Set(["source", "sources", "names", "aquariumType", "profile", "direction", "fields", "group", "explicit"]);
  const speciesCatalog = new Set<string>([...SPECIES_CATALOG_PARAMS, ...SPECIES_CATALOG_LIST_PARAMS, ...EQUIPMENT_NOTE_PARAMS]);
  const analyses = [...fixture.map(({ name, result }) => [name, result] as const), ...scenarios];

  it("uyarı ve ölçütlerdeki her metin değişkeni sınıflandırılmış: ya katalog metni ya da bilerek çevrilmeyen değer", () => {
    const seen = new Set<string>();
    for (const [, analysis] of analyses) {
      for (const params of [...analysis.warnings.map((warning) => warning.params), ...analysis.metrics.map((metric) => metric.detailParams)]) {
        for (const [key, value] of Object.entries(params)) if (typeof value === "string" || Array.isArray(value)) seen.add(key);
      }
    }
    expect([...seen].filter((key) => !speciesCatalog.has(key) && !notSpeciesCatalog.has(key))).toEqual([]);
    for (const key of speciesCatalog) expect(seen.has(key), key).toBe(true);
  });

  it("motor kaynağındaki her değişken de sınıflandırılmış: senaryolarda çalışmayan dallar dahil", async () => {
    // Fikstür ve senaryolar her dalı çalıştırmaz. Motorun kaynağında `params`/`detailParams` nesnelerinin, adı `...Params` ya da
    // `...Detail` ile biten değişkenlerin ve fonksiyonların içindeki her anahtar toplanır. Senaryolarda yalnız sayı ya da mantıksal
    // değerle görülen anahtarlar metin değildir; kalan her anahtar metin sınıflarından birinde olmalıdır.
    const valueOnly = new Set<string>();
    const text = new Set<string>();
    for (const [, analysis] of analyses) {
      for (const params of [...analysis.warnings.map((warning) => warning.params), ...analysis.metrics.map((metric) => metric.detailParams)]) {
        for (const [key, value] of Object.entries(params)) (typeof value === "string" || Array.isArray(value) ? text : valueOnly).add(key);
      }
    }
    const { keys: source, unresolved } = await engineParamKeys();
    expect(unresolved, "tarama motorun params biçimlerini çözebilmeli").toEqual([]);
    expect([...text, ...valueOnly].filter((key) => !source.has(key)), "kaynak taraması senaryolardaki her anahtarı bulmalı").toEqual([]);
    expect([...source].filter((key) => !speciesCatalog.has(key) && !notSpeciesCatalog.has(key) && !(valueOnly.has(key) && !text.has(key)))).toEqual([]);
  });

  it("Türkçe çevirmenle metin aynen kalır", () => {
    const format = formatFor("liters");
    const identity = catalogTranslator("tr");
    for (const [name, analysis] of analyses) {
      for (const warning of analysis.warnings) expect(engineWarningText(tr, format, warning, identity), name).toEqual(engineWarningText(tr, format, warning));
    }
  });

  it("yalnız katalog metinleri çevrilir; kaynak adları ve kodlar çevrilmez", () => {
    const mark = (text: string) => `«${text}»`;
    const translated = translateCatalogParams(
      { name: "Neon tetra", text: "Not", condition: "", source: "Seriously Fish", sources: ["Fishkeeper"], eaters: ["A", "B"], noteConditions: ["koşul"], aquariumType: "freshwater", count: 3 },
      mark,
    );
    expect(translated).toEqual({ name: "«Neon tetra»", text: "«Not»", condition: "", source: "Seriously Fish", sources: ["Fishkeeper"], eaters: ["«A»", "«B»"], noteConditions: ["«koşul»"], aquariumType: "freshwater", count: 3 });
    // Çevirisi olmayan ad katalogdaki adla kalır; çevirisi olmayan not ve koşul boş verilir (ürün sahibi kararı 2026-10-30).
    expect(translateCatalogParams({ name: "Ad", eaters: ["A"], text: "Not", condition: "Koşul", noteConditions: ["K"], noteNames: ["N"], note: "Kapasite notu", names: ["Marka Model"] }, () => undefined))
      .toEqual({ name: "Ad", eaters: ["A"], text: "", condition: "", noteConditions: [""], noteNames: ["N"], note: "", names: ["Marka Model"] });
    const nip = scenario("yüzgeç ısırma").warnings.find((warning) => warning.code === "finNip")!;
    const text = engineWarningText(tr, formatFor("liters"), nip, mark);
    expect(text.title).toContain(`«${nip.params.target}»`);
    expect(text.message).toContain(`«${nip.params.nipper}»`);
    expect(text.message).toContain(`Kaynak: ${nip.params.source}.`);
  });

  it("ekipmanın kapasite notu ekipman çevirmeninden geçer (7. paket); verilmemişse canlı çevirmeninden", () => {
    const species = (value: string) => `«${value}»`;
    const equipment = (value: string) => `[${value}]`;
    expect(translateCatalogParams({ name: "Ad", note: "Kapasite notu", names: ["Marka Model"] }, species, equipment)).toEqual({ name: "«Ad»", note: "[Kapasite notu]", names: ["Marka Model"] });
    expect(translateCatalogParams({ note: "Kapasite notu" }, species)).toEqual({ note: "«Kapasite notu»" });
    // Ekipman tablosu henüz yüklenmemişse not boş verilir, uyarı genel cümlesini yazar.
    expect(translateCatalogParams({ note: "Kapasite notu" }, species, () => undefined)).toEqual({ note: "" });
    const missing = scenario("notlu tek cihaz").warnings.find((warning) => warning.code === "missingCapacity")!;
    expect(engineWarningText(tr, formatFor("liters"), missing, species, equipment).message).toContain(`[${missing.params.note}]`);
    expect(engineWarningText(tr, formatFor("liters"), missing, species, () => undefined).message).not.toContain(String(missing.params.note));
  });
});

// Başka dilin motor metinleri (karar 0021, 5. paket ve İspanyolca paketi). İspanyolcada "ü" yalnız "güe/güi" içinde Türkçe harf sayılmaz
// (pingüino); boş not yerine yazılan genel cümle ve kaynağın notu etiketi dile göredir.
describe.each([
  { label: "İngilizce", locale: "en" as const, messages: en, turkish: /[çğıöşüÇĞİÖŞÜ]/, fallback: "not yet available in English", sourceNote: "Source note:" },
  { label: "İspanyolca", locale: "es" as const, messages: es, turkish: /[çğıöşÇĞİÖŞÜ]|ü(?![ei])/, fallback: "aún no está disponible en español", sourceNote: "Nota de la fuente:" },
])("$label motor metinleri", ({ locale, messages, turkish, fallback, sourceNote }) => {
  const english = engineTextFormat(createDisplayFormat(locale, { temperature: "fahrenheit", volume: "gallons", dateFormat: "month-first" }));
  const analyses = [...fixture.map(({ name, result }) => [name, result] as const), ...scenarios];
  const full = catalogTranslator(locale, localeBundle(locale)?.catalogSpecies);
  const none = catalogTranslator(locale, {});
  /** Boş kalan bir parçanın izleri: çift boşluk, noktalamadan önce boşluk, boş iki nokta ya da parantez, art arda nokta. */
  const broken = /\s{2}|\s[.,;:]|:\s*[.,;]|\(\s*\)|\.\.|^\s|\s$/;
  /**
   * Bilerek çevrilmeyen değişkenler: ekipman adları (marka ve model) ve çevirisi olmayan tür adı (katalogdaki adla kalır; senaryoların
   * uydurma türleri, ör. "Uzun yüzgeçli tür"). Katalogdaki her türün adının çevirisi olduğunu çeviri testi denetler.
   */
  const untranslated = (params: EngineTextParams) => [
    ...((params.names as string[] | undefined) ?? []),
    ...[...SPECIES_NAME_PARAMS, ...SPECIES_NAME_LIST_PARAMS].flatMap((key) => [params[key] ?? []].flat()).filter((value): value is string => typeof value === "string" && full(value) === undefined),
  ].filter(Boolean);

  it("her uyarı ve ölçüt seçili dilde; Türkçe yalnız bilerek çevrilmeyen ekipman adında ve çevirisi olmayan tür adında kalır", () => {
    for (const [name, analysis] of analyses) {
      for (const warning of analysis.warnings) {
        const { title, message } = engineWarningText(messages, english, warning, full);
        let rest = `${title}\n${message}`;
        for (const value of untranslated(warning.params)) rest = rest.split(value).join("");
        expect(rest, `${name}: ${warning.code}`).not.toMatch(turkish);
        expect(title.trim(), `${name}: ${warning.code}`).not.toBe("");
        for (const text of [title, message]) expect(text, `${name}: ${warning.code}`).not.toMatch(broken);
      }
      for (const metric of analysis.metrics) {
        const { label, detail } = engineMetricText(messages, english, metric);
        expect(`${label}\n${detail}`, `${name}: ${metric.key}`).not.toMatch(turkish);
        for (const text of [label, detail]) expect(text, `${name}: ${metric.key}`).not.toMatch(broken);
      }
    }
  });

  it("katalog çevirisi olmasa da cümleler eksiksiz: not ve koşul atlanır, gövdesi boş kalacak uyarı genel bir cümle yazar", () => {
    let withNote = 0;
    for (const [name, analysis] of analyses) {
      for (const warning of analysis.warnings) {
        const { title, message } = engineWarningText(messages, english, warning, none);
        expect(title.trim(), `${name}: ${warning.code}`).not.toBe("");
        expect(message.trim(), `${name}: ${warning.code}`).not.toBe("");
        for (const text of [title, message]) expect(text, `${name}: ${warning.code}`).not.toMatch(broken);
        expect(message, `${name}: ${warning.code}`).not.toMatch(new RegExp(`${sourceNote}\\s*(?:\\.|$)`));
        if (message.includes(fallback)) withNote++;
      }
    }
    // Bakım ve uyum notlarının çevirisi yoksa yerine genel cümle yazılır.
    expect(withNote).toBeGreaterThan(0);
  });
});

/**
 * Motor kaynağında uyarı ve ölçüt değişkenlerinin anahtarları: `params`/`detailParams` değerleri ve adı `...Params`/`...Detail` ile biten
 * tanımlar. Tarama yalnız bu biçimleri izler; `params` değerinde başka bir biçim (adı `...Params` olmayan değişkenin yayılması, yardımcı
 * fonksiyon çağrısı) `unresolved` listesine girer ve test onu reddeder: yeni biçim ya `...Params` adıyla yazılır ya da tarama genişletilir.
 * Adı `...Params`/`...Detail` olan nesneye sonradan eklenen alanlar da toplanır.
 */
async function engineParamKeys(): Promise<{ keys: Set<string>; unresolved: string[] }> {
  const ts = (await import("typescript")).default;
  type Node = import("typescript").Node;
  const source = ts.createSourceFile("index.ts", engineSource, ts.ScriptTarget.ES2022, true);
  const keys = new Set<string>();
  const unresolved: string[] = [];
  // `params`/`detailParams` adlı yerel değişken (`{ params }` kısa yazımı) de izlenen bir addır.
  const named = (node: Node) => ts.isIdentifier(node) && /(^params$|^detailParams$|Params$|Detail$)/.test(node.text);
  // `params` değeri ya da yayılan ifade: nesne, koşullu ifade, `...Params`/`...Detail` adlı değişken ya da çağrı, `filterDetail[2]`.
  const check = (node: Node): void => {
    if (ts.isParenthesizedExpression(node)) return check(node.expression);
    if (ts.isConditionalExpression(node)) return [node.whenTrue, node.whenFalse].forEach(check);
    if (ts.isObjectLiteralExpression(node)) {
      for (const property of node.properties) {
        if ((ts.isPropertyAssignment(property) || ts.isShorthandPropertyAssignment(property)) && (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))) keys.add(property.name.text);
        else if (ts.isSpreadAssignment(property)) check(property.expression);
        else unresolved.push(property.getText(source));
      }
      return;
    }
    if (named(node) || (ts.isCallExpression(node) && named(node.expression)) || (ts.isElementAccessExpression(node) && named(node.expression))) return;
    unresolved.push(node.getText(source));
  };
  const collect = (node: Node) => {
    if (ts.isObjectLiteralExpression(node)) check(node);
    else ts.forEachChild(node, collect);
  };
  const visit = (node: Node) => {
    if (ts.isPropertyAssignment(node) && ts.isIdentifier(node.name) && (node.name.text === "params" || node.name.text === "detailParams")) check(node.initializer);
    if (ts.isShorthandPropertyAssignment(node) && (node.name.text === "params" || node.name.text === "detailParams")) check(node.name);
    if (ts.isVariableDeclaration(node) && named(node.name) && node.initializer) collect(node.initializer);
    if (ts.isFunctionDeclaration(node) && node.name && named(node.name) && node.body) collect(node.body);
    // Sonradan eklenen alan (`spaceParams.extra = …`, `spaceParams["extra"] = …`) da anahtardır.
    if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken) {
      const target = node.left;
      if (ts.isPropertyAccessExpression(target) && named(target.expression)) keys.add(target.name.text);
      if (ts.isElementAccessExpression(target) && named(target.expression)) {
        if (ts.isStringLiteral(target.argumentExpression)) keys.add(target.argumentExpression.text);
        else unresolved.push(target.getText(source));
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return { keys, unresolved };
}

// Motor 1.20.0 (karar 0045): ikinci kademe değerden doğan alan uyarısının metni üç dilde değerin hobi kaynaklarına dayandığını söyler.
describe("ikinci kademe alan değerleri (karar 0045)", () => {
  const enLiters = engineTextFormat(createDisplayFormat("en", { temperature: "celsius", volume: "liters", dateFormat: "day-first" }));
  const esLiters = engineTextFormat(createDisplayFormat("es", { temperature: "celsius", volume: "liters", dateFormat: "day-first" }));
  const cases = [
    ["ikinci kademe hacim, gerekenin yarısından küçük", "spaceTooSmall"],
    ["ikinci kademe uzunluk, İsviçre sınırının altında", "spaceSevere"],
    ["ikinci kademe hacim, alan sınırda", "spaceLimited"],
    ["ikinci kademe uzunluk, akvaryum dar", "spaceNarrow"],
  ] as const;

  it.each(cases)("%s: sarı, `secondary` değişkeni ve üç dilde hobi kaynağı notu", (name, code) => {
    const warning = warningOf(scenario(name), code);
    expect(warning).toMatchObject({ level: "warning", params: { secondary: true } });
    expect(engineWarningText(tr, liters, warning).message).toMatch(/ Bu türün hacim ya da uzunluk değeri kabul ettiğimiz kaynaklarda yok; birkaç hobi kaynağının ortak değeridir\. Bu yüzden bu uyarı sonucu en fazla "Dikkat" yapar\.$/);
    expect(engineWarningText(en, enLiters, warning).message).toMatch(/ this is the shared value from several hobby sources, so this warning makes the result "Caution" at most\.$/);
    expect(engineWarningText(es, esLiters, warning).message).toMatch(/ es el valor común de varias fuentes de aficionados, por eso esta advertencia deja el resultado en "Atención" como máximo\.$/);
  });

  it("gerekenin yarısından küçük: 'tutulmamalı' yerine 'daha büyük akvaryum gerekir'", () => {
    const warning = warningOf(scenario("ikinci kademe hacim, gerekenin yarısından küçük"), "spaceTooSmall");
    expect(engineWarningText(tr, liters, warning).message).toMatch(/^Birkaç hobi kaynağına göre Hobi hacimli tür için kayıtlı 2 bireyle en az 40 L gerekir;.* Bu tür için daha büyük bir akvaryum gerekir\. /);
    expect(engineWarningText(en, enLiters, warning).message).toMatch(/^Several hobby sources say Hobi hacimli tür needs at least 40 L .* This species needs a bigger aquarium\. /);
    expect(engineWarningText(es, esLiters, warning).message).toMatch(/^Según varias fuentes de aficionados, Hobi hacimli tür necesita al menos 40 L .* Esta especie necesita un acuario más grande\. /);
    for (const messages of [tr, en, es]) expect(engineWarningText(messages, liters, warning).message).not.toMatch(/tutulmamalı|shouldn't be kept|no debe mantenerse/);
  });

  it("uzunluk ikinci kademedeyse uzunluk cümlesi de hobi kaynaklarını söyler (`lengthSecondary`)", () => {
    const warning = warningOf(scenario("ikinci kademe hacim, gerekenin yarısından küçük"), "spaceTooSmall");
    expect(warning.params).toMatchObject({ lengthShort: true });
    expect(warning.params.lengthSecondary).toBeUndefined();
    expect(engineWarningText(tr, liters, warning).message).toContain(" Kaynak en az 45 cm uzunluk da istiyor;");
    const lengthSecondary = warningOf(scenario("kabul edilen hacim yarısından küçük, ikinci kademe uzunluk da kısa"), "spaceTooSmall");
    expect(lengthSecondary).toMatchObject({ level: "danger", params: { lengthShort: true, lengthSecondary: true } });
    expect(lengthSecondary.params.secondary).toBeUndefined();
    expect(engineWarningText(tr, liters, lengthSecondary).message).toBe(lengthSecondary.message);
    expect(engineWarningText(tr, liters, lengthSecondary).message).toContain(" Birkaç hobi kaynağı en az 100 cm uzunluk da istiyor; akvaryumun uzunluğu 90 cm.");
    expect(engineWarningText(en, enLiters, lengthSecondary).message).toContain(" Several hobby sources also call for a length of at least 100 cm; the aquarium is 90 cm long.");
    expect(engineWarningText(es, esLiters, lengthSecondary).message).toContain(" Varias fuentes de aficionados también piden un largo de al menos 100 cm; el acuario mide 90 cm de largo.");
  });

  it("kabul edilen kaynağın değeriyle aynı uyarıların metni değişmez (not yok)", () => {
    for (const [name, code] of [["gerekenin yarısından küçük akvaryum, uzunluk da kısa", "spaceTooSmall"], ["buçuklu boyda çok küçük akvaryum", "spaceSevere"]] as const) {
      const warning = warningOf(scenario(name), code);
      expect(warning.params.secondary, name).toBeUndefined();
      expect(warning.level, name).toBe("danger");
      for (const [messages, format] of [[tr, liters], [en, enLiters], [es, esLiters]] as const) expect(engineWarningText(messages, format, warning).message).not.toMatch(/hobi|hobby|aficionados/);
    }
  });
});

describe("harici termostat metinleri: üç dilde çözüm ve tekil/çoğul", () => {
  for (const [locale, messages, title, suggestion, thermostatClaim, replacement, removal, claim] of [
    ["tr", tr, "Isıtıcıda sabit sıcaklık kontrolü yok", "Önerimiz", /termostatlı/i, "ya da yerine termostatlı bir ısıtıcı kullanın", ["cihazı harici bir termostata bağlayın ya da çıkarın.", "cihazları harici bir termostata bağlayın ya da çıkarın."], /kapatmaz|başka ısıtıcı|durmadan|fazla ısın|termostatlı ısıtıcı bu/],
    ["en", en, "Heater without constant temperature control", "We suggest", /with a thermostat/i, "or using a heater with a thermostat instead", ["or removing it.", "or removing them."], /Another heater|switch|nonstop|overheat|The heater with a thermostat/],
    ["es", es, "Calentador sin control de temperatura constante", "Te sugerimos", /con termostato/i, "usar en su lugar un calentador con termostato", ["o retirarlo.", "o retirarlos."], /otro calentador|apaga|sin parar|sobrecalent|El calentador con termostato/],
  ] as const) {
    // Cihaz ve model sayısı ayrıdır: aynı modelden iki cihaz tek adla ama çoğul yazılır.
    it.each([[1, 1], [2, 1], [2, 2]])(locale + ": %s cihaz, %s model; öneri yazılır, kaynağın yazmadığı iddia kurulmaz", (count, models) => {
      const names = ["Model A", "Model B"].slice(0, models);
      const source = warningOf(scenario("sabit sıcaklık kontrolü olmayan tek ısıtıcı"), "externalThermostatRequired");
      const alone = engineWarningText(messages, liters, { ...source, params: { names, count, alone: true } });
      const mixed = engineWarningText(messages, liters, { ...source, params: { names, count, alone: false } });
      // Başlık yalnız üreticinin yazdığını söyler; harici termostat yalnız gövdede öneridir.
      expect([alone.title, mixed.title]).toEqual([title, title]);
      expect(alone.message).toContain(suggestion);
      expect(mixed.message).toContain(suggestion);
      // Öbür ısıtıcının termostatı olduğu iddia edilmez.
      expect(mixed.message).not.toMatch(thermostatClaim);
      expect(alone.message).toContain(replacement);
      expect(mixed.message).toContain(removal[count - 1]);
      expect(alone.message + mixed.message).not.toMatch(claim);
      for (const name of names) {
        expect(alone.message).toContain(name);
        expect(mixed.message).toContain(name);
      }
      expect(alone.message + mixed.message).not.toMatch(/undefined|\[object Object\]/);
      const [states, suggests] = {
        tr: count === 1 ? ["üreticisi bu cihazda", "cihazı harici"] : [models === 1 ? "üreticisi bu cihazlarda" : "üreticileri bu cihazlarda", "cihazları harici"],
        en: count === 1 ? ["the manufacturer states that this device has", "connecting it to"] : [models === 1 ? "the manufacturer states that these devices have" : "the manufacturers state that these devices have", "connecting them to"],
        es: count === 1 ? ["el fabricante indica que este dispositivo no tiene", "conectarlo a"] : [models === 1 ? "el fabricante indica que estos dispositivos no tienen" : "los fabricantes indican que estos dispositivos no tienen", "conectarlos a"],
      }[locale];
      // Seçenek (karar 0051) önerinin ardından tek cümleyle söylenir; düğmenin sayfası dil dosyasındaki adıyla yazılır.
      const option = {
        tr: "Bağlıysa bunu Ekipmanlar sayfasında işaretleyin.",
        en: `If already connected, mark ${count === 1 ? "it" : "them"} on the Equipment page.`,
        es: count === 1 ? "Si ya está conectado, márcalo en la página Equipos." : "Si ya están conectados, márcalos en la página Equipos.",
      }[locale];
      expect(option).toContain(messagesFor(locale).navigation.items.equipment);
      for (const text of [alone, mixed]) {
        expect(text.message.endsWith(` ${option}`)).toBe(true);
        expect(text.message.indexOf(suggestion)).toBeLessThan(text.message.indexOf(option));
        expect(text.message).toContain(states);
        expect(text.message).toContain(suggests);
      }
    });
  }
});
