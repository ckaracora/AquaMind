"use client";

import { Waves } from "lucide-react";
import type { MarineRow, MarineWaterAssessment } from "@aquamind/compatibility-engine";
import type { WaterParameters } from "@aquamind/domain";
import { useDisplayFormat } from "@/lib/use-display-format";
import { marineReadingStatus, type StatusTone } from "@/lib/water-status";
import { useI18n } from "@/providers/i18n-provider";

// Sağlık analizindeki "Deniz suyu" bölümü (motor 1.13.0, docs/DECISIONS/0030-deniz-suyu-hedefleri.md; taslak ürün sahibince 2026-10-30'da
// onaylandı). Hangi hedefin, neden seçildiğini; her değerin hedefini, son ölçümünü ve durumunu yazar. Hedef OATA'nın ev akvaryumu
// rehberindendir, türe özgü değildir. Değerlendirme motorundur; bu bileşen yalnız gösterir. Motor 1.22.0 (karar 0048): omurgasızlıda kalsiyum ve
// magnezyum bilgi satırları ("Bilgi", mercanlı akvaryumlar için); yalnız balıklıda KH bilgi satırı ("Bilgi") ve özgül ağırlığın kabul edilebilir alt ucu ("Kabul edilebilir").

const tagTone: Record<StatusTone, string> = {
  good: "bg-emerald-400/10 text-emerald-300",
  warning: "bg-amber-300/10 text-amber-300",
  danger: "bg-red-400/10 text-red-300",
  neutral: "bg-white/[.05] text-[#91a3aa]",
};

export function MarineWaterSection({ marine, latest }: { marine?: MarineWaterAssessment; latest?: WaterParameters }) {
  const { t } = useI18n();
  const fmt = useDisplayFormat();
  if (!marine) return null;
  const c = t.health.marine;
  const units: Partial<Record<MarineRow["parameter"], string>> = c.units;
  const unit = (row: MarineRow) => (units[row.parameter] ? ` ${units[row.parameter]}` : "");
  // Özgül ağırlık her zaman üç ondalıkla yazılır ("1,020"; karar 0048).
  const number = (row: MarineRow, amount: number) => (row.parameter === "specificGravity" ? fmt.specificGravity(amount) : fmt.measurement(amount));
  const value = (row: MarineRow, amount: number) =>
    row.parameter === "temperature" ? fmt.temperature(amount) : `${number(row, amount)}${unit(row)}`;
  const target = (row: MarineRow) => {
    // pH hedefinin iki ucu da en az bir ondalıkla yazılır ("8,0–8,3").
    if (row.parameter === "ph") return [row.min!, row.max!].map((amount) => fmt.number(amount, { minimumFractionDigits: 1, maximumFractionDigits: 3 })).join("–");
    if (row.parameter === "temperature") return `${fmt.temperatureNumber(row.min!)}–${fmt.temperature(row.max!)}`;
    return row.min === undefined ? c.atMost(`${number(row, row.max!)}${unit(row)}`) : `${number(row, row.min)}–${number(row, row.max!)}${unit(row)}`;
  };
  // Kalsiyum ve magnezyum aralıkları mercan içindir; puansız bilgi (karar 0048).
  const coral = (row: MarineRow) => row.parameter === "calcium" || row.parameter === "magnesium";
  const tag = (row: MarineRow) => {
    // Su sayfasındaki kartla aynı karar, aynı söz (src/lib/water-status.ts); kartı olmayan bilgi satırlarının sözü burada.
    const shared = marineReadingStatus(row, latest);
    if (shared) return t.waterStatus[shared.key];
    return row.parameter === "temperature" ? c.status.temperatureInfo : row.parameter === "kh" || coral(row) ? c.status.info : t.waterStatus.speciesDependent;
  };
  const tone = (row: MarineRow) => tagTone[marineReadingStatus(row, latest)?.tone ?? "neutral"];
  const label = (row: MarineRow) => (row.status !== "info" ? c.targetLabel(target(row)) : coral(row) ? c.coralLabel(target(row)) : c.oataLabel(target(row)));
  return (
    <section className="surface mt-5 overflow-hidden" aria-labelledby="marine-water-title">
      <div className="flex gap-3 border-b border-white/[.06] p-5 sm:p-6">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-aqua/10 text-aqua"><Waves size={19} /></span>
        <div className="min-w-0">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 id="marine-water-title" className="mt-1 text-lg font-extrabold">{c.title[marine.profile]}</h2>
          <p className="mt-1 text-[13px] leading-relaxed text-[#91a3aa] sm:text-xs">{c.reason[marine.profile]} {c.source[marine.profile]}</p>
        </div>
      </div>
      <dl className="divide-y divide-white/[.05]">
        {marine.rows.map((row) => (
          <div key={row.parameter} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-3.5 sm:grid-cols-[1fr_auto_auto] sm:px-6">
            <dt className="text-sm font-bold">{c.parameters[row.parameter]}</dt>
            <dd className="text-right text-sm tabular-nums text-[#c7d5d9]">{row.value === undefined ? c.noReading : value(row, row.value)}</dd>
            <dd className="col-span-2 flex flex-wrap items-center gap-x-2 gap-y-1 sm:col-span-1 sm:justify-end">
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${tone(row)}`}>{tag(row)}</span>
              {/* Etiket durumu söyler, yanındaki yazı hedefi; ölçüm yokken de hangi değerin hedeflendiği görünür. */}
              {row.max !== undefined && <span className="text-[11px] text-[#71858d]">{label(row)}</span>}
              {/* Telefonda kendi satırında; rozetin altına bölünmez. */}
              {row.acceptableMin !== undefined && <span className="w-full text-[11px] text-[#71858d] sm:w-auto"><span aria-hidden="true" className="hidden sm:inline">· </span>{c.acceptableFrom(fmt.specificGravity(row.acceptableMin))}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-white/[.06] px-5 py-3.5 text-[12px] leading-relaxed text-[#71858d] sm:px-6 sm:text-[11px]">{c.note[marine.profile]}</p>
    </section>
  );
}
