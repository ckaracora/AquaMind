import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { analyzeAquarium } from "@/lib/health-analysis";
import { loadLocaleBundle, messagesFor } from "@aquamind/localization";
import { engineMessagesFor } from "@aquamind/localization/engine";
import { groupHealthWarnings, healthAdviceView, metricView, metricWarningLabel, sortWarningsBySeverity, SPECIES_NOTE_CODES, WATER_WARNING_CODES } from "@/lib/health-warning-groups";
import type { Aquarium, Livestock } from "@/types/aquarium";

// Sağlık sayfasındaki uyarıların ekrandaki düzeni (kullanılabilirlik turu, 2026-11-12, ürün sahibi onayı). Kırmızı uyarı sarıların altında
// kalıyordu; sorunsuz akvaryumda türlerin bakım notları sarı kutularla risk gibi görünüyordu; canlısı olmayan akvaryum "İyi 78" alıyordu.
// Sıralama ve gruplama yalnız ekran içindir; motorun sonucu, puanı ve altın fikstür değişmez.
type Level = "danger" | "warning";
const stub = (code: string, level: Level) => ({ code, level });
const aquarium: Aquarium = { id: "a", name: "Deneme", type: "freshwater", lengthCm: 80, widthCm: 35, heightCm: 40, netVolumeLiters: 100, setupDate: "2026-11-12" };
const animal = (id: string, catalogId: string, commonName: string, quantity: number): Livestock => ({ id, aquariumId: "a", catalogId, commonName, category: "fish", quantity, gender: "unknown", addedAt: "2026-11-12" });
const page = () => readFileSync("src/app/(app)/aquariums/[id]/health/page.tsx", "utf8");

describe("uyarıların ciddiyet sırası", () => {
  it("tehlike önce, sonra uyarı; aynı seviyede motorun sırası korunur ve girdi değişmez", () => {
    const input = [stub("w1", "warning"), stub("d1", "danger"), stub("w2", "warning"), stub("d2", "danger"), stub("w3", "warning")];
    const before = input.map((warning) => warning.code);
    expect(sortWarningsBySeverity(input).map((warning) => warning.code)).toEqual(["d1", "d2", "w1", "w2", "w3"]);
    expect(input.map((warning) => warning.code)).toEqual(before);
    expect(sortWarningsBySeverity([])).toEqual([]);
    expect(sortWarningsBySeverity([stub("w", "warning")]).map((warning) => warning.code)).toEqual(["w"]);
  });

  it("melek balığı ve neon tetra: motor sarı uyarıyı kırmızıdan önce veriyor, ekranda kırmızı en üstte", () => {
    const { warnings } = analyzeAquarium(aquarium, [animal("l1", "angelfish", "Melek balığı", 1), animal("l2", "neon-tetra", "Neon tetra", 10)], []);
    const firstDanger = warnings.findIndex((warning) => warning.level === "danger");
    expect(warnings.map((warning) => warning.code)).toContain("smallFishPredation");
    expect(warnings.findIndex((warning) => warning.level === "warning")).toBeLessThan(firstDanger);
    const sorted = sortWarningsBySeverity(warnings);
    const dangers = sorted.filter((warning) => warning.level === "danger");
    expect(sorted.slice(0, dangers.length).every((warning) => warning.level === "danger")).toBe(true);
    expect(dangers.map((warning) => warning.code)).toContain("smallFishPredation");
    expect(sorted).toHaveLength(warnings.length);
    // Aynı seviyede motor sırası: sıralanmış listenin her seviyesi motorun listesindeki sırayla aynıdır.
    for (const level of ["danger", "warning"] as const) expect(sorted.filter((warning) => warning.level === level)).toEqual(warnings.filter((warning) => warning.level === level));
  });
});

describe("türlerin bakım notları ayrı grupta", () => {
  it("üç not kodu; her uyarı iki listeden tam birinde; riskler ciddiyet sırasıyla, notlar motor sırasıyla", () => {
    expect([...SPECIES_NOTE_CODES].sort()).toEqual(["communityCaution", "husbandryCaution", "tankLengthNote"]);
    const input = [stub("husbandryCaution", "warning"), stub("heaterMissing", "warning"), stub("smallFishPredation", "danger"), stub("communityCaution", "warning"), stub("tankLengthNote", "warning")];
    const { risks, notes } = groupHealthWarnings(input);
    expect(risks.map((warning) => warning.code)).toEqual(["smallFishPredation", "heaterMissing"]);
    expect(notes.map((warning) => warning.code)).toEqual(["husbandryCaution", "communityCaution", "tankLengthNote"]);
    // Not kodu tehlike seviyesinde gelirse risk sayılır: renk ve yer seviyeyi gizlemez.
    expect(groupHealthWarnings([stub("husbandryCaution", "danger")]).risks).toHaveLength(1);
  });

  it("ekran turundaki sorunsuz akvaryum: panda çöpçü ve neon tetrada dört sarı kutu artık bakım notu; puan aynı", () => {
    const analysis = analyzeAquarium(aquarium, [animal("l1", "corydoras-panda", "Panda çöpçü", 6), animal("l2", "neon-tetra", "Neon tetra", 10)], []);
    const { risks, notes } = groupHealthWarnings(analysis.warnings);
    expect(notes.map((warning) => warning.code).sort()).toEqual(["communityCaution", "communityCaution", "husbandryCaution", "husbandryCaution"]);
    expect(risks.every((warning) => !SPECIES_NOTE_CODES.has(warning.code))).toBe(true);
    expect(risks.length + notes.length).toBe(analysis.warnings.length);
  });

  it("sağlık sayfası uyarıları bu gruplarla çizer; notlar kapalı bir <details> içinde", () => {
    const source = page();
    // Kontrol turu (motor 1.18.0): sayfa grupları `healthAdviceView` üzerinden alır (o da `groupHealthWarnings` kullanır).
    expect(source).toContain("healthAdviceView(analysis,animals.length,awaiting.length)");
    expect(readFileSync("src/lib/health-warning-groups.ts", "utf8")).toContain("const { risks, notes, records } = groupHealthWarnings(analysis.warnings);");
    expect(source).toContain("{risks.length?");
    expect(source).toContain("{notes.length>0&&<details");
    expect(source).not.toContain("{analysis.warnings.map(");
    expect(source).not.toContain("<details open");
  });
});

describe("su uyarısı varken 'Su değeri uyumu' yeşil 'Uygun' yazmaz (yalnız görünüm)", () => {
  const water = (status: "good" | "warning" | "danger") => ({ key: "water", status });

  it("uyarının rengini ve gerçek uyarı sayısını verir; kırmızı ve zaten sarı gösterge bozulmaz", () => {
    expect(metricView(water("good"), [])).toEqual({ status: "good" });
    expect(metricView(water("good"), [stub("marinePh", "warning")])).toEqual({ status: "warning", counts: { danger: 0, warning: 1 } });
    expect(metricView(water("good"), [stub("marinePh", "warning"), stub("marineNitrate", "warning"), stub("heaterMissing", "warning")])).toEqual({ status: "warning", counts: { danger: 0, warning: 2 } });
    expect(metricView(water("good"), [stub("nitriteHigh", "danger"), stub("marinePh", "warning")])).toEqual({ status: "danger", counts: { danger: 1, warning: 1 } });
    expect(metricView(water("warning"), [stub("marinePh", "warning")])).toEqual({ status: "warning" });
    expect(metricView(water("warning"), [stub("nitriteHigh", "danger")])).toEqual({ status: "danger", counts: { danger: 1, warning: 0 } });
    expect(metricView(water("danger"), [stub("marinePh", "warning")])).toEqual({ status: "danger" });
    // Su dışındaki uyarı ve su dışındaki gösterge etkilenmez.
    expect(metricView(water("good"), [stub("heaterMissing", "danger"), stub("phConflict", "danger")])).toEqual({ status: "good" });
    expect(metricView({ key: "heater", status: "good" }, [stub("marinePh", "warning")])).toEqual({ status: "good" });
  });

  it("kod listesi motorun uyarı tablosundadır ve tablodaki bütün deniz, amonyak, nitrit, nitrat kodlarını içerir", () => {
    const codes = Object.keys(engineMessagesFor("tr").warnings);
    for (const code of WATER_WARNING_CODES) expect(codes, code).toContain(code);
    for (const code of codes.filter((item) => /^(marine|ammonia|nitrite|nitrate|salinity)/.test(item) || /^species(Ph|Temperature)OutOfRange$/.test(item))) expect(WATER_WARNING_CODES.has(code), code).toBe(true);
  });

  it("motorun gerçek sonuçları: deniz pH'ı ve tatlı su pH'ı hedef dışı; puan ve motor durumu aynı kalır", () => {
    const sea = analyzeAquarium({ ...aquarium, type: "saltwater" }, [animal("l1", "ocellaris-clownfish", "Palyaço balığı", 2)], [], { id: "w", aquariumId: "a", measuredAt: "2026-11-12T10:00:00Z", temperature: 25, ph: 8.5, specificGravity: 1.023, nitrate: 5, ammonia: 0, nitrite: 0 });
    const fresh = analyzeAquarium(aquarium, [animal("l1", "neon-tetra", "Neon tetra", 10)], [], { id: "w", aquariumId: "a", measuredAt: "2026-11-12T10:00:00Z", temperature: 24, ph: 8.4, nitrate: 5, ammonia: 0, nitrite: 0 });
    for (const analysis of [sea, fresh]) {
      const before = JSON.stringify(analysis);
      const metric = analysis.metrics.find((item) => item.key === "water")!;
      expect(metric.status).toBe("good");
      expect(metricView(metric, analysis.warnings)).toEqual({ status: "warning", counts: { danger: 0, warning: 1 } });
      expect(JSON.stringify(analysis)).toBe(before);
    }
  });

  it("sayfa bu görünümü çizer; metin üç dilde uyarı sayısını yazar", async () => {
    await Promise.all([loadLocaleBundle("en"), loadLocaleBundle("es")]);
    expect(page()).toContain("status={view.status} warningCounts={view.counts}");
    expect(page()).toContain("{warningCounts?metricWarningLabel(t.health,warningCounts):");
    expect((["tr", "en", "es"] as const).map((locale) => [messagesFor(locale).health.metricWarnings(1), messagesFor(locale).health.metricWarnings(2)])).toEqual([
      ["1 uyarı", "2 uyarı"], ["1 warning", "2 warnings"], ["1 advertencia", "2 advertencias"],
    ]);
    // Tehlike yalnız renkle değil sözle de ayrılır ve ayrı sayılır; genel sonucun sözü ("Yüksek risk") göstergede geçmez.
    const label = (locale: "tr" | "en" | "es", danger: number, warning: number) => {
      const own = [...["nitriteHigh", "ammoniaToxic"].slice(0, danger).map((code) => stub(code, "danger")), ...["marinePh", "marineKh"].slice(0, warning).map((code) => stub(code, "warning"))];
      const text = metricWarningLabel(messagesFor(locale).health, metricView(water("good"), own).counts!);
      for (const verdict of Object.values(messagesFor(locale).health.overall)) expect(text).not.toContain(verdict);
      return text;
    };
    const combos = [[1, 0], [2, 0], [1, 2], [2, 1], [0, 1], [0, 2]] as const;
    expect((["tr", "en", "es"] as const).map((locale) => combos.map(([danger, warning]) => label(locale, danger, warning)))).toEqual([
      ["1 ciddi uyarı", "2 ciddi uyarı", "1 ciddi uyarı · 2 uyarı", "2 ciddi uyarı · 1 uyarı", "1 uyarı", "2 uyarı"],
      ["1 serious warning", "2 serious warnings", "1 serious warning · 2 warnings", "2 serious warnings · 1 warning", "1 warning", "2 warnings"],
      ["1 advertencia grave", "2 advertencias graves", "1 advertencia grave · 2 advertencias", "2 advertencias graves · 1 advertencia", "1 advertencia", "2 advertencias"],
    ]);
  });
});

describe("canlısı olmayan akvaryumda puan gösterilmez", () => {
  it("canlısız akvaryumun döngü uyarısı risk grubunda ve görünür bölümde kalır", () => {
    const analysis = analyzeAquarium(aquarium, [], [], { id: "w", aquariumId: "a", measuredAt: "2026-11-12T10:00:00Z", ammonia: 0.5, nitrite: 0.2 });
    const groups = groupHealthWarnings(analysis.warnings);
    expect(groups.risks).toContainEqual(analysis.warnings.find(w => w.code === "cycleIncomplete"));
    expect(groups.notes).toEqual([]);
    // Kontrol turu: boş kart çizilmez; kart risk, not ya da elle değer bekleyen cihaz varsa görünür.
    expect(page()).toContain("const showAdvice=advice.showAdvice;");
    expect(healthAdviceView(analysis, 0, 0).showAdvice).toBe(true);
  });

  it("motor boş akvaryuma yine 78 'iyi' verir (değişmedi); sayfa canlı yoksa halkayı ve göstergeleri çizmez", () => {
    // Motor davranışı değişmedi: altın fikstürdeki "empty" vakası.
    expect(analyzeAquarium(aquarium, [], [])).toMatchObject({ score: 78, status: "good" });
    const source = page();
    expect(source).toContain("const noLivestock=animals.length===0;");
    expect(source).toMatch(/\{noLivestock\?<section[^]*?t\.health\.noLivestock\.title[^]*?:\s*<div className="grid gap-5 lg:grid-cols-\[\.75fr_1\.5fr\]"><section className="surface grid place-items-center p-7 text-center"><ScoreRing/);
  });
});
