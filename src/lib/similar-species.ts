// "Benzer bakım isteyen türler" (2026-11-29): bir türe katalogdaki kaynaklı alanlardan hesaplanan en çok beş tür. Kaynak böyle bir benzerlik
// yazmaz; ekran bunu "Katalog verisinden hesaplandı; birlikte tutulabilir demek değildir." diye söyler. Uyumluluk hesabı değildir (o motorda ve
// "Bu akvaryuma ne uyar?" penceresindedir). Bu dosya veri içermez: katalog çağırandan gelir (tür kartı `import()` ile, herkese açık sayfa sunucuda).
import { DWARF_SHRIMP_MAX_CM, PREY_SIZE_RATIO } from "@aquamind/compatibility-engine/predation";
import type { SpeciesProfile } from "@/data/catalog-species";
import { isVerifiedSpeciesProfile } from "@/data/catalog-shared";
import type { BehaviorRecord } from "@/data/species-behavior";

/** Kaç tür gösterilir. */
export const SIMILAR_SPECIES_LIMIT = 5;
/** Yetişkin boy oranı sınırı: aday, türün boyunun yarısı ile iki katı arasında olmalı (sınırlar dahil). */
export const SIMILAR_SIZE_RATIO: readonly [number, number] = [0.5, 2];

/** Davranış kayıtları katalogdan ayrı dosyadadır; çağıran bu bakışı verir. Motorun okuduğu alanlarla aynı kaynaklı av/avcı ilişkisi burada eleme sayılır. */
export type SpeciesBehaviorLookup = (id: string) => BehaviorRecord[] | undefined;

/**
 * Motorun genel avcılık kuralı (packages/compatibility-engine, `PREY_SIZE_RATIO` = 0,4) avcının boyunun 0,4 katı ya da daha küçük türü av sayar. Boy
 * penceresi 0,5'ten başladığı için yalnız bu boy kuralı iki aday arasında doğmaz; ancak kaynak avı adıyla sayabilir ya da karides/salyangoz yeme
 * kaydı boydan bağımsız olabilir. Bu kaynaklı ilişkiler benzer tür listesinden elenir. Öbür uyarılar (yüzgeç ısırma, kendi türüne saldırganlık)
 * bir akvaryumun bütününe bağlıdır; bu liste onları değerlendirmez ve "birlikte tutulabilir" demez.
 */
const explicitRecord = (records: BehaviorRecord[] | undefined, flag: BehaviorRecord["flag"]) => records?.find((record) => record.flag === flag && record.confidence === "explicit");

/** Motorun küçük balık, karides ve salyangoz kurallarıyla aynı kaynaklı av/avcı ilişkisi (çelişkili kayıtlar sayılmaz). */
const isPredatorOf = (hunter: SpeciesProfile, prey: SpeciesProfile, behaviorFor: SpeciesBehaviorLookup) => {
  const records = behaviorFor(hunter.id);
  const notPiscivorous = explicitRecord(records, "notPiscivorous");
  if (prey.category === "fish") {
    const smallFish = explicitRecord(records, "eatsSmallFish");
    const maxPreyCm = smallFish ? smallFish.maxPreyCm : notPiscivorous?.maxPreyCm;
    if ((smallFish || maxPreyCm !== undefined) && (smallFish?.preyIds?.length ? smallFish.preyIds.includes(prey.id) : prey.adultSizeCm <= Math.min(hunter.adultSizeCm * PREY_SIZE_RATIO, maxPreyCm ?? Infinity))) return true;
  }
  const shrimp = explicitRecord(records, "eatsShrimp");
  if (shrimp && prey.category === "shrimp" && (!shrimp.smallShrimpOnly || prey.adultSizeCm <= DWARF_SHRIMP_MAX_CM)) return true;
  if (explicitRecord(records, "eatsSnails") && prey.category === "snail") return true;
  return Boolean(hunter.predatory && !notPiscivorous && prey.adultSizeCm <= hunter.adultSizeCm * PREY_SIZE_RATIO);
};
const waterKey = (profile: SpeciesProfile) => [...new Set(profile.waterTypes ?? ["freshwater"])].sort().join("+");
/** Bilimsel adın ilk sözcüğü (cins), küçük harfle; harf dışı bir şeyse (ör. "×" melez) cins yok sayılır. */
const genusOf = (profile: SpeciesProfile) => {
  const first = profile.scientificName.trim().split(/\s+/)[0]?.toLowerCase() ?? "";
  return /^[a-z]+$/.test(first) ? first : undefined;
};
/** Katalogdaki `group`; alan yoksa karides ve salyangozda kategori (katalogun `speciesGroup` kuralıyla aynı). "other" sınıflandırılmamış demektir, sayılmaz. */
const groupOf = (profile: SpeciesProfile) => {
  const group = profile.group ?? (profile.category === "shrimp" || profile.category === "snail" ? profile.category : undefined);
  return group === "other" ? undefined : group;
};
const scientificKey = (profile: SpeciesProfile) => profile.scientificName.trim().toLowerCase().replace(/\s+/g, " ");
/** İki aralığın ortak genişliği; ortak kısım yoksa (ya da yalnız uçları değiyorsa) `undefined`. */
const overlap = (a: readonly [number, number], b: readonly [number, number]) => {
  const width = Math.min(a[1], b[1]) - Math.max(a[0], b[0]);
  return width > 0 ? width : undefined;
};

export interface SimilarSpecies {
  profile: SpeciesProfile;
  /** `genus`: aynı cins; `group`: cins farklı, katalogdaki `group` alanı aynı. */
  match: "genus" | "group";
}

/**
 * Türün benzer bakım isteyen türleri, yakından uzağa en çok `SIMILAR_SPECIES_LIMIT` tane. Türü katalogda bulunmayan ya da doğrulanmamış kimlikte boş liste.
 *
 * Şartlar (hepsi katalogdaki kaynaklı alanlardan; biri tutmazsa aday elenir):
 * 1. Aday doğrulanmış kayıttır (kaynak ve tarih), türün kendisi değildir ve aynı bilimsel adı taşımaz (renk çeşidi aynı türdür).
 * 2. Aynı kategori (balık, karides, salyangoz...) ve aynı su türü takımı (`waterTypes` birebir aynı: yalnız tatlı su ile tatlı ve acı su ayrıdır).
 * 3. Aynı cins (bilimsel adın ilk sözcüğü) ya da aynı `group` alanı (alan yoksa karides ve salyangozda kategori). Grup "other" ise
 *    (sınıflandırılmamış) ya da yoksa yalnız cins sayılır.
 * 4. Sıcaklık aralıkları örtüşür (yalnız uçların değmesi yetmez). pH iki türde de varsa pH aralıkları da örtüşür; birinde yoksa (deniz canlıları)
 *    bu şart atlanır.
 * 5. Yetişkin boy türün boyunun yarısı ile iki katı arasındadır.
 * 6. İki yönden birinde kaynaklı av/avcı ilişkisi yoktur (küçük balık, karides, salyangoz ve genel avcı kuralları).
 *
 * Sıralama (önce gelen kural belirler; eşitlikte sonraki kurala geçilir):
 * a. Aynı cins, yalnız aynı gruptan önce gelir.
 * b. Boyu türe yakın olan önce (boy oranının logaritmasının mutlak değeri küçük olan: 2 kat büyük ile 2 kat küçük eşit uzaklıktadır).
 * c. Sıcaklık aralığının ortak kısmı geniş olan önce.
 * d. pH aralığının ortak kısmı geniş olan önce (pH karşılaştırılmadıysa 0).
 * e. Katalog kimliği alfabe sırasıyla (sonuç her çalışmada aynı).
 * Aynı bilimsel adı taşıyan birden çok aday varsa (renk çeşitleri) yalnız sıradaki ilki kalır.
 */
export function similarSpecies(id: string, catalog: readonly SpeciesProfile[], behaviorFor: SpeciesBehaviorLookup): SimilarSpecies[] {
  const target = catalog.find((profile) => profile.id === id);
  if (!target || !isVerifiedSpeciesProfile(target)) return [];
  const genus = genusOf(target);
  const group = groupOf(target);
  const water = waterKey(target);
  const scientific = scientificKey(target);
  const candidates: { profile: SpeciesProfile; match: SimilarSpecies["match"]; sizeDistance: number; temperature: number; ph: number }[] = [];
  for (const profile of catalog) {
    if (profile.id === target.id || !isVerifiedSpeciesProfile(profile) || scientificKey(profile) === scientific) continue;
    if (profile.category !== target.category || waterKey(profile) !== water) continue;
    const match = genus && genusOf(profile) === genus ? "genus" : group && groupOf(profile) === group ? "group" : undefined;
    if (!match) continue;
    const temperature = overlap(target.temperature, profile.temperature);
    if (temperature === undefined) continue;
    let ph = 0;
    if (target.ph && profile.ph) {
      const shared = overlap(target.ph, profile.ph);
      if (shared === undefined) continue;
      ph = shared;
    }
    const ratio = profile.adultSizeCm / target.adultSizeCm;
    if (!(ratio >= SIMILAR_SIZE_RATIO[0] && ratio <= SIMILAR_SIZE_RATIO[1])) continue;
    if (isPredatorOf(target, profile, behaviorFor) || isPredatorOf(profile, target, behaviorFor)) continue;
    candidates.push({ profile, match, sizeDistance: Math.abs(Math.log(ratio)), temperature, ph });
  }
  candidates.sort((a, b) =>
    (a.match === b.match ? 0 : a.match === "genus" ? -1 : 1)
    || a.sizeDistance - b.sizeDistance
    || b.temperature - a.temperature
    || b.ph - a.ph
    || (a.profile.id < b.profile.id ? -1 : a.profile.id > b.profile.id ? 1 : 0));
  const seen = new Set<string>();
  const result: SimilarSpecies[] = [];
  for (const candidate of candidates) {
    const key = scientificKey(candidate.profile);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({ profile: candidate.profile, match: candidate.match });
    if (result.length === SIMILAR_SPECIES_LIMIT) break;
  }
  return result;
}
