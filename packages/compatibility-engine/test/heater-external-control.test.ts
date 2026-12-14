import { describe, expect, it } from "vitest";
import type { Aquarium, Equipment, Livestock } from "@aquamind/domain";
import { ENGINE_VERSION, LIVESTOCK_RISK_WARNING_CODES, RULESET_VERSION, createAnalyzer, type EquipmentProfileInput, type HealthAnalysis, type KnowledgeResolver, type SpeciesProfileInput } from "../src";

// Motor 1.23.0, kural seti 1.20.0 (docs/DECISIONS/0049-harici-termostat-gerektiren-isitici.md): üreticisi sabit sıcaklık kontrolü olmadığını yazan
// ısıtıcı (`requiresExternalTemperatureControl`) yalnız sarı `externalThermostatRequired` uyarısı verir. Puan, ölçütler ve hüküm işaretsiz aynı cihazla
// birebir aynıdır (ürün sahibinin kararı 2026-11-30). `alone` yalnız metni seçer.

const species: Record<string, SpeciesProfileInput> = {
  tropical: { id: "tropical", commonName: "Tropik tür", adultSizeCm: 2, wasteFactor: 0.2, minVolumeL: 10, minGroup: 1, temperature: [24, 28], ph: [6, 8], flow: "medium" },
};

const devices: Record<string, EquipmentProfileInput> = {
  // Dophin AH-1002 gibi: 10 W, 20 L'ye kadar, sabit sıcaklık kontrolü yok.
  unregulated: { id: "unregulated", category: "heater", brand: "Stub", model: "Kontrolsüz 10", powerW: 10, recommendedMaxL: 20, requiresExternalTemperatureControl: true },
  // Aynı değerlerle termostatlı kardeşi (karşılaştırma için).
  regulatedTwin: { id: "regulatedTwin", category: "heater", brand: "Stub", model: "Termostatlı 10", powerW: 10, recommendedMaxL: 20 },
  regulated: { id: "regulated", category: "heater", brand: "Stub", model: "Termostatlı 25", powerW: 25, recommendedMaxL: 30 },
  filter: { id: "filter", category: "filter", brand: "Stub", model: "F30", recommendedMaxL: 30 },
  // Değeri katalogda olmayan ısıtıcı: kullanıcı gücü etiketten girer (karar 0017).
  noValue: { id: "noValue", category: "heater", brand: "Stub", model: "Değersiz" },
};

const resolver: KnowledgeResolver = {
  speciesForLivestock: (item) => (item.catalogId ? species[item.catalogId] : undefined),
  profileForEquipment: (item) => (item.catalogId ? devices[item.catalogId] : undefined),
  isVerifiedSpeciesProfile: (profile) => profile !== undefined,
  isVerifiedEquipmentProfile: (profile) => profile !== undefined,
};
const analyze = createAnalyzer(resolver);

const tank: Aquarium = { id: "a", name: "Stub", type: "freshwater", lengthCm: 40, widthCm: 25, heightCm: 25, netVolumeLiters: 20, setupDate: "2026-01-01" };
const fish: Livestock = { id: "l-tropical", aquariumId: "a", catalogId: "tropical", commonName: "Tropik tür", category: "fish", quantity: 4, addedAt: "2026-01-01" };
const device = (catalogId: string, index = 0): Equipment => ({ id: `e-${catalogId}-${index}`, aquariumId: "a", catalogId, category: devices[catalogId].category, installedAt: "2026-01-01" });
const userHeater = (userPowerW: number, catalogId?: string): Equipment => ({ id: `e-user-${catalogId ?? "none"}`, aquariumId: "a", catalogId, category: "heater", brand: "Marka", model: "Elle", userPowerW, installedAt: "2026-01-01" });
const water = { id: "w", aquariumId: "a", measuredAt: "2026-11-29", temperature: 25, ph: 7, ammonia: 0, nitrite: 0, nitrate: 10 };
const run = (equipment: Equipment[], animals: Livestock[] = [fish]) => analyze(tank, animals, equipment, animals.length ? water : undefined);
const externalWarning = (result: HealthAnalysis) => result.warnings.find((warning) => warning.code === "externalThermostatRequired");
const heater = (result: HealthAnalysis) => result.metrics.find((metric) => metric.key === "heater")!;

describe("sürüm (karar 0049)", () => {
  // 1.24.0'dan beri (karar 0051) tam değer external-thermostat-option.test.ts içinde; burada "en az".
  it("motor en az 1.23.0, kural seti en az 1.20.0", () => {
    const atLeast = (version: string, minimum: string) => version.localeCompare(minimum, undefined, { numeric: true }) >= 0;
    expect(atLeast(ENGINE_VERSION, "1.23.0")).toBe(true);
    expect(atLeast(RULESET_VERSION, "1.20.0")).toBe(true);
  });
});

/** İşaretli sonuç, işaretsiz ikizinden yalnız sarı uyarıyla ayrılır: puan, hüküm, ölçütler, değerlendirilemeyenler ve öbür uyarılar aynıdır. */
const expectOnlyYellow = (flagged: HealthAnalysis, twin: HealthAnalysis, alone: boolean) => {
  expect(externalWarning(flagged)).toMatchObject({ level: "warning", params: { alone } });
  expect(externalWarning(twin)).toBeUndefined();
  expect({ ...flagged, warnings: flagged.warnings.filter((warning) => warning.code !== "externalThermostatRequired") }).toEqual(twin);
};

describe("harici termostat gerektiren ısıtıcı", () => {
  it("tek ısıtıcıysa sarı uyarı; puan, hüküm ve ölçütler değişmez", () => {
    const result = run([device("filter"), device("unregulated")]);
    const twin = run([device("filter"), device("regulatedTwin")]);
    expect(externalWarning(result)).toEqual({
      level: "warning",
      title: "Isıtıcıda sabit sıcaklık kontrolü yok",
      message: "Stub Kontrolsüz 10: üreticisi bu cihazda sabit sıcaklık kontrolü olmadığını yazıyor ve suyun sıcaklığının termometreyle izlenmesini istiyor. Önerimiz: cihazı harici bir termostata bağlayın ya da yerine termostatlı bir ısıtıcı kullanın. Bağlıysa bunu Ekipmanlar sayfasında işaretleyin.",
      code: "externalThermostatRequired",
      params: { names: ["Stub Kontrolsüz 10"], count: 1, alone: true },
    });
    expectOnlyYellow(result, twin, true);
    expect([twin.warnings, result.status, heater(result).score, heater(result).detailCode]).toEqual([[], "good", 95, "manufacturerOk"]);
  });

  it("yanında işaretsiz ısıtıcı varsa metin öbür cihaz hakkında iddia kurmaz", () => {
    const mixed = run([device("filter"), device("unregulated"), device("regulated")]);
    expectOnlyYellow(mixed, run([device("filter"), device("regulatedTwin"), device("regulated")]), false);
    expect(externalWarning(mixed)!.message).toBe("Stub Kontrolsüz 10: üreticisi bu cihazda sabit sıcaklık kontrolü olmadığını yazıyor ve suyun sıcaklığının termometreyle izlenmesini istiyor. Önerimiz: cihazı harici bir termostata bağlayın ya da çıkarın. Bağlıysa bunu Ekipmanlar sayfasında işaretleyin.");
  });

  it("uyarı canlı riski sınıfında değildir (genel puana tavan koymaz)", () => {
    expect(LIVESTOCK_RISK_WARNING_CODES.has("externalThermostatRequired")).toBe(false);
  });

  it("aynı modelden iki kayıt tek adla söylenir; canlısız akvaryumda da sarıdır", () => {
    const twice = run([device("filter"), device("unregulated", 0), device("unregulated", 1)]);
    expect(externalWarning(twice)?.params).toEqual({ names: ["Stub Kontrolsüz 10"], count: 2, alone: true });
    // Çoğul cihaz sayısına göredir: tek model adı, iki cihaz.
    expect(externalWarning(twice)?.message).toBe("Stub Kontrolsüz 10: üreticisi bu cihazlarda sabit sıcaklık kontrolü olmadığını yazıyor ve suyun sıcaklığının termometreyle izlenmesini istiyor. Önerimiz: cihazları harici bir termostata bağlayın ya da yerine termostatlı bir ısıtıcı kullanın. Bağlıysa bunu Ekipmanlar sayfasında işaretleyin.");
    const twiceMixed = run([device("filter"), device("unregulated", 0), device("unregulated", 1), device("regulated")]);
    expect(externalWarning(twiceMixed)?.message).toBe("Stub Kontrolsüz 10: üreticisi bu cihazlarda sabit sıcaklık kontrolü olmadığını yazıyor ve suyun sıcaklığının termometreyle izlenmesini istiyor. Önerimiz: cihazları harici bir termostata bağlayın ya da çıkarın. Bağlıysa bunu Ekipmanlar sayfasında işaretleyin.");
    expectOnlyYellow(twice, run([device("filter"), device("regulatedTwin", 0), device("regulatedTwin", 1)]), true);
    expectOnlyYellow(run([device("filter"), device("unregulated")], []), run([device("filter"), device("regulatedTwin")], []), true);
  });

  it("ısıtıcı yoksa, yalnız termostatlı ya da yalnız elle güç girilmiş ısıtıcı varsa uyarı yok", () => {
    for (const equipment of [[], [device("regulated")], [userHeater(10)], [userHeater(10, "noValue")]]) expect(externalWarning(run([device("filter"), ...equipment]))).toBeUndefined();
  });
});

describe("harici termostat sınır durumları", () => {
  const withProfiles = (overrides: Record<string, EquipmentProfileInput>) => createAnalyzer({
    ...resolver,
    profileForEquipment: (item) => item.catalogId ? overrides[item.catalogId] ?? devices[item.catalogId] : undefined,
  });
  const unflagged = (profile: EquipmentProfileInput): EquipmentProfileInput => ({ ...profile, requiresExternalTemperatureControl: undefined });

  it.each([undefined, 0, 4, 2001, Number.NaN])("tanınmayan ve geçerli gücü olmayan ısıtıcı kullanılabilir listeye girmez (%s)", (userPowerW) => {
    const unknown = { ...userHeater(10, "missing"), userPowerW };
    const result = run([device("filter"), device("unregulated"), unknown]);
    expectOnlyYellow(result, run([device("filter"), device("regulatedTwin"), unknown]), true);
    expect(result.unevaluated).toContainEqual({ code: "unknownEquipment", params: { name: "Marka Elle", category: "heater" } });
    expect(externalWarning(run([unknown]))).toBeUndefined();
  });

  it.each([undefined, "missing", "noValue"])("geçerli elle güç girilen işaretsiz ısıtıcı `alone` değerini false yapar (%s)", (catalogId) => {
    const manual = userHeater(10, catalogId);
    expectOnlyYellow(run([device("filter"), device("unregulated"), manual]), run([device("filter"), device("regulatedTwin"), manual]), false);
  });

  it("doğrulanmamış ısıtıcı kullanılabilir sayılmaz", () => {
    const analyzeUnverified = createAnalyzer({ ...resolver, isVerifiedEquipmentProfile: (profile) => !!profile && profile.id !== "regulated" });
    const result = analyzeUnverified(tank, [fish], [device("filter"), device("unregulated"), device("regulated")], water);
    expectOnlyYellow(result, analyzeUnverified(tank, [fish], [device("filter"), device("regulatedTwin"), device("regulated")], water), true);
    const unverifiedFlag = createAnalyzer({ ...resolver, isVerifiedEquipmentProfile: (profile) => !!profile && profile.id !== "unregulated" });
    expect(externalWarning(unverifiedFlag(tank, [fish], [device("unregulated")], water))).toBeUndefined();
  });

  it.each([
    { powerW: undefined, recommendedMaxL: 20 },
    { powerW: 10, recommendedMaxL: undefined },
    { powerW: undefined, recommendedMaxL: undefined },
  ])("güç/hacim eksiği kaynaklı işareti gizlemez (%j)", (capacity) => {
    const profile: EquipmentProfileInput = { ...devices.unregulated, ...capacity };
    const result = withProfiles({ unregulated: profile })(tank, [fish], [device("filter"), device("unregulated")], water);
    expectOnlyYellow(result, withProfiles({ unregulated: unflagged(profile) })(tank, [fish], [device("filter"), device("unregulated")], water), true);
    expect(result.warnings.some((item) => item.code === "missingCapacity")).toBe(!capacity.powerW && !capacity.recommendedMaxL);
  });

  it("eksik gücü elle tamamlamak katalogdaki işareti silmez", () => {
    const profile = { ...devices.unregulated, powerW: undefined, recommendedMaxL: undefined };
    const equipment = [device("filter"), userHeater(10, "unregulated")];
    const result = withProfiles({ unregulated: profile })(tank, [fish], equipment, water);
    expectOnlyYellow(result, withProfiles({ unregulated: unflagged(profile) })(tank, [fish], equipment, water), true);
    expect(heater(result).userProvided).toBe(true);
  });

  it("ısıtıcılı filtre işaretsizken `alone` değerini false yapar, işaretliyken uyarıyı kendisi alır", () => {
    const integrated = { ...devices.filter, integratedHeaterW: 10 };
    const regulatedFilter = withProfiles({ filter: integrated });
    expectOnlyYellow(regulatedFilter(tank, [fish], [device("filter"), device("unregulated")], water), regulatedFilter(tank, [fish], [device("filter"), device("regulatedTwin")], water), false);
    const alone = withProfiles({ filter: { ...integrated, requiresExternalTemperatureControl: true } })(tank, [fish], [device("filter")], water);
    expectOnlyYellow(alone, regulatedFilter(tank, [fish], [device("filter")], water), true);
    expect(externalWarning(alone)?.params.names).toEqual(["Stub F30"]);
  });

  it("pasif taban kablosu işaretli olsa da ana ısıtıcı sayılmaz", () => {
    const passive = withProfiles({ regulated: { ...devices.regulated, passiveComponent: true, requiresExternalTemperatureControl: true } });
    expect(externalWarning(passive(tank, [fish], [device("filter"), device("regulated")], water))).toBeUndefined();
    const result = passive(tank, [fish], [device("filter"), device("unregulated"), device("regulated")], water);
    expect(externalWarning(result)?.params).toEqual({ names: ["Stub Kontrolsüz 10"], count: 1, alone: true });
  });

  it("ısıtıcı gerekmeyen soğuk su türünde ve deniz akvaryumunda da yalnız sarıdır; kesin tehlike aynı kalır", () => {
    const cold = createAnalyzer({ ...resolver, speciesForLivestock: () => ({ ...species.tropical, group: "coldwater", temperature: [18, 26] }) });
    expectOnlyYellow(cold(tank, [fish], [device("filter"), device("unregulated")], water), cold(tank, [fish], [device("filter"), device("regulatedTwin")], water), true);
    const marine = createAnalyzer({ ...resolver, speciesForLivestock: () => ({ ...species.tropical, waterTypes: ["saltwater"], ph: undefined }) });
    for (const specificGravity of [1.023, 1.03]) {
      const reading = { ...water, ph: 8.1, specificGravity };
      const marineRun = (id: string) => marine({ ...tank, type: "saltwater" }, [fish], [device("filter"), device(id)], reading);
      expectOnlyYellow(marineRun("unregulated"), marineRun("regulatedTwin"), true);
      expect(marineRun("unregulated").status === "danger").toBe(specificGravity === 1.03);
    }
  });

  it.each([5, 20, 60, 100])("kapasite uyarıları ve puanı aynen kalır (%s L)", (netVolumeLiters) => {
    const aquarium = { ...tank, netVolumeLiters };
    const flagged = analyze(aquarium, [fish], [device("filter"), device("unregulated")], water);
    expectOnlyYellow(flagged, analyze(aquarium, [fish], [device("filter"), device("regulatedTwin")], water), true);
    expect(flagged.warnings.some((item) => item.code === "heaterTooSmall")).toBe(netVolumeLiters > 20);
    expect(flagged.warnings.some((item) => item.code === "heaterTooLarge")).toBe(netVolumeLiters === 5);
  });
});
