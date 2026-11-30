import { describe, expect, it } from "vitest";
import { speciesById, speciesCatalog, type SpeciesProfile } from "@/data/catalog-species";
import { speciesBehavior } from "@/data/species-behavior";
import { SIMILAR_SIZE_RATIO, SIMILAR_SPECIES_LIMIT, similarSpecies } from "@/lib/similar-species";

// "Benzer bakım isteyen türler" (2026-11-29): katalog alanlarından hesaplanır, kaynak iddiası değildir. Sıralama kuralı src/lib/similar-species.ts'te.
const behaviorFor = (id: string) => speciesBehavior[id];
const ids = (id: string) => similarSpecies(id, speciesCatalog, behaviorFor).map((entry) => entry.profile.id);
const water = (profile: SpeciesProfile) => [...new Set(profile.waterTypes ?? ["freshwater"])].sort().join("+");
const shares = (a: readonly [number, number], b: readonly [number, number]) => Math.min(a[1], b[1]) > Math.max(a[0], b[0]);

describe("benzer bakım isteyen türler", () => {
  it("bilinen türlerde sonuç her çalışmada aynı: önce aynı cins, sonra aynı grup", () => {
    expect(ids("neon-tetra")).toEqual(["cardinal-tetra", "green-neon-tetra", "yellow-phantom-tetra", "coral-red-pencilfish", "purple-pencilfish"]);
    expect(ids("corydoras-panda")).toEqual(["metae-cory", "true-julii-cory", "skunk-cory", "adolfos-cory", "highfin-spotted-cory-cw027"]);
    expect(ids("ocellaris-clownfish")).toEqual(["percula-clownfish", "pink-skunk-clownfish", "saddleback-clownfish", "tomato-clownfish", "maroon-clownfish"]);
    expect(similarSpecies("neon-tetra", speciesCatalog, behaviorFor).map((entry) => entry.match)).toEqual(["genus", "genus", "group", "group", "group"]);
    expect(ids("neon-tetra")).toEqual(ids("neon-tetra"));
  });

  it("kaynaklı av/avcı ilişkisi iki yönde de benzer tür listesinden elenir", () => {
    expect(ids("assassin-snail")).not.toContain("malaysian-trumpet-snail");
    expect(ids("malaysian-trumpet-snail")).not.toContain("assassin-snail");
    expect(speciesCatalog.filter((profile) => ids(profile.id).includes("assassin-snail"))).toEqual([]);
  });

  it("tuzlu su türü tatlı su türü döndürmez, tatlı su türü tuzlu su türü döndürmez", () => {
    for (const profile of speciesCatalog) {
      const result = similarSpecies(profile.id, speciesCatalog, behaviorFor);
      for (const { profile: other } of result) expect(water(other), `${profile.id} → ${other.id}`).toBe(water(profile));
    }
    expect(similarSpecies("ocellaris-clownfish", speciesCatalog, behaviorFor).every(({ profile }) => (profile.waterTypes ?? []).join() === "saltwater")).toBe(true);
  });

  it("tür kendini ve aynı bilimsel adlı kaydı döndürmez; en çok beş tür; her sonuç şartları tutar", () => {
    for (const profile of speciesCatalog) {
      const result = similarSpecies(profile.id, speciesCatalog, behaviorFor);
      expect(result.length).toBeLessThanOrEqual(SIMILAR_SPECIES_LIMIT);
      expect(new Set(result.map((entry) => entry.profile.scientificName.toLowerCase())).size, profile.id).toBe(result.length);
      for (const { profile: other, match } of result) {
        const label = `${profile.id} → ${other.id}`;
        expect(other.id, label).not.toBe(profile.id);
        expect(other.scientificName.toLowerCase(), label).not.toBe(profile.scientificName.toLowerCase());
        expect(other.category, label).toBe(profile.category);
        expect(shares(profile.temperature, other.temperature), `${label} sıcaklık`).toBe(true);
        if (profile.ph && other.ph) expect(shares(profile.ph, other.ph), `${label} pH`).toBe(true);
        const ratio = other.adultSizeCm / profile.adultSizeCm;
        expect(ratio >= SIMILAR_SIZE_RATIO[0] && ratio <= SIMILAR_SIZE_RATIO[1], `${label} boy`).toBe(true);
        if (match === "genus") expect(other.scientificName.split(" ")[0].toLowerCase(), label).toBe(profile.scientificName.split(" ")[0].toLowerCase());
        expect(Boolean(other.sourceUrl && other.verifiedAt), `${label} doğrulanmış`).toBe(true);
      }
    }
  });

  it("katalogda olmayan kimlik boş liste verir; grup 'other' tek başına eşleşme sayılmaz", () => {
    expect(similarSpecies("yok-boyle-bir-tur", speciesCatalog, behaviorFor)).toEqual([]);
    const base = speciesById("neon-tetra")!;
    const a: SpeciesProfile = { ...base, id: "a", scientificName: "Alpha one", group: "other" };
    const b: SpeciesProfile = { ...base, id: "b", scientificName: "Beta two", group: "other" };
    const c: SpeciesProfile = { ...base, id: "c", scientificName: "Alpha three", group: "other" };
    expect(similarSpecies("a", [a, b, c], behaviorFor).map((entry) => entry.profile.id)).toEqual(["c"]);
  });

  it("sıralama: aynı cins önce, sonra boy yakınlığı, sonra sıcaklık örtüşmesi, sonra kimlik", () => {
    const base = speciesById("neon-tetra")!;
    const make = (id: string, scientificName: string, extra: Partial<SpeciesProfile> = {}): SpeciesProfile => ({ ...base, id, scientificName, group: "tetra", adultSizeCm: 4, temperature: [22, 26], ph: [6, 7], ...extra });
    const target = make("t", "Genus target");
    const list = [
      target,
      make("g-far", "Genus far", { adultSizeCm: 7 }),
      make("x-near", "Other near", { adultSizeCm: 4 }),
      make("x-wide", "Other wide", { adultSizeCm: 5, temperature: [22, 26] }),
      make("x-narrow", "Other narrow", { adultSizeCm: 5, temperature: [25, 27] }),
      make("x-tie-b", "Other tieb", { adultSizeCm: 3, temperature: [20, 30] }),
      make("x-cold", "Other cold", { temperature: [10, 22] }),
      make("x-salt", "Other salt", { waterTypes: ["saltwater"] }),
      make("x-big", "Other big", { adultSizeCm: 9 }),
    ];
    expect(similarSpecies("t", list, behaviorFor).map((entry) => entry.profile.id)).toEqual(["g-far", "x-near", "x-wide", "x-narrow", "x-tie-b"]);
  });
});
