import { describe, expect, it } from "vitest";
import type { Aquarium, Equipment, Livestock, WaterParameters } from "@aquamind/domain";
import { speciesById } from "@/data/catalog-species";
import { equipmentCatalog } from "@/data/catalog-equipment";
import { analyzeAquarium } from "@/lib/health-analysis";

// Karar 0048'in tekrarlanabilir gerçek katalog örneği. Kaynak değerleri test için değiştirilmez.
const tank: Aquarium = { id: "a", name: "Deniz", type: "saltwater", lengthCm: 100, widthCm: 50, heightCm: 50, netVolumeLiters: 200, setupDate: "2026-01-01" };
const animal = (catalogId: string, quantity: number): Livestock => {
  const profile = speciesById(catalogId)!;
  return { id: catalogId, aquariumId: tank.id, catalogId, commonName: profile.commonName, category: profile.category, quantity, addedAt: "2026-01-01" };
};
const device = (catalogId: string): Equipment => {
  const profile = equipmentCatalog.find((item) => item.id === catalogId)!;
  return { id: catalogId, aquariumId: tank.id, catalogId, category: profile.category, brand: profile.brand, model: profile.model, installedAt: "2026-01-01" };
};
const fish = [animal("ocellaris-clownfish", 2)];
const reef = [...fish, animal("cleaner-shrimp", 1)];
const equipment = [device("eheim-classic-250"), device("eheim-thermo-150")];
const base: WaterParameters = { id: "w", aquariumId: tank.id, measuredAt: "2026-11-29T10:00:00Z", temperature: 25, ph: 8.1, specificGravity: 1.025, kh: 9, ammonia: 0, nitrite: 0, nitrate: 10 };
const analyze = (animals: Livestock[], values: Partial<WaterParameters> = {}) => analyzeAquarium(tank, animals, equipment, { ...base, ...values });

describe("0048: gerçek katalogla sınırlar ve puan etkisi", () => {
  it.each([8.2, 8.25, 8.3, 8.31])("iki deniz profilinde pH %s", (ph) => {
    for (const animals of [fish, reef]) {
      const result = analyze(animals, { ph });
      expect([result.score, result.status]).toEqual(ph <= 8.3 ? [99, "good"] : [74, "warning"]);
      expect(result.warnings.some((item) => item.code === "marinePh")).toBe(ph > 8.3);
    }
  });

  it.each([
    [1.0159, "danger", "danger"], [1.016, "warning", "danger"],
    [1.017, "ok", "warning"], [1.020, "ok", "warning"],
    [1.024, "ok", "ok"], [1.025, "ok", "ok"],
    [1.026, "warning", "ok"], [1.027, "warning", "warning"], [1.0271, "danger", "danger"],
  ] as const)("SG %s: FOWLR %s, resif %s", (specificGravity, fishStatus, reefStatus) => {
    for (const [animals, expected] of [[fish, fishStatus], [reef, reefStatus]] as const) {
      const result = analyze(animals, { specificGravity });
      expect(result.marineWater!.rows.find((item) => item.parameter === "specificGravity")!.status).toBe(expected);
      expect(result.status).toBe(expected === "ok" ? "good" : expected);
      if (expected === "ok") expect(result.score).toBe(99);
      else expect(result.score).toBeLessThanOrEqual(expected === "danger" ? 49 : 74);
    }
  });

  it.each([
    ["calcium", 0], ["calcium", 379], ["calcium", 380], ["calcium", 450], ["calcium", 451], ["calcium", 1000],
    ["magnesium", 0], ["magnesium", 1249], ["magnesium", 1250], ["magnesium", 1350], ["magnesium", 1351], ["magnesium", 5000],
  ] as const)("%s %s: karidesli akvaryumda yalnız bilgi, yalnız balıkta satır yok", (parameter, value) => {
    const result = analyze(reef, { [parameter]: value });
    expect([result.score, result.status]).toEqual([99, "good"]);
    expect(result.warnings).toEqual(analyze(reef).warnings);
    expect(result.metrics).toEqual(analyze(reef).metrics);
    expect(result.marineWater!.rows.find((item) => item.parameter === parameter)).toMatchObject({ status: "info", value });
    expect(analyze(fish, { [parameter]: value })).toEqual(analyze(fish));
  });

  it("karar örnekleri: karidesli akvaryumda Ca 360 / Mg 1200 99 İyi ve uyarısız; yalnız balıkta KH", () => {
    const missing = analyze(reef);
    for (const values of [{ calcium: 360, magnesium: 1200 }, { calcium: 460, magnesium: 1400 }, { calcium: 420, magnesium: 1300 }]) {
      const measured = analyze(reef, values);
      expect([measured.score, measured.status]).toEqual([99, "good"]);
      expect(measured.warnings.filter((item) => item.code?.startsWith("marine"))).toEqual([]);
      expect(measured.metrics).toEqual(missing.metrics);
      expect(measured.warnings).toEqual(missing.warnings);
    }
    expect([missing.score, missing.status]).toEqual([99, "good"]);
    expect(analyze(fish, { specificGravity: 1.018 })).toMatchObject({ score: 99, status: "good" });
    for (const kh of [undefined, 3, 6, 8, 12, 15]) {
      const result = analyze(fish, { kh });
      expect([result.score, result.status]).toEqual([99, "good"]);
      expect(result.metrics).toEqual(analyze(fish).metrics);
      expect(result.warnings).toEqual(analyze(fish).warnings);
      expect(result.marineWater!.rows.find((item) => item.parameter === "kh")!.status).toBe("info");
    }
  });

  it("tatlı ve acı suda Ca/Mg değerlendirmeyi değiştirmez", () => {
    for (const type of ["freshwater", "brackish"] as const) {
      const aquarium = { ...tank, type };
      const animals = [animal(type === "freshwater" ? "neon-tetra" : "bumblebee-goby", 8)];
      const current = analyzeAquarium(aquarium, animals, equipment, base);
      expect(current.marineWater).toBeUndefined();
      expect(analyzeAquarium(aquarium, animals, equipment, { ...base, calcium: 379, magnesium: 1351 })).toEqual(current);
    }
  });
});
