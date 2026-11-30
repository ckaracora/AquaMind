import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createDisplayFormat, loadLocaleBundle, messagesFor } from "@aquamind/localization";
import { assessMarineWater } from "@aquamind/compatibility-engine";
import type { Livestock, WaterParameters } from "@aquamind/domain";
import { parameterStatuses } from "@/lib/water-status";

// Sağlık analizindeki "Deniz suyu" bölümü (motor 1.13.0, karar 0030): bölüm motorun değerlendirmesini olduğu gibi gösterir.
// Motor 1.22.0 (karar 0048): pH 8–8,3; yalnız balıkta özgül ağırlık hedefi 1,020–1,025 ve 1,017'ye kadar kabul edilebilir, KH bilgi; omurgasızlıda kalsiyum, magnezyum bilgi.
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
const section = (marine: Parameters<typeof MarineWaterSection>[0]["marine"]) => {
  // Etiket son ölçümü de okur; geçerli ölçüm motor satırındaki değerdir.
  const nitrate = marine?.rows.find((row) => row.parameter === "nitrate")?.value;
  return textOf(renderToStaticMarkup(createElement(MarineWaterSection, { marine, latest: reading({ nitrate }) })));
};
const count = (text: string, part: string) => text.split(part).length - 1;
const reading = (values: Partial<WaterParameters>): WaterParameters => ({ id: "w", aquariumId: "a", measuredAt: "2026-10-30", ...values });
const fish: Pick<Livestock, "category">[] = [{ category: "fish" }];
const withShrimp: Pick<Livestock, "category">[] = [{ category: "fish" }, { category: "shrimp" }];

describe("Deniz suyu bölümü", () => {
  it.each(["tr", "en", "es"] as const)("%s: SG hassasiyeti ve yeni hedeflerin metinleri", async (locale) => {
    await loadLocaleBundle(locale);
    language.locale = locale;
    const c = messagesFor(locale).health.marine;
    const fmt = createDisplayFormat(locale, { temperature: "celsius", volume: "liters", dateFormat: "day-first" });
    const fishText = section(assessMarineWater("saltwater", fish, reading({ specificGravity: 1.020, kh: 6 })));
    expect(fishText).toContain(`${c.parameters.specificGravity} ${fmt.specificGravity(1.020)} ${messagesFor(locale).waterStatus.inTarget}`);
    expect(fishText).toContain(c.targetLabel(`${fmt.specificGravity(1.020)}–${fmt.specificGravity(1.025)}`));
    expect(fishText).toContain(`KH 6 dKH ${c.status.info}`);
    const accepted = section(assessMarineWater("saltwater", fish, reading({ specificGravity: 1.018 })));
    expect(accepted).toContain(messagesFor(locale).waterStatus.acceptable);
    const reefText = section(assessMarineWater("saltwater", withShrimp, reading({ calcium: 379, magnesium: 1350 })));
    // Kalsiyum ve magnezyum yalnız bilgi ve mercanlı akvaryumlar için; kaynak ve not yalnız omurgasızlıda anlatır.
    expect(reefText).toContain(`${c.parameters.calcium} 379 mg/L ${c.status.info} ${c.coralLabel("380–450 mg/L")}`);
    expect(reefText).toContain(`${c.parameters.magnesium} ${fmt.measurement(1350)} mg/L ${c.status.info} ${c.coralLabel(`${fmt.measurement(1250)}–${fmt.measurement(1350)} mg/L`)}`);
    expect(reefText).toContain(c.source.invertebrates);
    expect(reefText).toContain(c.note.invertebrates);
    expect(fishText).toContain(c.source.fishOnly);
    expect(fishText).toContain(c.note.fishOnly);
    expect(fishText).not.toMatch(/UF\/IFAS|NOAA|NCCOS/);
    expect(fishText).not.toContain(c.parameters.calcium);
    expect(fishText).not.toContain(c.parameters.magnesium);
    // Hedef dışı satır durumu söz olarak söyler, hedefi yanında yazar.
    const off = section(assessMarineWater("saltwater", fish, reading({ ph: 8.4, nitrate: 30 })));
    const outOfTarget = messagesFor(locale).waterStatus.outOfTarget;
    expect(off).toContain(`pH ${fmt.measurement(8.4)} ${outOfTarget} ${c.targetLabel({ tr: "8,0–8,3", en: "8.0–8.3", es: "8.0–8.3" }[locale])}`);
    expect(off).toContain(`${c.parameters.nitrate} 30 mg/L ${outOfTarget} ${c.targetLabel(c.atMost("20 mg/L"))}`);
    // Kabul edilebilir uç alt sınırdır; İspanyolcada "hasta" yönü belirsizdi.
    expect(c.acceptableFrom("1.017")).toBe({ tr: "1.017'ye kadar kabul edilebilir", en: "acceptable down to 1.017", es: "aceptable: 1.017 como mínimo" }[locale]);
  });

  it.each(["tr", "en", "es"] as const)("%s: nitrat su kartıyla aynı kararı aynı sözle yazar (iki profil, sınırlar, eksik ve negatif); ölçülmüş fosfat türe bağlıdır", async (locale) => {
    await loadLocaleBundle(locale);
    language.locale = locale;
    const t = messagesFor(locale);
    const c = t.health.marine;
    const matrix = [
      [10, "inTarget", "speciesDependent"], [20, "inTarget", "speciesDependent"], [21, "outOfTarget", "speciesDependent"], [100, "outOfTarget", "speciesDependent"],
      [101, "veryHigh", "veryHigh"], [undefined, "noReading", "noReading"], [-5, "invalidReading", "invalidReading"],
    ] as const;
    const tones = { good: "bg-emerald-400/10 text-emerald-300", warning: "bg-amber-300/10 text-amber-300", danger: "bg-red-400/10 text-red-300", neutral: "bg-white/[.05] text-[#91a3aa]" };
    for (const [nitrate, fishKey, reefKey] of matrix) for (const [animals, key] of [[fish, fishKey], [withShrimp, reefKey]] as const) {
      const label = `${nitrate} ${key}`;
      const latest = reading({ nitrate });
      const card = parameterStatuses(animals as Livestock[], undefined, latest, "saltwater").nitrate;
      expect(card.key, label).toBe(key);
      const html = renderToStaticMarkup(createElement(MarineWaterSection, { marine: assessMarineWater("saltwater", animals as Livestock[], latest), latest }));
      const row = html.split(`>${c.parameters.nitrate}</dt>`)[1].split("</dl>")[0].split("<dt")[0];
      expect(textOf(row).startsWith(`${nitrate === undefined || nitrate < 0 ? c.noReading : `${nitrate} mg/L`} ${t.waterStatus[key]} `), `${label}: ${textOf(row)}`).toBe(true);
      expect(row, label).toContain(`${tones[card.tone]}">${t.waterStatus[key]}<`);
    }
    // Hiç ölçüm yokken de iki ekran "Ölçüm yok" yazar.
    expect(textOf(renderToStaticMarkup(createElement(MarineWaterSection, { marine: assessMarineWater("saltwater", withShrimp) })))).toContain(`${c.parameters.nitrate} — ${t.waterStatus.noReading} `);
    expect(section(assessMarineWater("saltwater", withShrimp, reading({ phosphate: 0.05 })))).toContain(`${c.parameters.phosphate} ${createDisplayFormat(locale, { temperature: "celsius", volume: "liters", dateFormat: "day-first" }).measurement(0.05)} mg/L ${t.waterStatus.speciesDependent} `);
  });

  it("kabul edilebilir uç telefonda kendi satırındadır", () => {
    const html = renderToStaticMarkup(createElement(MarineWaterSection, { marine: assessMarineWater("saltwater", fish, reading({ specificGravity: 1.018 })) }));
    expect(decode(html)).toMatch(/<span class="w-full [^"]*sm:w-auto"><span aria-hidden="true" class="hidden sm:inline">· <\/span>1,017'ye kadar kabul edilebilir<\/span>/);
  });

  it("deniz akvaryumu değilse görünmez", () => {
    expect(section(assessMarineWater("freshwater", fish, reading({ ph: 7 })))).toBe("");
  });

  it("yalnız balıklı hedefte değerleri, hedefleri ve durumları yazar", () => {
    const text = section(assessMarineWater("saltwater", fish, reading({ specificGravity: 1.026, ph: 8.1, nitrate: 30, temperature: 25 })));
    expect(text).toContain("Deniz suyu Yalnız balıklı akvaryum hedefi Akvaryumda deniz omurgasızı kayıtlı değil. Kaynak: OATA");
    // 1.16.0 (karar 0041): yalnız balıklı hedefin üst sınırı 1,025; hedef dışı için 1,026.
    expect(text).toContain("Özgül ağırlık 1,026 Hedefin dışında Hedef 1,020–1,025 · 1,017'ye kadar kabul edilebilir");
    expect(text).toContain("pH 8,1 Hedefte Hedef 8,0–8,3");
    expect(text).toContain("KH — Bilgi OATA'nın aralığı 8–12 dKH");
    expect(text).toContain("Nitrat 30 mg/L Hedefin dışında Hedef en çok 20 mg/L");
    expect(text).toContain("Sıcaklık 25 °C Canlılara göre OATA'nın aralığı 24–27 °C");
    expect(text).not.toContain("Fosfat");
    expect(text).not.toContain("Kalsiyum");
    // Hedef dışı satır hedefi bir kez yazar (etiketin yanında).
    expect(count(text, "Hedef 1,020–1,025")).toBe(1);
    expect(count(text, "Hedef en çok 20 mg/L")).toBe(1);
  });

  it("yalnız balıklı hedefte ölçülmemiş değerlerin hedefini de yazar (en çok değerli nitrat dahil)", () => {
    const text = section(assessMarineWater("saltwater", fish, reading({})));
    expect(text).toContain("Özgül ağırlık — Ölçüm yok Hedef 1,020–1,025 · 1,017'ye kadar kabul edilebilir");
    expect(text).toContain("pH — Ölçüm yok Hedef 8,0–8,3");
    expect(text).toContain("Nitrat — Ölçüm yok Hedef en çok 20 mg/L");
    expect(text).toContain("Sıcaklık — Canlılara göre OATA'nın aralığı 24–27 °C");
  });

  it("omurgasızlı hedefte KH'yi değerlendirir, nitrat ve fosfatı türe bağlı bilgi olarak gösterir", () => {
    const text = section(assessMarineWater("saltwater", withShrimp, reading({ specificGravity: 1.025, nitrate: 30 })));
    expect(text).toContain("Omurgasızlı akvaryum hedefi Akvaryumda deniz omurgasızı (karides, salyangoz, anemon gibi) kayıtlı.");
    expect(text).toContain("Özgül ağırlık 1,025 Hedefte Hedef 1,024–1,026");
    // Ölçüm yokken de hedef yazar (Codex 1. tur görüşü).
    expect(text).toContain("pH — Ölçüm yok Hedef 8,0–8,3");
    expect(text).toContain("KH — Ölçüm yok Hedef 8–12 dKH");
    expect(text).toContain("Kalsiyum — Bilgi Mercanlı akvaryumlar için 380–450 mg/L");
    expect(text).toContain("Magnezyum — Bilgi Mercanlı akvaryumlar için 1.250–1.350 mg/L");
    expect(text).not.toContain("kabul edilebilir");
    expect(text).toContain("Nitrat 30 mg/L Türe bağlı OATA'nın aralığı 5–10 mg/L");
    expect(text).toContain("Fosfat — Türe bağlı OATA'nın aralığı 0,04–0,1 mg/L");
    expect(text).toContain("Sıcaklık — Canlılara göre OATA'nın aralığı 24–26 °C");
  });

  it("iki hedefin de dışındaki özgül ağırlığı tehlike rengiyle gösterir", () => {
    const html = renderToStaticMarkup(createElement(MarineWaterSection, { marine: assessMarineWater("saltwater", fish, reading({ specificGravity: 1.03 })) }));
    expect(textOf(html)).toContain("Özgül ağırlık 1,030 Hedefin dışında Hedef 1,020–1,025");
    expect(html).toMatch(/bg-red-400\/10 text-red-300[^>]*>Hedefin dışında</);
  });

  it("1.22.0: yalnız balıkta 1,018 kabul edilebilir; omurgasızlıda kalsiyum ve magnezyum yalnız bilgi (uyarı rengi yok)", () => {
    const fishText = section(assessMarineWater("saltwater", fish, reading({ specificGravity: 1.018 })));
    expect(fishText).toContain("Özgül ağırlık 1,018 Kabul edilebilir Hedef 1,020–1,025 · 1,017'ye kadar kabul edilebilir");
    const html = renderToStaticMarkup(createElement(MarineWaterSection, { marine: assessMarineWater("saltwater", withShrimp, reading({ calcium: 360, magnesium: 1300 })) }));
    expect(textOf(html)).toContain("Kalsiyum 360 mg/L Bilgi Mercanlı akvaryumlar için 380–450 mg/L");
    expect(textOf(html)).toContain("Magnezyum 1.300 mg/L Bilgi Mercanlı akvaryumlar için 1.250–1.350 mg/L");
    expect(html).not.toContain("amber");
  });
});
