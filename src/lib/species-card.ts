// Tür kartı (veri sprinti F, 2026-11-14): katalog değerleri, davranış özeti, bakım bilgisi ve kaynaklar. Bu dosya veri içermez; kayıtlar
// çağırandan gelir (kart penceresi davranış ve bakım dosyalarını gerektiğinde `import()` ile yükler, src/components/species-card.tsx).
// Olmayan alan gösterilmez: kaynakta yazmayan değer için satır kurulmaz, "bilinmiyor" diye boş satır da yazılmaz.
import type { SpeciesProfile } from "@/data/catalog-species";
import type { BehaviorFlag, BehaviorRecord } from "@/data/species-behavior";
import type { SpeciesCare } from "@/data/species-care";

/**
 * Davranış özetinin bir satırı. `kind` dil dosyasındaki metnin anahtarıdır (`t.livestock.card.behavior[kind]`). `condition` kaynağın Türkçe
 * notudur (katalog çevirmeninden geçer; çevirisi yoksa ekran göstermez). `conflict`: kaynaklar çelişiyor, motor bunu uyarıya çevirmez.
 */
export type BehaviorLineKind = Exclude<BehaviorFlag, "conspecificAggression"> | "eatsShrimpSmall" | "conspecificMales" | "conspecificAll" | "predatory" | "speciesOnly";
/** `secondaryUrls` (karar 0045): kayıt ikinci kademedir (çapraz kontrollü hobi kaynakları); ekran kaynağın yanında kısa bilgi ve bu adresleri gösterir. */
export interface BehaviorLine { kind: BehaviorLineKind; conflict: boolean; condition?: string; source?: string; sourceUrl?: string; secondaryUrls?: string[] }

/** Ekrandaki sıra: önce risk anlatanlar, sonra güven verenler, en sonda "barışçıl". */
const FLAG_ORDER: BehaviorFlag[] = ["eatsSmallFish", "conspecificAggression", "finNipper", "finNipTarget", "eatsShrimp", "eatsSnails", "notPiscivorous", "shrimpSafe", "peaceful"];

/**
 * Davranış özeti. Her davranış bir kez yazılır: açık kayıt varsa o, yoksa çelişkili kayıt (motorun seçtiği kayıtla aynı, src/lib/health-analysis-core.ts).
 * Katalogdaki "avcı" ve "tür akvaryumu" işaretleri de satırdır; kaynak türün asıl avcı olmadığını açıkça yazıyorsa "avcı" satırı çıkmaz (motor
 * da bu durumda işareti kaldırır). Avcı türün açık "küçük balıkları yer" kaydı ayrı satır olmaz; koşulu ve kaynağı "avcı" satırına geçer. Hiç satır yoksa `unknown` doğrudur: ekran "Kaynaklar uyumunu yazmıyor" der. Tank arkadaşı notu
 * (`communityCaution`) ayrı gösterilir ve tek başına türü "davranışı bilinen" yapmaz; "Kaynaklar uyumunu yazmıyor" yalnız davranış kaydı da işaret de
 * not da yoksa yazılır.
 */
export function behaviorSummary(profile: SpeciesProfile, records: readonly BehaviorRecord[] | undefined): { lines: BehaviorLine[]; unknown: boolean } {
  const list = records ?? [];
  const pick = (flag: BehaviorFlag) => list.find((record) => record.flag === flag && record.confidence === "explicit") ?? list.find((record) => record.flag === flag);
  const notPiscivorous = list.some((record) => record.flag === "notPiscivorous" && record.confidence === "explicit");
  const lines: BehaviorLine[] = [];
  if (profile.speciesOnly) lines.push({ kind: "speciesOnly", conflict: false });
  const details = (record: BehaviorRecord) => ({ ...(record.condition ? { condition: record.condition } : {}), source: record.source, sourceUrl: record.sourceUrl,
    ...(record.tier === "secondary" ? { secondaryUrls: [record.sourceUrl, ...record.additionalSourceUrls] } : {}) });
  // Avcı türde kaynağın açık "küçük balıkları yer" kaydı aynı riski anlatır: iki satır yerine tek "Avcı tür" satırı, kaydın koşulu (ör. boy sınırı)
  // ve kaynağıyla. Çelişkili kayıt ayrı satır kalır ("Kaynaklar çelişiyor" katalog işaretine yapıştırılmaz).
  const predatoryLine = Boolean(profile.predatory && !notPiscivorous);
  const smallFish = predatoryLine ? pick("eatsSmallFish") : undefined;
  const mergedPredator = smallFish?.confidence === "explicit" ? smallFish : undefined;
  if (predatoryLine) lines.push({ kind: "predatory", conflict: false, ...(mergedPredator ? details(mergedPredator) : {}) });
  for (const flag of FLAG_ORDER) {
    const record = pick(flag);
    if (!record || record === mergedPredator) continue;
    if (flag === "conspecificAggression" && !record.value) continue;
    const kind: BehaviorLineKind = flag === "conspecificAggression" ? (record.value === "all" ? "conspecificAll" : "conspecificMales")
      : flag === "eatsShrimp" && record.smallShrimpOnly ? "eatsShrimpSmall" : flag as BehaviorLineKind;
    lines.push({ kind, conflict: record.confidence === "conflict", ...details(record) });
  }
  return { lines, unknown: lines.length === 0 && !profile.communityCaution };
}

/** Kabul edilen kaynakların görünen adları (docs/DATA_SOURCES.md); listede olmayan adres alan adıyla yazılır. */
const SOURCE_NAMES: ReadonlyArray<[RegExp, string]> = [
  [/(^|\.)seriouslyfish\.com$/, "Seriously Fish"],
  [/(^|\.)fishkeeper\.co\.uk$/, "Fishkeeper"],
  [/(^|\.)practicalfishkeeping\.co\.uk$/, "Practical Fishkeeping"],
  [/(^|\.)ornamentalfish\.org$/, "OATA"],
  [/(^|\.)fishbase\.(se|org|de|us|in)$/, "FishBase"],
  [/(^|\.)(fishi-pedia\.com|fishipedia\.(fr|it|es|de|com))$/, "Fishipedia"],
  [/(^|\.)wirbellose\.de$/, "wirbellose.de"],
  [/(^|\.)scotcat\.com$/, "ScotCat"],
  [/(^|\.)planetcatfish\.com$/, "PlanetCatfish"],
  [/(^|\.)rspca\.org\.uk$/, "RSPCA"],
];

export function sourceNameFromUrl(url: string): string {
  let host: string;
  try { host = new URL(url).hostname.toLowerCase(); } catch { return url; }
  return SOURCE_NAMES.find(([pattern]) => pattern.test(host))?.[1] ?? host.replace(/^www\./, "");
}

/**
 * Kartın kaynak listesi: katalog kaydının kaynakları (0045'ten beri ikinci kademe değerlerin hobi kaynakları dahil), davranış kayıtlarının ve bakım
 * bilgisinin kaynak sayfaları; her adres bir kez, ilk geçtiği
 * sırayla. `verifiedAt` en yeni doğrulama tarihidir (katalog, davranış ve bakım kayıtları arasında).
 */
export function cardSources(profile: SpeciesProfile, records: readonly BehaviorRecord[] | undefined, care: SpeciesCare | undefined): { sources: { name: string; url: string }[]; verifiedAt?: string } {
  const urls = [
    ...(profile.sourceUrl ? [profile.sourceUrl] : []), ...(profile.additionalSourceUrls ?? []), ...Object.values(profile.secondarySources ?? {}).flat(),
    ...(records ?? []).flatMap((record) => [record.sourceUrl, ...(record.additionalSourceUrls ?? [])]),
    ...Object.values(care?.sources ?? {}), ...(care?.confusedWith ?? []).map((entry) => entry.sourceUrl),
  ].filter((url): url is string => typeof url === "string" && /^https:\/\//.test(url));
  const dates = [profile.verifiedAt, ...(records ?? []).map((record) => record.verifiedAt), care?.verifiedAt].filter((date): date is string => typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date));
  return {
    sources: [...new Set(urls)].map((url) => ({ name: sourceNameFromUrl(url), url })),
    ...(dates.length ? { verifiedAt: dates.reduce((latest, date) => (date > latest ? date : latest)) } : {}),
  };
}

/** Bakım bilgisinin metin alanları; ekran sırası budur. */
export const CARE_TEXT_FIELDS = ["diet", "sexing", "breeding"] as const;
/** Kartta gösterilecek bakım bilgisi var mı? (Olmayan bölüm çizilmez.) */
export const hasCareInfo = (care: SpeciesCare | undefined): care is SpeciesCare => Boolean(care && (CARE_TEXT_FIELDS.some((field) => care[field]) || care.lifespan || care.difficulty || care.swimLevels?.length || care.hardnessDgh || care.confusedWith?.length));

/**
 * "Dikkat isteyen noktalar" (2026-11-29): kaynakta zorluk bilgisi olmayan türde, katalogdaki kaynaklı alanlardan çıkan olgular. Not ya da puan
 * değildir, bir zorluk derecesine çevrilmez; ekran altına "Katalog verisinden çıkarıldı; bir zorluk notu değildir." yazar. Eşikler yalnız burada
 * tutulur (ürün sahibine gösterilecek, değişirse yalnız bu sabit değişir).
 */
export const ATTENTION_THRESHOLDS = {
  /** En az akvaryum hacmi bu değer ya da üstündeyse (litre). */
  largeVolumeL: 300,
  /** En az grup bu sayı ya da üstündeyse. */
  largeGroup: 6,
  /** Sıcaklık aralığının genişliği bu değer ya da altındaysa (°C). */
  narrowTemperatureC: 3,
  /** pH aralığının genişliği bu değer ya da altındaysa. */
  narrowPh: 0.5,
} as const;

export type AttentionPoint =
  | { kind: "saltwaterOnly" }
  | { kind: "noFreshwater"; saltwaterToo: boolean }
  | { kind: "largeVolume"; volumeL: number }
  | { kind: "speciesOnly" }
  | { kind: "conspecificAll" }
  | { kind: "predatory" }
  | { kind: "largeGroup"; count: number }
  | { kind: "narrowTemperature"; range: [number, number] }
  | { kind: "narrowPh"; range: [number, number] };

/**
 * Türün dikkat isteyen noktaları, ekran sırasıyla: su türü, hacim, tür akvaryumu, kendi türüne saldırganlık, avcılık, grup, sıcaklık, pH. Davranış
 * maddeleri davranış özetiyle aynı kuraldan gelir (`behaviorSummary`: kaynak türün asıl avcı olmadığını yazıyorsa "avcı" çıkmaz; kaynakların
 * çeliştiği kayıt madde olmaz). Hiçbir alan eşiği geçmiyorsa boş liste.
 */
export function attentionPoints(profile: SpeciesProfile, records: readonly BehaviorRecord[] | undefined): AttentionPoint[] {
  const points: AttentionPoint[] = [];
  const water = new Set(profile.waterTypes ?? ["freshwater"]);
  if (water.size === 1 && water.has("saltwater")) points.push({ kind: "saltwaterOnly" });
  else if (!water.has("freshwater")) points.push({ kind: "noFreshwater", saltwaterToo: water.has("saltwater") });
  if (profile.minVolumeL >= ATTENTION_THRESHOLDS.largeVolumeL) points.push({ kind: "largeVolume", volumeL: profile.minVolumeL });
  const behavior = new Set(behaviorSummary(profile, records).lines.filter((line) => !line.conflict).map((line) => line.kind));
  if (behavior.has("speciesOnly")) points.push({ kind: "speciesOnly" });
  if (behavior.has("conspecificAll")) points.push({ kind: "conspecificAll" });
  if (behavior.has("predatory")) points.push({ kind: "predatory" });
  if (profile.minGroup >= ATTENTION_THRESHOLDS.largeGroup) points.push({ kind: "largeGroup", count: profile.minGroup });
  const [low, high] = profile.temperature;
  if (high - low <= ATTENTION_THRESHOLDS.narrowTemperatureC) points.push({ kind: "narrowTemperature", range: [low, high] });
  // Kayan nokta farkı (ör. 7,2 − 6,7) eşiği kaçırmasın diye onda bire yuvarlanır.
  if (profile.ph && Math.round((profile.ph[1] - profile.ph[0]) * 10) / 10 <= ATTENTION_THRESHOLDS.narrowPh) points.push({ kind: "narrowPh", range: [profile.ph[0], profile.ph[1]] });
  return points;
}

/** Kaynaklı bakım zorluğu: değer ve kaynağın adı/adresi. Kaynak adresi olmayan zorluk gösterilmez (veri testi her zorluğun adresini ister). */
export function sourcedDifficulty(care: SpeciesCare | undefined): { value: NonNullable<SpeciesCare["difficulty"]>; source: { name: string; url: string } } | undefined {
  const url = care?.sources.difficulty;
  return care?.difficulty && url ? { value: care.difficulty, source: { name: sourceNameFromUrl(url), url } } : undefined;
}

/** Kaynağın karıştırılabilir dediği türler, kaynak sayfasına göre kümelenmiş (her küme kendi kaynak bağlantısıyla yazılır); alan boşsa boş liste. */
export function confusedSpecies(care: SpeciesCare | undefined): { species: NonNullable<SpeciesCare["confusedWith"]>; source: { name: string; url: string } }[] {
  const groups = new Map<string, NonNullable<SpeciesCare["confusedWith"]>>();
  for (const entry of care?.confusedWith ?? []) groups.set(entry.sourceUrl, [...(groups.get(entry.sourceUrl) ?? []), entry]);
  return [...groups].map(([url, species]) => ({ species, source: { name: sourceNameFromUrl(url), url } }));
}
