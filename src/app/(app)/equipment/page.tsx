"use client";
import { FormEvent, useEffect, useId, useMemo, useState } from "react";
import { ChevronDown, Filter, LampDesk, PencilLine, Plus, Search, SlidersHorizontal, Trash2, UserRound, Waves, Wind, X, Zap } from "lucide-react";
import { acceptsExternalThermostat } from "@aquamind/compatibility-engine";
import { AppShell } from "@/components/app-shell";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { ExternalThermostatField, ExternalThermostatRow } from "@/components/external-thermostat";
import { ModalDialog } from "@/components/modal-dialog";
import { PageHeader } from "@/components/page-header";
import { equipmentBrandsForCategory, equipmentById, profileForEquipment, technicalDataReady } from "@/data/catalog-equipment";
import { visibleEquipmentModels } from "@/lib/equipment-model-search";
import { addRequested } from "@/lib/aquarium-links";
import { selectedAquarium } from "@/lib/aquarium-selection";
import { equipmentSpecsText, profileSpecsText } from "@/lib/equipment-text";
import { localIsoDate } from "@/lib/local-date";
import { useDisplayFormat } from "@/lib/use-display-format";
import { useEquipmentText } from "@/lib/use-equipment-text";
import { parseUserValue, userValueField, userValueHint, userValueText, withExternalThermostat, withUserValue, type FlowUnit, type UserValueField, type UserValueTexts } from "@/lib/user-equipment-value";
import { useAquariums } from "@/providers/aquarium-provider";
import { useI18n } from "@/providers/i18n-provider";
import type { Aquarium, Equipment } from "@/types/aquarium";
// Ekipman türleri; adları dil dosyasındadır (`t.equipment.categories[category]`).
const categories: Equipment["category"][] = ["filter", "lighting", "heater", "co2", "uv", "air_pump", "dosing_pump", "other"];
/** Elle girilen değerin metinleri dile ve sayı biçimine bağlanır (src/lib/user-equipment-value.ts). */
function useUserValueTexts(): UserValueTexts { const { t } = useI18n(); const fmt = useDisplayFormat(); return { messages: t.equipment.userValue, number: (value) => fmt.number(value) }; }
const field = "mt-1.5 w-full rounded-xl border border-white/[.08] bg-[#09171e] px-3 py-3 text-sm outline-none focus:border-aqua/60";
export default function EquipmentPage() { const { aquariums, equipment, addEquipment, updateEquipment, removeEquipment } = useAquariums(); const fmt = useDisplayFormat(); const { t } = useI18n(); const equipmentText = useEquipmentText(); const [selectedId, setSelectedId] = useState(""); const [category, setCategory] = useState<"all" | Equipment["category"]>("all"); const [query, setQuery] = useState(""); const [open, setOpen] = useState(false); const [editing, setEditing] = useState<Equipment>(); const [removing, setRemoving] = useState<Equipment>(); useEffect(() => { const requested = new URLSearchParams(location.search).get("aquarium"); if (requested && aquariums.some(a => a.id === requested))
    setSelectedId(requested); }, [aquariums]);
  // Akvaryum sayfasındaki "Ekipman ekle" pencereyi doğrudan açar (`?add=1`, src/lib/aquarium-links.ts).
  useEffect(() => { if (addRequested(location.search)) setOpen(true); }, []);
  // Seçili akvaryum her çizimde güncel listeden türetilir (src/lib/aquarium-selection.ts): sağlayıcı ilk çizimde örnek veriyle başlar,
  // saklanan kimlik kullanıcının akvaryumları gelince listede kalmayabilir. Akvaryum yoksa pencere açılmaz, boş durum görünür.
  const aquarium = selectedAquarium(aquariums, selectedId); const aquariumId = aquarium?.id ?? ""; const editingAquarium = editing && aquariums.find(a => a.id === editing.aquariumId);
  const base = equipment.filter(e => e.aquariumId === aquariumId); const items = useMemo(() => base.filter(e => category === "all" || e.category === category).filter(e => `${e.brand ?? ""} ${e.model ?? ""}`.toLowerCase().includes(query.toLowerCase())), [base, category, query]); return <AppShell><PageHeader title={t.navigation.items.equipment}/><div className="mx-auto max-w-[1200px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10"><div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow mb-2 text-aqua">{t.equipment.eyebrow}</p><h1 className="text-2xl font-extrabold sm:text-3xl">{t.navigation.items.equipment}</h1><p className="mt-2 text-sm text-[#71858d]">{t.equipment.description}</p></div><div className="flex gap-2"><label className="relative flex-1 sm:min-w-52"><select value={aquariumId} onChange={e => setSelectedId(e.target.value)} className="min-h-11 w-full appearance-none rounded-xl border border-white/[.08] bg-panel px-4 py-3 pr-9 text-xs font-bold outline-none sm:min-h-0">{aquariums.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-[#71858d]"/></label><button onClick={() => setOpen(true)} disabled={!aquarium} className="flex min-h-11 min-w-11 items-center gap-2 rounded-xl bg-aqua px-4 py-3 text-xs font-extrabold text-ink disabled:opacity-40 sm:min-h-0 sm:min-w-0"><Plus size={16}/>{t.equipment.add}</button></div></div>{!aquarium ? <div className="surface p-12 text-center text-sm text-[#71858d]">{t.water.noAquarium}</div> : <><div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4"><Summary icon={SlidersHorizontal} label={t.equipment.total} value={base.length}/><Summary icon={Waves} label={t.equipment.categories.filter} value={base.filter(e => e.category === "filter").length}/><Summary icon={LampDesk} label={t.equipment.categories.lighting} value={base.filter(e => e.category === "lighting").length}/><Summary icon={Zap} label={t.equipment.otherSystems} value={base.filter(e => !["filter", "lighting"].includes(e.category)).length}/></div><div className="mb-5 flex flex-col gap-3 sm:flex-row sm:justify-between"><div className="flex gap-1 overflow-x-auto">{(["all", ...categories] as const).map(k => <button key={k} onClick={() => setCategory(k)} className={`min-h-11 min-w-11 shrink-0 rounded-xl px-3 py-2.5 text-[11px] sm:text-[10px] font-bold sm:min-h-0 sm:min-w-0 ${category === k ? "bg-aqua/10 text-aqua" : "bg-white/[.025] text-[#647981]"}`}>{k === "all" ? t.common.all : t.equipment.categories[k]}</button>)}</div><label className="relative"><Search size={15} className="absolute left-3 top-3 text-[#586e77]"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.equipment.search} className="w-full rounded-xl border border-white/[.07] bg-panel py-2.5 pl-9 pr-3 text-xs outline-none sm:w-60"/></label></div>{items.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(item => <article key={item.id} className="surface p-5"><div className="mb-5 flex items-start justify-between"><span className="grid size-11 place-items-center rounded-xl bg-aqua/10 text-aqua"><EquipmentIcon category={item.category}/></span><span className="rounded-full bg-white/[.04] px-2 py-1 text-[11px] sm:text-[8px] font-bold text-[#71858d]">{t.equipment.categories[item.category]}</span></div><h2 className="text-base font-extrabold">{item.brand || t.equipment.noBrand}</h2><p className="mt-1 text-xs text-[#91a3aa]">{item.model || t.equipment.noModel}</p><div className="mt-5 rounded-xl bg-white/[.025] p-3"><p className="text-[11px] sm:text-[8px] font-bold uppercase tracking-wider text-[#586e77]">{t.equipment.specs}</p><p className="mt-1 text-[11px] text-[#91a3aa]">{equipmentSpecsText(profileForEquipment(item), item.specifications, equipmentText, t.equipment.specSummary, fmt) || t.equipment.noSpecs}</p></div><UserValueRow item={item} edit={() => setEditing(item)}/>{acceptsExternalThermostat(profileForEquipment(item)) && <ExternalThermostatRow connected={item.externalThermostatConnected === true} edit={() => setEditing(item)}/>}<div className="mt-4 flex items-center justify-between border-t border-white/[.05] pt-3"><p className="text-[11px] sm:text-[9px] text-[#586e77]">{t.equipment.installedOn(fmt.calendarDate(item.installedAt))}</p><button type="button" onClick={() => setRemoving(item)} aria-label={t.equipment.remove} className="-m-[15px] grid size-11 place-items-center rounded-xl text-[#586e77] hover:text-red-400"><Trash2 size={14}/></button></div></article>)}</div> : <Empty />}</>}</div>{open && aquarium && <EquipmentForm aquarium={aquarium} initialCategory={category === "all" ? "filter" : category} close={() => setOpen(false)} add={item => { addEquipment(item); setOpen(false); }}/>}{editing && editingAquarium && <UserValueDialog aquarium={editingAquarium} item={editing} close={() => setEditing(undefined)} save={item => { updateEquipment(item); setEditing(undefined); }}/>}{removing && <ConfirmDialog title={t.common.confirmRemove([removing.brand, removing.model].filter(Boolean).join(" ") || t.equipment.categories[removing.category])} text={t.common.cannotUndo} confirmLabel={t.common.delete} close={() => setRemoving(undefined)} confirm={() => removeEquipment(removing.id)}/>}</AppShell>; }
function Summary({ icon: Icon, label, value }: {
    icon: typeof Filter;
    label: string;
    value: number;
}) { return <div className="surface p-4"><Icon size={17} className="mb-4 text-aqua"/><p className="text-2xl font-extrabold">{value}</p><p className="mt-1 text-[11px] sm:text-[9px] font-bold uppercase tracking-wider text-[#647981]">{label}</p></div>; }
function EquipmentIcon({ category }: {
    category: Equipment["category"];
}) { const Icon = category === "lighting" ? LampDesk : category === "air_pump" ? Wind : category === "filter" ? Waves : Zap; return <Icon size={21}/>; }
function Empty() { const { t } = useI18n(); return <div className="surface grid min-h-64 place-items-center text-center"><div><SlidersHorizontal size={38} className="mx-auto mb-3 text-aqua"/><p className="text-sm font-bold">{t.equipment.emptyTitle}</p><p className="mt-1 text-xs text-[#647981]">{t.equipment.emptyText}</p></div></div>; }
// Elle değer girişi (docs/DECISIONS/0017-elle-girilen-ekipman-degerleri.md): katalogda doğrulanmış kapasite verisi olmayan
// filtre, ısıtıcı ve hava motorunda kullanıcı etiketteki değeri girer; sağlık analizi sonucu bu değere dayandığını belirtir.
function UserValueRow({ item, edit }: { item: Equipment; edit: () => void }) {
  const { t } = useI18n();
  const texts = useUserValueTexts();
  const profile = profileForEquipment(item);
  if (!userValueField(item.category, profile)) return null;
  const text = userValueText(item, profile, texts);
  return <div className={`mt-3 flex items-center justify-between gap-3 rounded-xl border p-3 ${text ? "border-aqua/15 bg-aqua/[.05]" : "border-amber-300/15 bg-amber-300/[.06]"}`}>
    <div>
      <p className={`flex items-center gap-1 text-[11px] sm:text-[8px] font-bold uppercase tracking-wider ${text ? "text-aqua" : "text-amber-300"}`}>{text ? <><UserRound size={10}/>{t.equipment.valueRow.yours}</> : t.equipment.valueRow.missing}</p>
      <p className="mt-1 text-[11px] text-[#91a3aa]">{text ?? t.equipment.valueRow.missingHelp}</p>
    </div>
    <button type="button" onClick={edit} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-lg border border-white/[.08] px-2.5 py-1.5 text-[11px] sm:text-[10px] font-bold text-[#91a3aa] hover:text-aqua sm:min-h-0 sm:min-w-0"><PencilLine size={11}/>{text ? t.equipment.valueRow.change : t.equipment.valueRow.enter}</button>
  </div>;
}

function UserValueInput({ valueField, category, volumeL, raw, unit, error, setRaw, setUnit, initialFocus }: {
  valueField: UserValueField;
  category: Equipment["category"];
  volumeL: number;
  raw: string;
  unit: FlowUnit;
  error?: string;
  setRaw: (value: string) => void;
  setUnit: (unit: FlowUnit) => void;
  /** Pencere açılınca odak bu alana gelsin (bkz. src/lib/dialog-focus.ts). Yalnız tek alanlı değer penceresinde kullanılır. */
  initialFocus?: boolean;
}) {
  const fmt = useDisplayFormat();
  const { t } = useI18n();
  const texts = useUserValueTexts();
  const parsed = parseUserValue(raw, valueField, unit, texts);
  const hint = parsed.value !== undefined ? userValueHint(valueField, category, parsed.value, volumeL, texts) : undefined;
  return <div className="rounded-xl border border-aqua/15 bg-aqua/[.05] p-4 sm:col-span-2">
    <label className="text-xs font-bold text-[#91a3aa]">{t.equipment.userValue.fields[valueField.text].label}
      <span className="mt-1.5 flex gap-2">
        <input name="userValue" value={raw} onChange={e => setRaw(e.target.value)} inputMode="decimal" autoComplete="off" placeholder={valueField.kind === "power" ? t.equipment.valueInput.powerPlaceholder : t.equipment.valueInput.flowPlaceholder} aria-invalid={Boolean(error)} data-autofocus={initialFocus ? "" : undefined} className={`${field} mt-0 min-w-0 flex-1`}/>
        {valueField.kind === "flow"
          ? <select value={unit} onChange={e => setUnit(e.target.value as FlowUnit)} aria-label={t.equipment.valueInput.unit} className="shrink-0 rounded-xl border border-white/[.08] bg-[#09171e] px-3 py-3 text-sm outline-none focus:border-aqua/60"><option value="lph">{t.equipment.valueInput.perHourOption}</option><option value="lpm">{t.equipment.valueInput.perMinuteOption}</option></select>
          : <span className="grid shrink-0 place-items-center rounded-xl border border-white/[.08] px-4 text-sm font-bold text-[#91a3aa]">{t.equipment.userValue.watt}</span>}
      </span>
    </label>
    <p className="mt-2 text-[11px] sm:text-[10px] font-normal text-[#71858d]">{t.equipment.userValue.fields[valueField.text].help}</p>
    {valueField.kind === "flow" && category === "filter" && <p className="mt-1 text-[11px] sm:text-[10px] text-[#71858d]">{t.equipment.valueInput.flowNote}</p>}
    {valueField.kind === "flow" && unit === "lpm" && parsed.value !== undefined && <p className="mt-1 text-[11px] sm:text-[10px] text-aqua/80">{t.equipment.valueInput.savedAs(fmt.number(parsed.value))}</p>}
    {error && <p role="alert" className="mt-2 text-[11px] sm:text-[10px] font-bold text-red-400">{error}</p>}
    {!error && hint && <p className="mt-2 text-[11px] sm:text-[10px] text-amber-300">{hint}</p>}
  </div>;
}

function UserValueDialog({ aquarium, item, close, save }: { aquarium: Aquarium; item: Equipment; close: () => void; save: (item: Equipment) => void }) {
  const { t } = useI18n();
  const texts = useUserValueTexts();
  const profile = profileForEquipment(item);
  const valueField = userValueField(item.category, profile);
  // Harici termostat işareti (karar 0051) aynı pencerede düzenlenir.
  const thermostat = acceptsExternalThermostat(profile);
  const [connected, setConnected] = useState(item.externalThermostatConnected === true);
  const current = valueField?.kind === "power" ? item.userPowerW : item.userRatedFlowLph;
  const [raw, setRaw] = useState(current === undefined ? "" : String(current).replace(".", ","));
  const [unit, setUnit] = useState<FlowUnit>("lph");
  const [error, setError] = useState<string>();
  const titleId = useId();
  const descriptionId = useId();
  if (!valueField && !thermostat) return null;
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = valueField ? parseUserValue(raw, valueField, unit, texts) : {};
    if (parsed.error) { setError(parsed.error); return; }
    save(withExternalThermostat(valueField ? withUserValue(item, valueField, parsed.value) : item, profile, connected));
  }
  return <ModalDialog close={close} labelledBy={titleId} describedBy={descriptionId} width="max-w-md"><form onSubmit={submit} noValidate>
    <div className="mb-6 flex justify-between"><div><p className="eyebrow text-aqua">{aquarium.name}</p><h2 id={titleId} className="mt-1 text-xl font-extrabold">{item.brand || t.equipment.noBrand} {item.model}</h2><p id={descriptionId} className="mt-1 text-[11px] sm:text-[10px] text-[#647981]">{valueField ? t.equipment.valueDialogHelp : t.equipment.externalThermostat.dialogHelp}</p></div><button type="button" onClick={close} aria-label={t.common.close} className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[.04] text-[#71858d] sm:size-9"><X size={17}/></button></div>
    <div className="grid gap-4">
      {valueField && <UserValueInput initialFocus valueField={valueField} category={item.category} volumeL={aquarium.netVolumeLiters} raw={raw} unit={unit} error={error} setRaw={value => { setRaw(value); setError(undefined); }} setUnit={next => { setUnit(next); setError(undefined); }}/>}
      {thermostat && <ExternalThermostatField initialFocus={!valueField} checked={connected} onChange={setConnected}/>}
    </div>
    <div className="mt-7 flex justify-end gap-2"><button type="button" onClick={close} className="min-h-11 min-w-11 rounded-xl border border-white/[.08] px-5 py-3 text-xs font-bold text-[#91a3aa] sm:min-h-0 sm:min-w-0">{t.common.cancel}</button><button className="min-h-11 min-w-11 rounded-xl bg-aqua px-5 py-3 text-xs font-extrabold text-ink sm:min-h-0 sm:min-w-0">{t.common.save}</button></div>
  </form></ModalDialog>;
}

function EquipmentForm({ aquarium, initialCategory, close, add }: {
  aquarium: Aquarium;
  initialCategory: Equipment["category"];
  close: () => void;
  add: (item: Equipment) => void;
}) {
  // Önerilen hacim ve hacim uyarısı ayarlardaki birimde (litre/galon) yazılır; debi (L/saat) şimdilik litrede kalır. Katalogdaki teknik
  // bilgi satırı ve kapasite notu katalog metnidir; çevirisi olmayan dilde satırın yerine sayısal özet yazılır, not gösterilmez.
  const fmt = useDisplayFormat();
  const { t } = useI18n(); const equipmentText = useEquipmentText();
  const texts = useUserValueTexts();
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  // Listede olmayan cihaz için kullanıcı marka ve modeli kendisi yazar.
  const [manual, setManual] = useState(false);
  const brands = equipmentBrandsForCategory(selectedCategory);
  // Marka ve model boş başlar; kullanıcı seçer (kullanılabilirlik turu, 2026-11-12, ürün sahibi onayı). Eskiden listedeki ilk model, değeri
  // doğrulanmamış olsa da seçili geliyordu (ör. Oase BioMaster 350) ve hızlıca "Ekle"ye basan, sahip olmadığı cihazı kaydediyordu.
  const [brand, setBrand] = useState("");
  // Marka seçilmeden de model aranabilir (2026-11-14 sprinti; src/lib/equipment-model-search.ts): arama seçili türdeki bütün markalarda arar, model seçilince marka kendiliğinden gelir.
  const [modelQuery, setModelQuery] = useState("");
  // Model araması eş adlara da bakar (eski ya da öbür ülke adı, ör. "S 101"); kayıt listede kendi adıyla bir kez görünür.
  const visibleModels = visibleEquipmentModels(selectedCategory, brand, modelQuery);
  const [selected, setSelected] = useState("");
  const [raw, setRaw] = useState("");
  const [unit, setUnit] = useState<FlowUnit>("lph");
  const [error, setError] = useState<string>();
  const [manualBrand, setManualBrand] = useState("");
  const [manualModel, setManualModel] = useState("");
  // Elle yazılan marka ve model listedeki bir cihazla aynıysa kayıt o cihaza bağlanır; doğrulanmış değeri varsa o kullanılır.
  const typedMatch = manual && manualBrand.trim() && manualModel.trim() ? profileForEquipment({ id: "", aquariumId: aquarium.id, category: selectedCategory, installedAt: "", brand: manualBrand, model: manualModel }) : undefined;
  const profile = manual ? typedMatch : equipmentById(selected);
  const valueField = profile ? userValueField(profile.category, profile) : manual ? userValueField(selectedCategory) : undefined;
  // Harici termostat işareti (karar 0051) cihaza aittir; cihaz değişince sıfırlanır.
  const [connected, setConnected] = useState(false);
  function resetValue() { setRaw(""); setError(undefined); setConnected(false); }
  function changeCategory(next: Equipment["category"]) { setSelectedCategory(next); setBrand(""); setModelQuery(""); setSelected(""); resetValue(); }
  function changeBrand(next: string) { setBrand(next); setModelQuery(""); setSelected(""); resetValue(); }
  // Arama tek bir modele inerse o model seçilir; birden çok model kalırsa liste açık kalır, kullanıcı seçer.
  function changeModelQuery(next: string) { setModelQuery(next); const matches = visibleEquipmentModels(selectedCategory, brand, next); const only = next.trim() && matches.length === 1 ? matches[0] : undefined; setSelected(only?.id ?? ""); if (only && !brand) setBrand(only.brand); resetValue(); }
  // Listeden model seçilince marka o modelin markası olur.
  function chooseModel(id: string) { setSelected(id); const chosen = equipmentById(id); if (chosen && chosen.brand !== brand) setBrand(chosen.brand); resetValue(); }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const parsed = valueField ? parseUserValue(raw, valueField, unit, texts) : {};
    if (parsed.error) { setError(parsed.error); return; }
    const base = { id: crypto.randomUUID(), aquariumId: aquarium.id, installedAt: String(d.get("installedAt")), notes: String(d.get("notes") || "") };
    if (manual && !profile) {
      if (!manualBrand.trim() || !manualModel.trim()) return;
      add(withUserValue({ ...base, category: selectedCategory, brand: manualBrand.trim(), model: manualModel.trim() }, valueField, parsed.value));
      return;
    }
    if (!profile) return;
    add(withExternalThermostat(withUserValue({ ...base, catalogId: profile.id, category: profile.category, brand: profile.brand, model: profile.model, specifications: profile.specifications }, valueField, parsed.value), profile, connected));
  }
  const capacityReady = technicalDataReady(profile);
  const turnover = profile?.category === "filter" && profile.ratedFlowLph ? profile.ratedFlowLph * .65 / aquarium.netVolumeLiters : undefined;
  const mismatch = profile && ((profile.recommendedMinL && aquarium.netVolumeLiters < profile.recommendedMinL) || (profile.recommendedMaxL && aquarium.netVolumeLiters > profile.recommendedMaxL));
  const titleId = useId();
  const descriptionId = useId();
  return <ModalDialog close={close} labelledBy={titleId} describedBy={descriptionId}><form onSubmit={submit}>
    <div className="mb-6 flex justify-between"><div><p className="eyebrow text-aqua">{aquarium.name}</p><h2 id={titleId} className="mt-1 text-xl font-extrabold">{t.equipment.form.title}</h2><p id={descriptionId} className="mt-1 text-[11px] sm:text-[10px] text-[#647981]">{manual ? t.equipment.form.helpManual : t.equipment.form.helpList}</p></div><button type="button" onClick={close} aria-label={t.common.close} className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[.04] text-[#71858d] sm:size-9"><X size={17}/></button></div>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className={`text-xs font-bold text-[#91a3aa] ${manual ? "sm:col-span-2" : ""}`}>{t.equipment.form.type}<select value={selectedCategory} onChange={e => changeCategory(e.target.value as Equipment["category"])} className={field}>{categories.map((key) => <option key={key} value={key}>{t.equipment.categories[key]}</option>)}</select></label>
      {manual ? <>
        <label className="text-xs font-bold text-[#91a3aa]">{t.equipment.form.brand}<input required name="brand" value={manualBrand} onChange={e => { setManualBrand(e.target.value); resetValue(); }} maxLength={60} autoComplete="off" placeholder={t.equipment.form.brandPlaceholder} className={field}/></label>
        <label className="text-xs font-bold text-[#91a3aa]">{t.equipment.form.model}<input required name="model" value={manualModel} onChange={e => { setManualModel(e.target.value); resetValue(); }} maxLength={80} autoComplete="off" placeholder={t.equipment.form.modelPlaceholder} className={field}/></label>
      </> : <>
        <label className="text-xs font-bold text-[#91a3aa]">{t.equipment.form.brand}<select value={brand} onChange={e => changeBrand(e.target.value)} disabled={!brands.length} className={`${field} ${brand ? "" : "text-[#71858d]"}`}><option value="" disabled>{t.equipment.form.chooseBrand}</option>{brands.map(item => <option key={item}>{item}</option>)}</select></label>
        <label className="text-xs font-bold text-[#91a3aa] sm:col-span-2">{t.equipment.form.model}<span className="relative mt-1.5 block"><Search size={15} className="pointer-events-none absolute left-3 top-3.5 text-[#586e77]"/><input value={modelQuery} onChange={e => changeModelQuery(e.target.value)} disabled={!brands.length} placeholder={t.equipment.form.modelSearch} className={`${field} mt-0 pl-9 disabled:opacity-50`}/></span><select required name="catalogId" value={selected} onChange={e => chooseModel(e.target.value)} disabled={!visibleModels.length} className={`${field} disabled:opacity-50 ${selected ? "" : "text-[#71858d]"}`}><option value="" disabled>{visibleModels.length ? t.equipment.form.chooseModel : t.equipment.form.brandFirst}</option>{visibleModels.map(item => <option key={item.id} value={item.id}>{brand ? item.model : `${item.brand} ${item.model}`}</option>)}</select>{modelQuery && !visibleModels.length && <span className="mt-2 block text-[11px] sm:text-[10px] font-normal text-amber-300">{brand ? t.equipment.form.noModelMatch : t.equipment.form.noModelMatchAnyBrand}</span>}</label>
      </>}
      <p className="text-[11px] sm:text-[10px] text-[#71858d] sm:col-span-2">{manual ? t.equipment.form.maybeListed : t.equipment.form.notListed}<button type="button" onClick={() => { setManual(!manual); setManualBrand(""); setManualModel(""); resetValue(); }} className="-my-[14.5px] inline-flex min-h-11 min-w-11 items-center font-bold text-aqua underline-offset-2 hover:underline">{manual ? t.equipment.form.backToList : t.equipment.form.typeManually}</button></p>
      {!manual && !brands.length && <div className="rounded-xl border border-amber-300/15 bg-amber-300/[.06] p-4 text-[11px] sm:text-[10px] text-amber-100/70 sm:col-span-2">{t.equipment.form.noModelsInCategory}</div>}
      {typedMatch && <p className="text-[11px] sm:text-[10px] font-bold text-aqua sm:col-span-2">{t.equipment.form.typedMatch}</p>}
      {profile && <><div className="rounded-xl border border-aqua/15 bg-aqua/[.05] p-4 sm:col-span-2"><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-extrabold">{profile.brand} {profile.model}</p><p className="mt-1 text-[11px] sm:text-[10px] text-[#71858d]">{profileSpecsText(profile, equipmentText, t.equipment.specSummary, fmt)}</p></div><span className={`shrink-0 rounded-full px-2 py-1 text-[11px] sm:text-[8px] font-bold ${capacityReady?"bg-emerald-400/10 text-emerald-400":"bg-amber-300/10 text-amber-300"}`}>{capacityReady?t.equipment.form.dataReady:valueField?t.equipment.form.valueMissing:t.equipment.form.modelListed}</span></div>{(profile.recommendedMinL || profile.recommendedMaxL) && <p className="mt-3 text-[11px] sm:text-[9px] text-aqua/70">{t.equipment.form.recommendedVolume(`${fmt.volumeNumber(profile.recommendedMinL ?? 0)}–${profile.recommendedMaxL !== undefined ? fmt.volumeNumber(profile.recommendedMaxL) : "+"} ${fmt.volumeSymbol}`)}</p>}{profile.category === "filter" && profile.ratedFlowLph && <p className="mt-2 text-[11px] sm:text-[9px] text-[#71858d]">{t.equipment.valueInput.flowNote}</p>}</div>{(!capacityReady || mismatch || (turnover && turnover > 10)) && <div className="rounded-xl border border-amber-300/15 bg-amber-300/[.06] p-4 sm:col-span-2"><p className="text-[11px] sm:text-[10px] font-extrabold text-amber-300">{t.equipment.form.attention}</p>{!capacityReady && valueField && <p className="mt-2 text-[11px] sm:text-[10px] text-amber-100/80">{t.equipment.form.unverified}</p>}{!capacityReady && profile.capacityDataNote && equipmentText(profile.capacityDataNote) && <p className="mt-2 text-[11px] sm:text-[9px] text-amber-100/65">• {equipmentText(profile.capacityDataNote)}</p>}{mismatch && <p className="mt-2 text-[11px] sm:text-[9px] text-amber-100/65">{t.equipment.form.mismatch(fmt.volume(aquarium.netVolumeLiters))}</p>}{turnover && turnover > 10 && <p className="mt-2 text-[11px] sm:text-[9px] text-amber-100/65">{t.equipment.form.strongFlow(fmt.number(turnover, { minimumFractionDigits: 1, maximumFractionDigits: 1 }))}</p>}</div>}</>}
      {valueField && <UserValueInput valueField={valueField} category={profile?.category ?? selectedCategory} volumeL={aquarium.netVolumeLiters} raw={raw} unit={unit} error={error} setRaw={value => { setRaw(value); setError(undefined); }} setUnit={next => { setUnit(next); setError(undefined); }}/>}
      {acceptsExternalThermostat(profile) && <ExternalThermostatField checked={connected} onChange={setConnected}/>}
      {manual && !profile && !valueField && <div className="rounded-xl border border-white/[.08] bg-white/[.025] p-4 text-[11px] sm:text-[10px] text-[#91a3aa] sm:col-span-2">{t.equipment.form.notCounted}</div>}
      {manual && !profile && valueField && <p className="text-[11px] sm:text-[10px] text-[#71858d] sm:col-span-2">{t.equipment.form.emptyValueNote}</p>}
      <label className="text-xs font-bold text-[#91a3aa]">{t.common.setupDate}<input required name="installedAt" type="date" defaultValue={localIsoDate()} className={field}/></label>
      <label className="text-xs font-bold text-[#91a3aa] sm:col-span-2">{t.common.notes}<textarea name="notes" rows={3} className={field}/></label>
    </div>
    <div className="mt-7 flex justify-end gap-2"><button type="button" onClick={close} className="min-h-11 min-w-11 rounded-xl border border-white/[.08] px-5 py-3 text-xs font-bold text-[#91a3aa] sm:min-h-0 sm:min-w-0">{t.common.cancel}</button><button disabled={!manual && !profile} className="min-h-11 min-w-11 rounded-xl bg-aqua px-5 py-3 text-xs font-extrabold text-ink disabled:opacity-40 sm:min-h-0 sm:min-w-0">{t.equipment.form.submit}</button></div>
  </form></ModalDialog>;
}
