import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createDisplayFormat, messagesFor } from "@aquamind/localization";
import { assessMarineWater } from "@aquamind/compatibility-engine";
import type { Livestock, WaterParameters } from "@aquamind/domain";

// Sağlık analizindeki "Deniz suyu" bölümü (motor 1.13.0, karar 0030): bölüm motorun değerlendirmesini olduğu gibi gösterir.
// Motor 1.22.0 (karar 0048): pH 8–8,3; yalnız balıkta özgül ağırlık hedefi 1,020–1,025 ve 1,017'ye kadar kabul edilebilir, KH bilgi; omurgasızlıda kalsiyum, magnezyum.
const language = vi.hoisted(() => ({ locale: "tr" as "tr" | "en" | "es" }));
beforeEach(() => { language.locale = "tr"; });
vi.mock("@/providers/i18n-provider", async () => {
  const { messagesFor: messages } = await import("@aquamind/localization");
  return { useI18n: () => ({ t: messages(language.locale), locale: language.locale }) };
});
vi.mock("@/lib/use-display-format", async () => {
  const { createDisplayFormat: format } = await import("@aquamind/localization");
  return { useDisplayFormat: () => format(language.locale, { temperature: "celsius", volume: "liters", dateFormat: "day-first" }) };
});
const { MarineWaterSection } = await import("@/components/marine-water");
const decode = (html: string) => html.replace(/&#x27;/g, "'").replace(/&quot;/g, "\"").replace(/&amp;/g, "&");
const textOf = (html: string) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const section = (marine: Parameters<typeof MarineWaterSection>[0]["marine"]) => textOf(renderToStaticMarkup(createElement(MarineWaterSection, { marine })));
const count = (text: string, part: string) => text.split(part).length - 1;
const reading = (values: Partial<WaterParameters>): WaterParameters => ({ id: "w", aquariumId: "a", measuredAt: "2026-10-30", ...values });
const fish: Pick<Livestock, "category">[] = [{ category: "fish" }];
const withShrimp: Pick<Livestock, "category">[] = [{ category: "fish" }, { category: "shrimp" }];

describe("Deniz suyu bölümü", () => {
  it.each(["tr", "en", "es"] as const)("%s: SG hassasiyeti ve yeni hedeflerin metinleri", (locale) => {
    language.locale = locale;
    const c = messagesFor(locale).health.marine;
    const fmt = createDisplayFormat(locale, { temperature: "celsius", volume: "liters", dateFormat: "day-first" });
    const fishText = section(assessMarineWater("saltwater", fish, reading({ specificGravity: 1.020, kh: 6 })));
    expect(fishText).toContain(`${c.parameters.specificGravity} ${fmt.specificGravity(1.020)} ${c.status.ok}`);
    expect(fishText).toContain(c.targetLabel(`${fmt.specificGravity(1.020)}–${fmt.specificGravity(1.025)}`));
    expect(fishText).toContain(`KH 6 dKH ${c.status.info}`);
    const accepted = section(assessMarineWater("saltwater", fish, reading({ specificGravity: 1.018 })));
    expect(accepted).toContain(c.status.acceptable);
    const reefText = section(assessMarineWater("saltwater", withShrimp, reading({ calcium: 379, magnesium: 1350 })));
    expect(reefText).toContain(`${c.parameters.calcium} 379 mg/L ${c.status.outOfTarget("380–450 mg/L")}`);
    expect(reefText).toContain(`${c.parameters.magnesium} ${fmt.measurement(1350)} mg/L ${c.status.ok}`);
  });

  it("deniz akvaryumu değilse görünmez", () => {
    expect(section(assessMarineWater("freshwater", fish, reading({ ph: 7 })))).toBe("");
  });

  it("yalnız balıklı hedefte değerleri, hedefleri ve durumları yazar", () => {
    const text = section(assessMarineWater("saltwater", fish, reading({ specificGravity: 1.026, ph: 8.1, nitrate: 30, temperature: 25 })));
    expect(text).toContain("Deniz suyu Yalnız balıklı akvaryum hedefi Akvaryumda deniz omurgasızı kayıtlı değil. Kaynak: OATA");
    // 1.16.0 (karar 0041): yalnız balıklı hedefin üst sınırı 1,025; hedef dışı için 1,026.
    expect(text).toContain("Özgül ağırlık 1,026 Hedef 1,020–1,025");
    expect(text).toContain("pH 8,1 Hedefte Hedef 8–8,3");
    expect(text).toContain("KH — Bilgi OATA'nın aralığı 8–12 dKH");
    expect(text).toContain("Nitrat 30 mg/L Hedef en çok 20 mg/L");
    expect(text).toContain("Sıcaklık 25 °C Canlılara göre OATA'nın aralığı 24–27 °C");
    expect(text).not.toContain("Fosfat");
    expect(text).not.toContain("Kalsiyum —");
    // Hedef dışı satır hedefi bir kez yazar (etikette), yanında ikinci kez yazmaz.
    expect(count(text, "Hedef 1,020–1,025")).toBe(1);
    expect(count(text, "Hedef en çok 20 mg/L")).toBe(1);
  });

  it("yalnız balıklı hedefte ölçülmemiş değerlerin hedefini de yazar (en çok değerli nitrat dahil)", () => {
    const text = section(assessMarineWater("saltwater", fish, reading({})));
    expect(text).toContain("Özgül ağırlık — Ölçüm yok Hedef 1,020–1,025 · 1,017'ye kadar kabul edilebilir");
    expect(text).toContain("pH — Ölçüm yok Hedef 8–8,3");
    expect(text).toContain("Nitrat — Ölçüm yok Hedef en çok 20 mg/L");
    expect(text).toContain("Sıcaklık — Canlılara göre OATA'nın aralığı 24–27 °C");
  });

  it("omurgasızlı hedefte KH'yi değerlendirir, nitrat ve fosfatı türe bağlı bilgi olarak gösterir", () => {
    const text = section(assessMarineWater("saltwater", withShrimp, reading({ specificGravity: 1.025, nitrate: 30 })));
    expect(text).toContain("Omurgasızlı akvaryum hedefi Akvaryumda deniz omurgasızı (karides, salyangoz, anemon gibi) kayıtlı.");
    expect(text).toContain("Özgül ağırlık 1,025 Hedefte Hedef 1,024–1,026");
    // Ölçüm yokken de hedef yazar (Codex 1. tur görüşü).
    expect(text).toContain("pH — Ölçüm yok Hedef 8–8,3");
    expect(text).toContain("KH — Ölçüm yok Hedef 8–12 dKH");
    expect(text).toContain("Kalsiyum — Ölçüm yok Hedef 380–450 mg/L");
    expect(text).toContain("Magnezyum — Ölçüm yok Hedef 1.250–1.350 mg/L");
    expect(text).not.toContain("kabul edilebilir");
    expect(text).toContain("Nitrat 30 mg/L Türe bağlı OATA'nın aralığı 5–10 mg/L");
    expect(text).toContain("Fosfat — Türe bağlı OATA'nın aralığı 0,04–0,1 mg/L");
    expect(text).toContain("Sıcaklık — Canlılara göre OATA'nın aralığı 24–26 °C");
  });

  it("iki hedefin de dışındaki özgül ağırlığı tehlike rengiyle gösterir", () => {
    const html = renderToStaticMarkup(createElement(MarineWaterSection, { marine: assessMarineWater("saltwater", fish, reading({ specificGravity: 1.03 })) }));
    expect(textOf(html)).toContain("Özgül ağırlık 1,030 Hedef 1,020–1,025");
    expect(html).toMatch(/bg-red-400\/10 text-red-300[^>]*>Hedef 1,020–1,025/);
  });

  it("1.22.0: yalnız balıkta 1,018 kabul edilebilir; omurgasızlıda kalsiyum ve magnezyum hedef dışı sarı", () => {
    const fishText = section(assessMarineWater("saltwater", fish, reading({ specificGravity: 1.018 })));
    expect(fishText).toContain("Özgül ağırlık 1,018 Kabul edilebilir Hedef 1,020–1,025 · 1,017'ye kadar kabul edilebilir");
    const html = renderToStaticMarkup(createElement(MarineWaterSection, { marine: assessMarineWater("saltwater", withShrimp, reading({ calcium: 360, magnesium: 1300 })) }));
    expect(textOf(html)).toContain("Kalsiyum 360 mg/L Hedef 380–450 mg/L");
    expect(textOf(html)).toContain("Magnezyum 1.300 mg/L Hedefte Hedef 1.250–1.350 mg/L");
    expect(html).toMatch(/bg-amber-300\/10 text-amber-300[^>]*>Hedef 380–450 mg\/L/);
  });
});
