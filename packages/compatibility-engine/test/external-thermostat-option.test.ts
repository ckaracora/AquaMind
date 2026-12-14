import { describe, expect, it } from "vitest";
import type { Aquarium, Equipment, Livestock } from "@aquamind/domain";
import { ENGINE_VERSION, RULESET_VERSION, acceptsExternalThermostat, createAnalyzer, type EquipmentProfileInput, type HealthAnalysis, type KnowledgeResolver } from "../src";

// Motor 1.24.0, kural seti 1.21.0 (docs/DECISIONS/0051-harici-termostata-bagli-secenegi.md): kullanıcının "Harici termostata bağlı" dediği kayıt sarı
// `externalThermostatRequired` uyarısında sayılmaz. Puan, ölçütler, hüküm ve öbür uyarılar hiçbir durumda değişmez.

const devices: Record<string, EquipmentProfileInput> = {
  first: { id: "first", category: "heater", brand: "Stub", model: "Kontrolsüz 1", powerW: 10, recommendedMaxL: 20, requiresExternalTemperatureControl: true },
  second: { id: "second", category: "heater", brand: "Stub", model: "Kontrolsüz 2", powerW: 10, recommendedMaxL: 20, requiresExternalTemperatureControl: true },
  bare: { id: "bare", category: "heater", brand: "Stub", model: "Kontrolsüz, değersiz", requiresExternalTemperatureControl: true },
  regulated: { id: "regulated", category: "heater", brand: "Stub", model: "Termostatlı", powerW: 25, recommendedMaxL: 30 },
  passive: { id: "passive", category: "heater", brand: "Stub", model: "Taban kablosu", powerW: 10, passiveComponent: true, requiresExternalTemperatureControl: true },
  integrated: { id: "integrated", category: "filter", brand: "Stub", model: "Isıtıcılı filtre", recommendedMaxL: 30, integratedHeaterW: 10, requiresExternalTemperatureControl: true },
  filter: { id: "filter", category: "filter", brand: "Stub", model: "F30", recommendedMaxL: 30 },
};
const resolver: KnowledgeResolver = {
  speciesForLivestock: () => ({ id: "tropical", commonName: "Tropik tür", adultSizeCm: 2, wasteFactor: 0.2, minVolumeL: 10, minGroup: 1, temperature: [24, 28], ph: [6, 8], flow: "medium" }),
  profileForEquipment: (item) => (item.catalogId ? devices[item.catalogId] : undefined),
  isVerifiedSpeciesProfile: (profile) => profile !== undefined,
  isVerifiedEquipmentProfile: (profile) => profile !== undefined && profile.id !== "bare",
};
const analyze = createAnalyzer(resolver);
const tank: Aquarium = { id: "a", name: "Stub", type: "freshwater", lengthCm: 40, widthCm: 25, heightCm: 25, netVolumeLiters: 20, setupDate: "2026-01-01" };
const fish: Livestock = { id: "l", aquariumId: "a", commonName: "Tropik tür", category: "fish", quantity: 4, addedAt: "2026-01-01" };
const water = { id: "w", aquariumId: "a", measuredAt: "2026-11-30", temperature: 25, ph: 7, ammonia: 0, nitrite: 0, nitrate: 10 };
let index = 0;
const device = (catalogId: string, connected?: unknown, extra: Partial<Equipment> = {}): Equipment =>
  ({ id: `e-${index++}`, aquariumId: "a", catalogId, category: devices[catalogId].category, installedAt: "2026-01-01", ...(connected === undefined ? {} : { externalThermostatConnected: connected as boolean }), ...extra });
const run = (heaters: Equipment[]) => analyze(tank, [fish], [device("filter"), ...heaters], water);
const external = (result: HealthAnalysis) => result.warnings.find((warning) => warning.code === "externalThermostatRequired");
const rest = (result: HealthAnalysis) => ({ ...result, warnings: result.warnings.filter((warning) => warning.code !== "externalThermostatRequired") });
const unmarked = (items: Equipment[]) => items.map(({ externalThermostatConnected: _mark, ...item }) => item);
/** İşaretli kurulum, aynı kurulumun işaretsiz halinden yalnız bu uyarıyla ayrılır. */
const expectParams = (heaters: Equipment[], params: unknown) => {
  const result = run(heaters);
  expect(external(result)?.params).toEqual(params);
  expect(rest(result)).toEqual(rest(run(unmarked(heaters))));
  return result;
};

describe("harici termostata bağlı seçeneği (karar 0051)", () => {
  it("motor 1.24.0, kural seti 1.21.0", () => {
    expect([ENGINE_VERSION, RULESET_VERSION]).toEqual(["1.24.0", "1.21.0"]);
  });

  it("işaretsiz cihazda bugünkü uyarı; işaretlide uyarı yok, başka hiçbir şey değişmez", () => {
    expectParams([device("first")], { names: ["Stub Kontrolsüz 1"], count: 1, alone: true });
    expect(expectParams([device("first", true)], undefined).warnings).toEqual([]);
  });

  it("yalnız `true` geçerlidir; false, yazı, sayı ve null yok sayılır", () => {
    for (const value of [false, "true", "evet", 1, null, {}]) expectParams([device("first", value)], { names: ["Stub Kontrolsüz 1"], count: 1, alone: true });
  });

  it("iki model: yalnız bağlı olmayan sayılır; ikisi de bağlıysa uyarı yok", () => {
    expectParams([device("first"), device("second")], { names: ["Stub Kontrolsüz 1", "Stub Kontrolsüz 2"], count: 2, alone: true });
    expectParams([device("first", true), device("second")], { names: ["Stub Kontrolsüz 2"], count: 1, alone: false });
    expectParams([device("first"), device("second", true)], { names: ["Stub Kontrolsüz 1"], count: 1, alone: false });
    expectParams([device("first", true), device("second", true)], undefined);
  });

  it("aynı modelden iki kayıt ayrı ayrı işaretlenir (sıra fark etmez)", () => {
    const one = { names: ["Stub Kontrolsüz 1"], count: 1, alone: false };
    expect(external(expectParams([device("first", true), device("first")], one))?.message).toContain("bu cihazda");
    expectParams([device("first"), device("first", true)], one);
    expectParams([device("first", true), device("first"), device("first")], { ...one, count: 2 });
  });

  it("işaretsiz (termostatlı) ısıtıcıda alanın etkisi yok", () => {
    expectParams([device("regulated", true)], undefined);
    expectParams([device("regulated", true), device("first")], { names: ["Stub Kontrolsüz 1"], count: 1, alone: false });
    expectParams([device("regulated"), device("first", true)], undefined);
  });

  it("kayıt başka cihaza dönerse eski işaret etkisizdir: termostatlı, tanınmayan ya da pasif cihaz başka kaydın uyarısını kaldırmaz", () => {
    const unknown: Equipment = { id: "u", aquariumId: "a", category: "heater", brand: "Marka", model: "Tanınmayan", installedAt: "2026-01-01", externalThermostatConnected: true };
    expectParams([unknown, device("first")], { names: ["Stub Kontrolsüz 1"], count: 1, alone: true });
    expectParams([{ ...unknown, userPowerW: 10 }, device("first")], { names: ["Stub Kontrolsüz 1"], count: 1, alone: false });
    expectParams([device("passive", true), device("first")], { names: ["Stub Kontrolsüz 1"], count: 1, alone: true });
  });

  it("ısıtıcılı filtrede ve elle güç girilen işaretli cihazda da geçerlidir", () => {
    expectParams([device("integrated")], { names: ["Stub Isıtıcılı filtre"], count: 1, alone: true });
    expectParams([device("integrated", true)], undefined);
    expectParams([device("bare", undefined, { userPowerW: 10 })], { names: ["Stub Kontrolsüz, değersiz"], count: 1, alone: true });
    expectParams([device("bare", true, { userPowerW: 10 })], undefined);
  });

  it("seçenek yalnız işareti kabul eden cihazda sunulur", () => {
    expect(Object.keys(devices).filter((id) => acceptsExternalThermostat(devices[id]))).toEqual(["first", "second", "bare", "integrated"]);
    expect(acceptsExternalThermostat(undefined)).toBe(false);
  });
});
