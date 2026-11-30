"use client";

import { FormEvent, Suspense, useId, useMemo, useState } from "react";
import { Activity, Check, ChevronDown, CircleGauge, Droplets, FlaskConical, Plus, Thermometer, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { temperatureToCelsius, type DisplayFormat, type Messages } from "@aquamind/localization";
import { AppShell } from "@/components/app-shell";
import { ModalDialog } from "@/components/modal-dialog";
import { PageHeader } from "@/components/page-header";
import { statusTones } from "@/components/parameter-card";
import { ADD_PARAM } from "@/lib/aquarium-links";
import { selectedAquarium } from "@/lib/aquarium-selection";
import { useCatalogLookup } from "@/lib/use-catalog-lookup";
import { chartHasValues, chartSegments } from "@/lib/water-chart";
import { useDisplayFormat } from "@/lib/use-display-format";
import { MARINE_TARGETS, marineProfileFor, type MarineProfile } from "@aquamind/compatibility-engine";
import { parameterStatuses, pendingStatus, unavailableStatus, type ParameterStatus } from "@/lib/water-status";
import { useAquariums } from "@/providers/aquarium-provider";
import { useI18n } from "@/providers/i18n-provider";
import type { AquariumType, WaterParameters } from "@/types/aquarium";

const inputClass = "mt-1.5 w-full rounded-xl border border-white/[.08] bg-[#09171e] px-3 py-3 text-sm outline-none focus:border-aqua/60";
type ReadingKey = Exclude<keyof WaterParameters, "id" | "aquariumId" | "measuredAt">;
// Ölçüm alanları ve birimleri; alan adları dil dosyasındadır (`t.water.fields[key]`).
const fields: Array<[ReadingKey, string]> = [
  ["temperature", "°C"], ["ph", ""], ["gh", "dGH"], ["kh", "dKH"], ["tds", "ppm"],
  ["ammonia", "ppm"], ["nitrite", "ppm"], ["nitrate", "ppm"], ["phosphate", "ppm"], ["iron", "ppm"],
  ["calcium", "mg/L"], ["magnesium", "mg/L"], ["specificGravity", "SG"],
];
/**
 * Yalnız omurgasızlı deniz akvaryumunda girilen ve özette gösterilen ölçümler (motor 1.22.0, karar 0048). Özgül ağırlık bu kümede değildir:
 * ölçüm penceresi onu tatlı suda sormaz; tatlı suda özet ve geçmiş onu yalnız kayıtlı değer varsa gösterir.
 */
const invertebrateOnly: ReadonlySet<ReadingKey> = new Set(["calcium", "magnesium"]);
const fieldsFor = (profile: MarineProfile | undefined) => fields.filter(([key]) => profile === "invertebrates" || !invertebrateOnly.has(key));

// Sıcaklık ayarlardaki birimde (°C/°F) gösterilir ve girilir, kayda °C yazılır; diğer ölçümler dilin ondalık ayırıcısıyla yazılır
// (docs/DECISIONS/0021-dil-altyapisi.md).
const unitFor = (fmt: DisplayFormat, key: ReadingKey, unit: string) => key === "temperature" ? fmt.temperatureSymbol : unit;
const infoRange = (fmt: DisplayFormat, [min, max]: readonly [number, number]) => `${fmt.measurement(min)}–${fmt.measurement(max)} mg/L`;
const shownValue = (fmt: DisplayFormat, key: ReadingKey, value: number | undefined) =>
  value === undefined ? undefined : key === "temperature" ? fmt.temperatureNumber(value) : key === "specificGravity" ? fmt.specificGravity(value) : fmt.measurement(value);

export default function WaterPage() {
  const { t } = useI18n();
  return <Suspense fallback={<AppShell><PageHeader title={t.navigation.items.water}/><div className="grid min-h-[60vh] place-items-center text-sm text-[#71858d]">{t.water.loading}</div></AppShell>}><WaterContent/></Suspense>;
}

function WaterContent() {
  const searchParams = useSearchParams();
  const { aquariums, waterReadings, livestock, addWaterReading } = useAquariums();
  const fmt = useDisplayFormat();
  const { t } = useI18n();
  // Telefonda ölçüm geçmişi tablo yerine kart olarak gösterilir (11 sütunluk tablo yana kaydırılmadan okunmuyordu); masaüstünde tablo aynı.
  const formatReadingDate = (date: string) => fmt.date(date, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  const initialId = searchParams.get("aquarium");
  const [selectedId, setSelectedId] = useState(initialId ?? "");
  // Akvaryum sayfasındaki "Ölçüm ekle" pencereyi doğrudan açar (`?add=1`, src/lib/aquarium-links.ts).
  const [showForm, setShowForm] = useState(() => searchParams.get(ADD_PARAM) === "1");
  // Seçili akvaryum her çizimde güncel listeden türetilir (src/lib/aquarium-selection.ts): adresteki akvaryum (`?aquarium=`) listede varsa o,
  // yoksa ilki. Sağlayıcı ilk çizimde örnek veriyle başlar; ilk çizimde saklanan kimlik kullanıcının akvaryumları gelince listede
  // kalmayabilir. Akvaryum yoksa pencere açılmaz, boş durum görünür; ölçüm örnek verideki ya da boş bir akvaryum kimliğiyle yazılamaz.
  const aquarium = selectedAquarium(aquariums, selectedId);
  const aquariumId = aquarium?.id ?? "";
  const readings = useMemo(() => waterReadings.filter((item) => item.aquariumId === aquariumId).sort((a, b) => +new Date(b.measuredAt) - +new Date(a.measuredAt)), [aquariumId, waterReadings]);
  const latest = readings[0];
  // Kart etiketleri ana sayfayla aynı kuraldan gelir; yalnızca seçili akvaryumdaki türlerin katalog kayıtları yüklenir
  // (docs/DECISIONS/0016-gereken-katalog-kayitlarinin-yuklenmesi.md).
  const animals = useMemo(() => livestock.filter((item) => item.aquariumId === aquariumId), [livestock, aquariumId]);
  const { lookup, failed, retry } = useCatalogLookup(animals, [], Boolean(aquarium));
  const statuses = aquarium ? parameterStatuses(animals, lookup?.speciesForLivestock, latest, aquarium.type, failed ? unavailableStatus : pendingStatus) : undefined;
  const marineProfile = aquarium ? marineProfileFor(aquarium.type, animals) : undefined;
  const shownFields = fieldsFor(marineProfile);
  const freshwater = aquarium?.type === "freshwater";
  const summaryFields = shownFields.filter(([key]) => key !== "specificGravity" || !freshwater || latest?.specificGravity !== undefined);
  // Yalnız balıklı deniz akvaryumunda eskiden kaydedilmiş kalsiyum ve magnezyum silinmez, yalnız geçmişte görünür.
  const historyFields = fields.filter(([key]) => key === "specificGravity" ? !freshwater || readings.some((item) => item.specificGravity !== undefined) : !invertebrateOnly.has(key) || marineProfile === "invertebrates" || (marineProfile === "fishOnly" && readings.some((item) => item[key] !== undefined)));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!aquarium) return;
    const data = new FormData(event.currentTarget);
    const reading: WaterParameters = { id: crypto.randomUUID(), aquariumId: aquarium.id, measuredAt: new Date(String(data.get("measuredAt"))).toISOString() };
    for (const [key] of shownFields) { const value = data.get(key); if (value !== null && value !== "") Object.assign(reading, { [key]: key === "temperature" ? temperatureToCelsius(Number(value), fmt.temperatureUnit) : Number(value) }); }
    addWaterReading(reading); setShowForm(false);
  }

  return <AppShell><PageHeader title={t.navigation.items.water}/><div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow mb-2 text-aqua">{t.water.eyebrow}</p><h1 className="text-2xl font-extrabold sm:text-3xl">{t.navigation.items.water}</h1><p className="mt-2 text-sm text-[#71858d]">{t.water.description}</p></div><div className="flex gap-2"><label className="relative flex-1 sm:min-w-52"><select value={aquariumId} onChange={(e) => setSelectedId(e.target.value)} className="min-h-11 w-full appearance-none rounded-xl border border-white/[.08] bg-panel px-4 py-3 pr-9 text-xs font-bold outline-none sm:min-h-0">{aquariums.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-[#71858d]"/></label><button onClick={() => setShowForm(true)} disabled={!aquarium} className="flex min-h-11 min-w-11 items-center gap-2 rounded-xl bg-aqua px-4 py-3 text-xs font-extrabold text-ink disabled:opacity-40 sm:min-h-0 sm:min-w-0"><Plus size={16}/>{t.common.addReading}</button></div></div>

    {!aquarium ? <div className="surface p-12 text-center text-sm text-[#71858d]">{t.water.noAquarium}</div> : <>
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4"><ValueCard icon={Thermometer} label={t.common.temperature} value={shownValue(fmt, "temperature", latest?.temperature)} unit={fmt.temperatureSymbol} status={statuses?.temperature}/><ValueCard icon={FlaskConical} label={t.water.fields.ph} value={shownValue(fmt, "ph", latest?.ph)} status={statuses?.ph}/>{aquarium.type==="freshwater"?<ValueCard icon={CircleGauge} label={t.water.fields.tds} value={shownValue(fmt, "tds", latest?.tds)} unit="ppm" status={statuses?.tds}/>:<ValueCard icon={CircleGauge} label={t.water.fields.specificGravity} value={shownValue(fmt, "specificGravity", latest?.specificGravity)} unit="SG" status={statuses?.specificGravity}/>}<ValueCard icon={Activity} label={t.water.nitrate} value={shownValue(fmt, "nitrate", latest?.nitrate)} unit="ppm" status={statuses?.nitrate}/></div>
      {failed && <p role="status" className="-mt-2 mb-5 text-[11px] text-amber-300">{t.common.speciesRangesFailed} <button type="button" onClick={retry} className="-my-3.5 inline-flex min-h-11 min-w-11 items-center font-bold underline underline-offset-2">{t.common.retry}</button></p>}
      <div className="grid gap-5 xl:grid-cols-[1.25fr_.8fr]">
        <section className="surface p-5 sm:p-6"><div className="mb-6"><p className="eyebrow">{t.water.trendEyebrow}</p><h2 className="mt-1 text-lg font-extrabold">{t.water.trendTitle}</h2></div><WaterChart readings={[...readings].reverse().slice(-8)}/></section>
        <section className="surface p-5 sm:p-6"><p className="eyebrow">{t.water.summaryEyebrow}</p><h2 className="mt-1 text-lg font-extrabold">{t.water.summaryTitle}</h2><div className="mt-5 grid grid-cols-2 gap-2">{summaryFields.slice(2).map(([key,unit]) => <div key={key} className="rounded-xl bg-white/[.025] p-3"><p className="text-[11px] sm:text-[9px] font-bold text-[#586e77]">{t.water.fields[key]}</p><p className="mt-1 text-sm font-extrabold">{shownValue(fmt, key, latest?.[key]) ?? "—"} <span className="text-[11px] sm:text-[9px] text-[#647981]">{unitFor(fmt, key, unit)}</span></p>{invertebrateOnly.has(key) && <span className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] sm:text-[8px] font-extrabold uppercase ${statusTones.neutral}`}>{t.health.marine.status.info}</span>}</div>)}</div>{marineProfile === "invertebrates" && <p className="mt-3 text-[12px] leading-relaxed text-[#71858d] sm:text-[11px]">{t.water.marineTargets(infoRange(fmt, MARINE_TARGETS.invertebrates.calciumInfo), infoRange(fmt, MARINE_TARGETS.invertebrates.magnesiumInfo))}</p>}</section>
      </div>
      <section className="surface mt-5 overflow-hidden"><div className="flex items-center justify-between border-b border-white/[.06] p-5 sm:p-6"><div><p className="eyebrow">{t.water.historyEyebrow}</p><h2 className="mt-1 text-lg font-extrabold">{t.water.historyTitle}</h2></div><span className="text-[11px] sm:text-[10px] font-bold text-[#647981]">{t.common.recordCount(readings.length)}</span></div><div className="divide-y divide-white/[.035] sm:hidden">{readings.map((r) => { const measured = historyFields.filter(([key]) => r[key] !== undefined); return <div key={r.id} className="px-5 py-4"><p className="text-xs font-bold">{formatReadingDate(r.measuredAt)}</p>{measured.length ? <dl className="mt-3 grid grid-cols-3 gap-x-3 gap-y-3">{measured.map(([key, unit]) => <div key={key} className="min-w-0"><dt className="text-[11px] font-bold text-[#586e77]">{t.water.fields[key]}</dt><dd className="mt-0.5 text-sm font-bold text-[#91a3aa]">{shownValue(fmt, key, r[key])}{unitFor(fmt, key, unit) && <span className="ml-1 text-[11px] font-normal text-[#647981]">{unitFor(fmt, key, unit)}</span>}</dd></div>)}</dl> : <p className="mt-2 text-xs text-[#647981]">{t.water.noValues}</p>}</div>; })}</div><div className="hidden overflow-x-auto sm:block"><table className="w-full min-w-[850px] text-left text-xs"><thead><tr className="border-b border-white/[.06] text-[11px] sm:text-[9px] uppercase tracking-wider text-[#586e77]"><th className="px-5 py-3">{t.common.date}</th>{historyFields.map(([key]) => <th key={key} className="px-3 py-3">{t.water.fields[key]}</th>)}</tr></thead><tbody>{readings.map((r) => <tr key={r.id} className="border-b border-white/[.035] last:border-0"><td className="whitespace-nowrap px-5 py-4 font-bold">{formatReadingDate(r.measuredAt)}</td>{historyFields.map(([key]) => <td key={key} className="px-3 py-4 text-[#91a3aa]">{shownValue(fmt, key, r[key]) ?? "—"}</td>)}</tr>)}</tbody></table></div>{!readings.length && <div className="p-10 text-center text-xs text-[#647981]">{t.water.noReadings}</div>}</section>
    </>}
  </div>{showForm && aquarium && <MeasurementForm aquariumName={aquarium.name} aquariumType={aquarium.type} marineProfile={marineProfile} onClose={() => setShowForm(false)} onSubmit={submit}/>}</AppShell>;
}

/** Ölçüm penceresindeki kutunun adı: açık ad varsa o (ör. "Nitrat (NO₃)"), yoksa tablodaki ad. */
const formLabel = (t: Messages, key: ReadingKey) => (t.water.formFields as Partial<Record<ReadingKey, string>>)[key] ?? t.water.fields[key];

function ValueCard({ icon: Icon, label, value, unit = "", status = pendingStatus }: { icon: typeof Droplets; label: string; value?: string; unit?: string; status?: ParameterStatus }) { const { t } = useI18n(); return <div className="surface flex flex-col p-4 sm:p-5"><div className="mb-5 flex flex-wrap items-start justify-between gap-2"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-aqua/10 text-aqua"><Icon size={18}/></span><span className={`rounded-full px-2 py-1 text-[11px] sm:text-[8px] font-extrabold sm:uppercase ${statusTones[status.tone]}`}>{t.waterStatus[status.key]}</span></div><p className="mt-auto text-[11px] sm:text-[10px] font-bold text-[#647981]">{label}</p><p className="mt-1 text-xl font-extrabold">{value ?? "—"} <span className="text-[11px] sm:text-[10px] text-[#71858d]">{unit}</span></p></div>; }

function WaterChart({ readings }: { readings: WaterParameters[] }) {
  const { t } = useI18n();
  // Girilmeyen değer çizilmez (src/lib/water-chart.ts); eskiden boş pH 7, boş sıcaklık 25 °C sayılıyordu.
  if (readings.length < 2 || !chartHasValues(readings)) return <div className="grid h-52 place-items-center rounded-xl border border-dashed border-white/10 text-xs text-[#647981]">{t.water.chartNeedsTwo}</div>;
  const ph = chartSegments(readings, "ph", 5, 9);
  const temperature = chartSegments(readings, "temperature", 20, 30);
  const line = (points: Array<{ x: number; y: number }>) => points.map(({ x, y }) => `${x},${y}`).join(" ");
  return <div><svg viewBox="0 0 100 100" className="h-52 w-full overflow-visible"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22d3c5" stopOpacity=".25"/><stop offset="1" stopColor="#22d3c5" stopOpacity="0"/></linearGradient></defs>{[20,40,60,80].map(y=><line key={y} x1="8" x2="92" y1={y} y2={y} stroke="rgba(255,255,255,.06)" strokeWidth=".4"/>)}{ph.map((points, index) => points.length > 1 ? <polyline key={`ph-${index}`} points={line(points)} fill="none" stroke="#22d3c5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> : <circle key={`ph-${index}`} cx={points[0].x} cy={points[0].y} r="1.2" fill="#22d3c5"/>)}{temperature.map((points, index) => points.length > 1 ? <polyline key={`t-${index}`} points={line(points)} fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="2 2" strokeLinecap="round"/> : <circle key={`t-${index}`} cx={points[0].x} cy={points[0].y} r="1" fill="#fbbf24"/>)}</svg><div className="flex justify-center gap-5 text-[11px] sm:text-[9px] font-bold"><span className="text-aqua">— {t.water.fields.ph}</span><span className="text-amber-300">-- {t.common.temperature}</span></div></div>;
}

function MeasurementForm({ aquariumName, aquariumType, marineProfile, onClose, onSubmit }: { aquariumName: string; aquariumType: AquariumType; marineProfile: MarineProfile | undefined; onClose: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) { const titleId = useId(); const fmt = useDisplayFormat(); const { t } = useI18n(); return <ModalDialog close={onClose} labelledBy={titleId} width="max-w-2xl"><form onSubmit={onSubmit}><div className="mb-6 flex items-start justify-between"><div><p className="eyebrow text-aqua">{aquariumName}</p><h2 id={titleId} className="mt-1 text-xl font-extrabold">{t.water.formTitle}</h2></div><button type="button" onClick={onClose} aria-label={t.common.close} className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[.04] text-[#71858d] sm:size-9"><X size={17}/></button></div><label className="text-xs font-bold text-[#91a3aa]">{t.common.dateTime}<input required name="measuredAt" type="datetime-local" defaultValue={new Date(Date.now() - new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)} className={inputClass}/></label><p className="mt-4 text-[11px] sm:text-[10px] text-[#71858d]">{t.water.formHint}</p><div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">{fieldsFor(marineProfile).filter(([key]) => key !== "specificGravity" || aquariumType !== "freshwater").map(([key,unit]) => { const hint = key === "calcium" ? MARINE_TARGETS.invertebrates.calciumInfo : key === "magnesium" ? MARINE_TARGETS.invertebrates.magnesiumInfo : undefined; const hintId = hint && `${titleId}-${key}`; return <div key={key}><label className="block text-[11px] sm:text-[10px] font-bold text-[#91a3aa]">{formLabel(t, key)}<div className="relative"><input name={key} type="number" inputMode="decimal" step="any" min="0" placeholder="—" aria-describedby={hintId} className={`${inputClass} pr-10`}/><span className="absolute right-3 top-5 text-[11px] sm:text-[8px] text-[#586e77]">{unitFor(fmt, key, unit)}</span></div></label>{hint && <p id={hintId} className="mt-1 text-[11px] leading-snug text-[#71858d]">{t.health.marine.coralLabel(infoRange(fmt, hint))}</p>}</div>; })}</div><div className="mt-7 flex justify-end gap-2"><button type="button" onClick={onClose} className="min-h-11 min-w-11 rounded-xl border border-white/[.08] px-5 py-3 text-xs font-bold text-[#91a3aa] sm:min-h-0 sm:min-w-0">{t.common.cancel}</button><button className="flex min-h-11 min-w-11 items-center gap-2 rounded-xl bg-aqua px-5 py-3 text-xs font-extrabold text-ink sm:min-h-0 sm:min-w-0"><Check size={16}/>{t.common.save}</button></div></form></ModalDialog>; }
