import { describe, expect, it } from "vitest";
import type { Aquarium, Livestock, WaterParameters } from "@aquamind/domain";
import {
  ENGINE_VERSION, LIVESTOCK_RISK_WARNING_CODES, MARINE_SPECIFIC_GRAVITY_DANGER_LIMITS, MARINE_SPECIFIC_GRAVITY_SAFE, MARINE_TARGETS, RULESET_VERSION,
  assessMarineWater, createAnalyzer, type KnowledgeResolver, type SpeciesProfileInput,
} from "../src";

// Motor 1.22.0, kural seti 1.19.0 (docs/DECISIONS/0048-deniz-suyu-hedefleri-2.md; ürün sahibinin onayı 2026-11-29): pH 8,0–8,3; omurgasızlıda
// kalsiyum 380–450 ve magnezyum 1250–1350 mg/L; yalnız balıkta KH 8–12 dKH bilgi; yalnız balıklı özgül ağırlık hedefi 1,020–1,025, 1,017–1,020
// kabul edilebilir. Stub kayıtlarla, sınır değerleri dahil.

const species: Record<string, SpeciesProfileInput> = {
  clown: { id: "clown", commonName: "Palyaço", waterTypes: ["saltwater"], adultSizeCm: 9, minVolumeL: 60, minTankLengthCm: 60, minGroup: 2, temperature: [23, 27], wasteFactor: 0.5 },
  shrimp: { id: "shrimp", commonName: "Temizlikçi karides", waterTypes: ["saltwater"], adultSizeCm: 5, minVolumeL: 40, minGroup: 1, temperature: [23, 27], wasteFactor: 0.2 },
};
const resolver: KnowledgeResolver = {
  speciesForLivestock: (item) => (item.catalogId ? species[item.catalogId] : undefined),
  profileForEquipment: () => undefined,
  isVerifiedSpeciesProfile: (profile) => profile !== undefined,
  isVerifiedEquipmentProfile: (profile) => profile !== undefined,
};
const analyze = createAnalyzer(resolver);
const tank: Aquarium = { id: "a", name: "Deniz", type: "saltwater", lengthCm: 100, widthCm: 40, heightCm: 50, netVolumeLiters: 160, setupDate: "2026-01-01" };
const animal = (catalogId: string, category: Livestock["category"], quantity = 1): Livestock => ({ id: `l-${catalogId}`, aquariumId: "a", catalogId, commonName: species[catalogId].commonName, category, quantity, addedAt: "2026-01-01" });
const reading = (values: Partial<WaterParameters>): WaterParameters => ({ id: "w", aquariumId: "a", measuredAt: "2026-11-29T10:00:00Z", ...values });
const fishOnly = [animal("clown", "fish", 2)];
const reef = [animal("clown", "fish", 2), animal("shrimp", "shrimp")];
const row = (animals: Livestock[], values: Partial<WaterParameters>, parameter: string) => assessMarineWater("saltwater", animals, reading(values))!.rows.find((item) => item.parameter === parameter)!;
const codes = (analysis: ReturnType<typeof analyze>) => analysis.warnings.map((warning) => warning.code);
const base = { temperature: 25, ammonia: 0, nitrite: 0 };

describe("deniz suyu hedefleri 2 (1.22.0, karar 0048)", () => {
  it("sürüm ve sabitler", () => {
    const atLeast = (version: string, minimum: string) => version.localeCompare(minimum, undefined, { numeric: true }) >= 0;
    expect(atLeast(ENGINE_VERSION, "1.22.0")).toBe(true);
    expect(atLeast(RULESET_VERSION, "1.19.0")).toBe(true);
    expect(MARINE_TARGETS.fishOnly).toMatchObject({ specificGravity: [1.02, 1.025], specificGravityAcceptableMin: 1.017, ph: [8.0, 8.3], khInfo: [8, 12] });
    expect(MARINE_TARGETS.invertebrates).toMatchObject({ specificGravity: [1.024, 1.026], ph: [8.0, 8.3], kh: [8, 12], calcium: [380, 450], magnesium: [1250, 1350] });
    // Değişmeyenler: güvenli aralık ve kesin tehlike sınırları.
    expect(MARINE_SPECIFIC_GRAVITY_SAFE).toEqual([1.017, 1.026]);
    expect(MARINE_SPECIFIC_GRAVITY_DANGER_LIMITS).toEqual({ fishOnly: [1.016, 1.027], invertebrates: [1.017, 1.027] });
  });

  it("yalnız balık, özgül ağırlık: 1,017 ve 1,019 kabul edilebilir (uyarı yok), 1,020 ve 1,025 hedefte, 1,026 sarı, 1,0169 sarı (bant), 1,0159 tehlike", () => {
    const sg = (specificGravity: number) => row(fishOnly, { specificGravity }, "specificGravity");
    expect(sg(1.017)).toMatchObject({ status: "ok", acceptable: true, min: 1.02, max: 1.025, acceptableMin: 1.017 });
    expect(sg(1.019)).toMatchObject({ status: "ok", acceptable: true });
    for (const value of [1.02, 1.025]) expect(sg(value).status).toBe("ok");
    for (const value of [1.02, 1.025]) expect(sg(value).acceptable).toBeUndefined();
    expect([sg(1.026).status, sg(1.0169).status, sg(1.016).status, sg(1.0159).status]).toEqual(["warning", "warning", "warning", "danger"]);
    // Ölçüm yokken de hedef ve kabul edilebilir uç yazılır; omurgasızlıda kabul edilebilir uç yok.
    expect(row(fishOnly, {}, "specificGravity")).toMatchObject({ status: "missing", min: 1.02, max: 1.025, acceptableMin: 1.017 });
    expect(row(reef, { specificGravity: 1.023 }, "specificGravity")).toMatchObject({ status: "warning" });
    expect(row(reef, { specificGravity: 1.023 }, "specificGravity").acceptableMin).toBeUndefined();
  });

  it("yalnız balık 1,018: puan ve hüküm 1.21.0'daki gibi (uyarı yok, su ölçütü tam)", () => {
    const analysis = analyze(tank, fishOnly, [], reading({ ...base, ph: 8.1, specificGravity: 1.018, nitrate: 10 }));
    expect(codes(analysis).filter((code) => code.startsWith("marine"))).toEqual([]);
    expect(analysis.metrics.find((metric) => metric.key === "water")!.score).toBe(100);
  });

  it("1,026 uyarısı hedefi ve kabul edilebilir ucu yazar", () => {
    const warning = analyze(tank, fishOnly, [], reading({ ...base, ph: 8.1, specificGravity: 1.026 })).warnings.find((item) => item.code === "marineSpecificGravity")!;
    expect(warning.message).toBe("OATA'nın yalnız balıklı akvaryum hedefi 1,020–1,025 (1,017'ye kadar kabul edilebilir); son ölçüm 1,026.");
    expect(warning.params).toEqual({ value: 1.026, min: 1.02, max: 1.025, acceptableMin: 1.017, profile: "fishOnly", direction: "high" });
  });

  it("pH: 8,2 ve 8,3 hedefte, 8,31 sarı; iki hedefte de", () => {
    for (const animals of [fishOnly, reef]) {
      expect([8.2, 8.3, 8.31].map((ph) => row(animals, { ph }, "ph").status)).toEqual(["ok", "ok", "warning"]);
    }
    const analysis = analyze(tank, fishOnly, [], reading({ ...base, ph: 8.31, specificGravity: 1.022 }));
    expect(analysis.warnings.find((item) => item.code === "marinePh")!.message).toBe("OATA'nın yalnız balıklı akvaryum hedefi pH 8–8,3; son ölçüm 8,31.");
  });

  it("omurgasızlı: kalsiyum 379 sarı, 380 ve 450 hedefte, 451 sarı; magnezyum 1249 sarı, 1250 ve 1350 hedefte, 1351 sarı", () => {
    expect([379, 380, 450, 451].map((calcium) => row(reef, { calcium }, "calcium").status)).toEqual(["warning", "ok", "ok", "warning"]);
    expect([1249, 1250, 1350, 1351].map((magnesium) => row(reef, { magnesium }, "magnesium").status)).toEqual(["warning", "ok", "ok", "warning"]);
    expect(row(reef, {}, "calcium")).toMatchObject({ status: "missing", min: 380, max: 450 });
    expect(row(reef, { magnesium: -1 }, "magnesium")).toMatchObject({ status: "missing", min: 1250, max: 1350 });
  });

  it("kalsiyum ve magnezyum uyarısı sarı, canlı riski sınıfında (genel en çok 74); ölçülmezse puana girmez", () => {
    for (const code of ["marineCalcium", "marineMagnesium"]) expect(LIVESTOCK_RISK_WARNING_CODES.has(code), code).toBe(true);
    const good = { ...base, ph: 8.1, specificGravity: 1.025, kh: 9, nitrate: 8 };
    const off = analyze(tank, reef, [], reading({ ...good, calcium: 360, magnesium: 1400 }));
    expect(off.warnings.filter((item) => item.code === "marineCalcium" || item.code === "marineMagnesium")).toEqual([
      { level: "warning", title: "Kalsiyum hedefin dışında", message: "Kaynakların (OATA, UF/IFAS, NOAA) omurgasızlı akvaryum hedefi kalsiyum 380–450 mg/L; son ölçüm 360 mg/L.", code: "marineCalcium",
        params: { value: 360, min: 380, max: 450, profile: "invertebrates", direction: "low" } },
      { level: "warning", title: "Magnezyum hedefin dışında", message: "Kaynakların (OATA, UF/IFAS, NOAA) omurgasızlı akvaryum hedefi magnezyum 1250–1350 mg/L; son ölçüm 1400 mg/L.", code: "marineMagnesium",
        params: { value: 1400, min: 1250, max: 1350, profile: "invertebrates", direction: "high" } },
    ]);
    expect(off.score).toBeLessThanOrEqual(74);
    const water = (values: Partial<WaterParameters>) => analyze(tank, reef, [], reading({ ...good, ...values })).metrics.find((metric) => metric.key === "water")!.score;
    expect(water({})).toBe(water({ calcium: 420, magnesium: 1300 }));
    expect(water({ calcium: 360 })).toBeLessThan(water({}));
  });

  it("yalnız balık: KH 8–12 yalnız bilgi; hedef dışı KH uyarı vermez, puana girmez; kalsiyum ve magnezyum satırı yok", () => {
    expect(row(fishOnly, { kh: 6 }, "kh")).toMatchObject({ status: "info", value: 6, min: 8, max: 12 });
    expect(row(fishOnly, {}, "kh")).toMatchObject({ status: "info", min: 8, max: 12 });
    const values = { ...base, ph: 8.1, specificGravity: 1.022, nitrate: 10 };
    const low = analyze(tank, fishOnly, [], reading({ ...values, kh: 3 }));
    expect(codes(low)).not.toContain("marineKh");
    expect(low.score).toBe(analyze(tank, fishOnly, [], reading(values)).score);
    const rows = assessMarineWater("saltwater", fishOnly, reading({ calcium: 300, magnesium: 900 }))!.rows.map((item) => item.parameter);
    expect(rows).not.toContain("calcium");
    expect(rows).not.toContain("magnesium");
  });
});
