"use client";

// Tür kartı penceresi (veri sprinti F, 2026-11-14): canlı kartından, canlı seçme penceresindeki türden ve "Bu akvaryuma ne uyar?" listesinden
// açılır. Katalog değerleri hemen görünür; davranış kayıtları ve bakım bilgisi pencere açılınca ayrı parça olarak yüklenir (`import()`), sayfanın
// ilk yüklemesine girmez. Kaynakta yazmayan alanın satırı çizilmez (src/lib/species-card.ts). Pencere sayfanın sonuna çizilir (portal): başka bir
// pencerenin içinden açıldığında onun üstünde durur ve klavyeyi o işler (src/lib/dialog-focus.ts).
// 2026-11-29: "Bakım zorluğu" (kaynaklı değer ve kaynağı; yoksa katalogdan çıkan "dikkat isteyen noktalar", not değildir), "Karıştırılabilir türler"
// (yalnız kaynak yazdıysa) ve "Benzer bakım isteyen türler" (katalogdan hesaplanır, src/lib/similar-species.ts). Benzer ya da karıştırılan türe
// dokununca aynı pencerede o türün kartı açılır; "… kartına dön" önceki karta döner.
import { useEffect, useId, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ChevronRight, ExternalLink, Info, X } from "lucide-react";
import { ModalDialog } from "@/components/modal-dialog";
import { SecondarySourceNote } from "@/components/secondary-source-note";
import type { SpeciesProfile } from "@/data/catalog-species";
import type { BehaviorRecord } from "@/data/species-behavior";
import type { SpeciesCare } from "@/data/species-care";
import { attentionPoints, behaviorSummary, cardSources, CARE_TEXT_FIELDS, confusedSpecies, hasCareInfo, sourcedDifficulty, type AttentionPoint } from "@/lib/species-card";
import { useDisplayFormat } from "@/lib/use-display-format";
import { useSpeciesCareText } from "@/lib/use-species-care-text";
import { useI18n } from "@/providers/i18n-provider";

/**
 * Pencere açılınca yüklenen kayıtlar. `similar`: benzer bakım isteyen türler (sırası hesaptan). `profiles`: karıştırılan türlerden katalogda olanların
 * kayıtları (kimliğe göre); katalogda olmayan ya da doğrulanmamış tür bağlantısız yazılır.
 */
export interface CardData { behavior?: BehaviorRecord[]; care?: SpeciesCare; similar?: SpeciesProfile[]; profiles?: Record<string, SpeciesProfile> }

/** Davranış, bakım kayıtları ve katalog; modüller bir kez yüklenir, sonraki kartlar bellekteki modülü kullanır. */
async function loadCardData(id: string): Promise<CardData> {
  const [{ speciesBehavior }, { speciesCare }, { speciesById, speciesCatalog, isVerifiedSpeciesProfile }, { similarSpecies }] = await Promise.all([
    import("@/data/species-behavior"), import("@/data/species-care"), import("@/data/catalog-species"), import("@/lib/similar-species"),
  ]);
  const care = speciesCare[id];
  const profiles: Record<string, SpeciesProfile> = {};
  for (const entry of care?.confusedWith ?? []) {
    const profile = entry.speciesId ? speciesById(entry.speciesId) : undefined;
    if (profile && isVerifiedSpeciesProfile(profile)) profiles[profile.id] = profile;
  }
  return { behavior: speciesBehavior[id], care, similar: similarSpecies(id, speciesCatalog, (speciesId) => speciesBehavior[speciesId]).map((entry) => entry.profile), profiles };
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return <div className="grid gap-0.5 py-2.5 sm:grid-cols-[11rem_1fr] sm:gap-3"><dt className="text-[11px] font-bold text-[#71858d] sm:text-[10px]">{label}</dt><dd className="text-[13px] leading-relaxed text-[#d7e2e5] sm:text-xs">{children}</dd></div>;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mt-5 border-t border-white/[.06] pt-4"><h3 className="text-sm font-extrabold">{title}</h3>{children}</section>;
}

export function SpeciesCardDialog({ profile: initial, close }: { profile: SpeciesProfile; close: () => void }) {
  const careText = useSpeciesCareText();
  const { catalogText } = useI18n();
  const titleId = useId();
  // Benzer ya da karıştırılan türden açılan kartlar: son eleman görünen karttır; boşsa çağıranın verdiği tür.
  const [trail, setTrail] = useState<SpeciesProfile[]>([]);
  useEffect(() => { setTrail([]); }, [initial.id]);
  const profile = trail.at(-1) ?? initial;
  const previous = trail.length > 1 ? trail[trail.length - 2] : trail.length === 1 ? initial : undefined;
  // Yeni kart açılınca pencere başa kayar ve odak başlığa gelir (telefonda uzun kartın ortasında kalınmasın).
  const show = (next: SpeciesProfile[]) => {
    setTrail(next);
    requestAnimationFrame(() => {
      const title = document.getElementById(titleId);
      title?.closest<HTMLElement>("[role=dialog]")?.scrollTo({ top: 0 });
      title?.focus({ preventScroll: true });
    });
  };
  const [state, setState] = useState<{ id: string; data?: CardData; failed: boolean }>({ id: profile.id, failed: false });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setState({ id: profile.id, failed: false });
    loadCardData(profile.id)
      .then((data) => { if (active) setState({ id: profile.id, data, failed: false }); })
      .catch(() => { if (active) setState({ id: profile.id, failed: true }); });
    return () => { active = false; };
  }, [profile.id, attempt]);
  const data = state.id === profile.id ? state.data : undefined;
  const failed = state.id === profile.id && state.failed;
  return createPortal(<ModalDialog close={close} labelledBy={titleId}>
    <SpeciesCardContent profile={profile} titleId={titleId} data={data} failed={failed} retry={() => setAttempt((value) => value + 1)} close={close} careText={careText}
      openSpecies={(next) => { if (next.id !== profile.id) show([...trail, next]); }}
      back={previous ? { name: catalogText(previous.commonName) ?? previous.commonName, onClick: () => show(trail.slice(0, -1)) } : undefined} />
  </ModalDialog>, document.body);
}

type CardMessages = ReturnType<typeof useI18n>["t"]["livestock"]["card"];

/** "Dikkat isteyen noktalar" maddesinin metni; sayı, hacim ve aralık ekranın biçimleyicisiyle. */
function attentionText(point: AttentionPoint, a: CardMessages["attention"], fmt: ReturnType<typeof useDisplayFormat>): string {
  const range = ([low, high]: [number, number], write: (value: number) => string) => `${write(low)}–${write(high)}`;
  switch (point.kind) {
    case "saltwaterOnly": return a.saltwaterOnly;
    case "noFreshwater": return a.noFreshwater(point.saltwaterToo);
    case "largeVolume": return a.largeVolume(fmt.volume(point.volumeL));
    case "speciesOnly": return a.speciesOnly;
    case "conspecificAll": return a.conspecificAll;
    case "predatory": return a.predatory;
    case "largeGroup": return a.largeGroup(fmt.number(point.count));
    case "narrowTemperature": return a.narrowTemperature(`${range(point.range, (value) => fmt.temperatureNumber(value))} ${fmt.temperatureSymbol}`);
    case "narrowPh": return a.narrowPh(range(point.range, (value) => fmt.measurement(value)));
  }
}

/** Kaynak bağlantısı ("Kaynak: Ad" ve dış bağlantı simgesi); telefonda 44 piksellik dokunma alanı. */
function SourceLink({ name, url, label }: { name: string; url: string; label: (name: string) => string }) {
  return <a href={url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 text-[11px] font-bold text-aqua hover:underline sm:min-h-0 sm:text-[10px]">{label(name)}<ExternalLink size={11} aria-hidden="true" /></a>;
}

/** Başka bir türün kartını açan satır: çevrilmiş ad ve bilimsel ad; `open` yoksa düz yazı. */
function SpeciesLink({ name, scientificName, open, openLabel }: { name?: string; scientificName?: string; open?: () => void; openLabel: string }) {
  const body = <span className="min-w-0 flex-1">{name && <span className="block break-words text-[13px] font-bold text-[#d7e2e5] sm:text-xs">{name}</span>}{scientificName && <span className="block break-words text-[11px] italic text-[#91a3aa] sm:text-[10px]">{scientificName}</span>}</span>;
  if (!open) return <div className="flex min-h-11 items-center gap-2 py-1.5">{body}</div>;
  return <button type="button" onClick={open} aria-label={openLabel} className="flex min-h-11 w-full items-center gap-2 rounded-xl py-1.5 text-left hover:bg-white/[.03]">{body}<ChevronRight size={15} aria-hidden="true" className="shrink-0 text-aqua" /></button>;
}

/**
 * Kartın içeriği. `data` yüklenene kadar yoktur (davranış bölümü "yükleniyor" yazar). `careText` bakım metnini ekranın diline çevirir; çevirisi
 * olmayan metin gösterilmez. `openSpecies` verilirse benzer ve karıştırılan türler o türün kartını açar; `back` önceki karta dönüş düğmesidir.
 */
export function SpeciesCardContent({ profile, titleId, data, failed, retry, close, careText, openSpecies, back }: {
  profile: SpeciesProfile; titleId: string; data?: CardData; failed: boolean; retry: () => void; close: () => void; careText: (text: string) => string | undefined;
  openSpecies?: (profile: SpeciesProfile) => void; back?: { name: string; onClick: () => void };
}) {
  const { t, catalogText, locale } = useI18n();
  const c = t.livestock.card;
  const fmt = useDisplayFormat();
  const name = catalogText(profile.commonName) ?? profile.commonName;
  const range = (low: number, high: number, write: (value: number) => string) => (low === high ? write(low) : `${write(low)}–${write(high)}`);
  const summary = data ? behaviorSummary(profile, data.behavior) : undefined;
  const sources = cardSources(profile, data?.behavior, data?.care);
  // Katalog notları ve kaynağın koşulu katalog metnidir: çevirisi olmayan dilde gösterilmez (ürün sahibi kararı 2026-10-30).
  const communityNote = profile.communityCaution ? catalogText(profile.communityCaution) : undefined;
  const husbandryNote = profile.husbandryCaution ? catalogText(profile.husbandryCaution) : undefined;
  const care = data && hasCareInfo(data.care) ? data.care : undefined;
  const difficulty = sourcedDifficulty(data?.care);
  const attention = data && !difficulty ? attentionPoints(profile, data.behavior) : [];
  const confused = confusedSpecies(data?.care);
  const similar = data?.similar ?? [];
  const nameOf = (other: SpeciesProfile) => catalogText(other.commonName) ?? other.commonName;
  const careTexts = care ? CARE_TEXT_FIELDS.map((field) => [field, care[field] ? careText(care[field]) : undefined] as const).filter((entry): entry is readonly [typeof entry[0], string] => entry[1] !== undefined) : [];
  const hardness = care?.hardnessDgh;
  const careRows = Boolean(careTexts.length || care?.lifespan || care?.swimLevels?.length || hardness);
  // İkinci kademe (karar 0045): kabul edilen kaynakların yazmadığı hacim ya da uzunluk birkaç hobi kaynağının ortak değeri; değerin yanında kısa bilgi.
  const secondary = profile.secondarySources ?? {};
  return <>
    {back && <button type="button" onClick={back.onClick} className="-mt-1 mb-2 inline-flex min-h-11 min-w-11 max-w-full items-center gap-1.5 text-[13px] font-bold text-aqua hover:underline sm:text-xs"><ArrowLeft size={14} aria-hidden="true" className="shrink-0" /><span className="truncate">{c.backTo(back.name)}</span></button>}
    <div className="mb-4 flex justify-between gap-3"><div className="min-w-0"><p className="eyebrow text-aqua">{c.eyebrow}</p><h2 id={titleId} tabIndex={-1} className="mt-1 text-xl font-extrabold outline-none">{name}</h2><p className="mt-1 text-[11px] italic text-[#71858d] sm:text-[10px]">{profile.scientificName}</p></div><button type="button" onClick={close} aria-label={t.common.close} className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[.04] text-[#71858d] sm:size-9"><X size={17} /></button></div>
    <section><h3 className="text-sm font-extrabold">{c.catalogTitle}</h3><dl className="mt-1 divide-y divide-white/[.05]">
      <Row label={c.adultSize}>{fmt.number(profile.adultSizeCm)} cm</Row>
      <Row label={c.minVolume}>{fmt.volume(profile.minVolumeL)}{profile.additionalVolumePerAnimalL ? <span className="block text-[11px] text-[#91a3aa] sm:text-[10px]">{c.extraVolume(fmt.volume(profile.additionalVolumePerAnimalL))}</span> : null}{secondary.minVolumeL?.length ? <SecondarySourceNote urls={secondary.minVolumeL} /> : null}</Row>
      {profile.minTankLengthCm !== undefined && <Row label={c.minLength}>{fmt.number(profile.minTankLengthCm)} cm{secondary.minTankLengthCm?.length ? <SecondarySourceNote urls={secondary.minTankLengthCm} /> : null}</Row>}
      <Row label={c.minGroup}>{c.count(profile.minGroup)}</Row>
      <Row label={c.temperature}>{range(profile.temperature[0], profile.temperature[1], (value) => fmt.temperatureNumber(value))} {fmt.temperatureSymbol}</Row>
      {profile.ph && <Row label={c.ph}>{range(profile.ph[0], profile.ph[1], (value) => fmt.measurement(value))}</Row>}
      {profile.flow && <Row label={c.flow}>{c.flows[profile.flow]}</Row>}
    </dl></section>
    {data && <Section title={c.difficultyTitle}>
      {difficulty ? <div className="mt-2"><p className="text-[13px] font-bold leading-relaxed text-[#d7e2e5] sm:text-xs">{c.difficulties[difficulty.value]}</p><SourceLink name={difficulty.source.name} url={difficulty.source.url} label={c.source} /></div> : <>
        <p className="mt-2 text-[13px] leading-relaxed text-[#91a3aa] sm:text-xs">{c.difficultyUnknown}</p>
        {attention.length > 0 && <div className="mt-3 rounded-xl border border-white/[.06] bg-white/[.025] p-3">
          <p className="text-[11px] font-extrabold text-[#91a3aa] sm:text-[10px]">{c.attentionTitle}</p>
          <ul className="mt-1.5 space-y-1.5">{attention.map((point) => <li key={point.kind} className="flex gap-2 text-[13px] leading-relaxed text-[#d7e2e5] sm:text-xs"><span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-amber-300/80" /><span className="min-w-0">{attentionText(point, c.attention, fmt)}</span></li>)}</ul>
          <p className="mt-2 text-[11px] leading-relaxed text-[#71858d] sm:text-[10px]">{c.attentionNote}</p>
        </div>}
      </>}
    </Section>}
    <Section title={c.behaviorTitle}>
      {summary ? <>
        {summary.lines.length > 0 && <ul className="mt-2 space-y-2.5">{summary.lines.map((line, index) => {
          const condition = line.condition ? catalogText(line.condition) : undefined;
          return <li key={`${line.kind}-${index}`} className="text-[13px] leading-relaxed sm:text-xs"><p className="font-bold text-[#d7e2e5]">{line.conflict && <span className="mr-1.5 rounded-full bg-amber-300/10 px-2 py-0.5 text-[11px] font-extrabold text-amber-300 sm:text-[10px]">{c.conflict}</span>}{c.behavior[line.kind]}</p>{condition && <p className="mt-0.5 text-[#91a3aa]">{condition}</p>}{line.source && <p className="mt-0.5 text-[11px] text-[#71858d] sm:text-[10px]">{c.source(line.source)}</p>}{line.secondaryUrls && <SecondarySourceNote urls={line.secondaryUrls} />}</li>;
        })}</ul>}
        {summary.unknown && <div className="mt-2 flex gap-2.5 rounded-xl border border-sky-300/15 bg-sky-300/[.04] p-3"><Info size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-sky-300" /><div><p className="text-[13px] font-bold sm:text-xs">{c.behaviorUnknown}</p><p className="mt-0.5 text-[11px] leading-relaxed text-[#91a3aa] sm:text-[10px]">{c.behaviorUnknownHelp}</p></div></div>}
      </> : <p className="mt-2 text-[13px] text-[#71858d] sm:text-xs">{failed ? c.loadFailed : c.loading}</p>}
      {failed && <button type="button" onClick={retry} className="mt-2 min-h-11 min-w-11 rounded-xl border border-aqua/25 px-4 py-2.5 text-xs font-extrabold text-aqua hover:bg-aqua/10 sm:min-h-0 sm:min-w-0">{t.common.retry}</button>}
      {(communityNote || husbandryNote) && <div className="mt-3 rounded-xl border border-white/[.06] bg-white/[.025] p-3"><p className="text-[11px] font-extrabold text-[#91a3aa] sm:text-[10px]">{c.sourceNote}</p>{[communityNote, husbandryNote].filter(Boolean).map((note) => <p key={note} className="mt-1 text-[13px] leading-relaxed text-[#c9d6da] sm:text-xs">{note}</p>)}</div>}
    </Section>
    {care && careRows && <Section title={c.careTitle}><dl className="mt-1 divide-y divide-white/[.05]">
      {careTexts.map(([field, text]) => <Row key={field} label={c.careLabels[field]}>{text}</Row>)}
      {care.lifespan && <Row label={c.careLabels.lifespan}>{c.lifespanValue(fmt.number(care.lifespan.years[0]), fmt.number(care.lifespan.years[1]), care.lifespan.qualifier)}</Row>}
      {care.swimLevels && care.swimLevels.length > 0 && <Row label={c.careLabels.swimLevel}>{care.swimLevels.map((level) => c.swimLevels[level]).join(", ")}</Row>}
      {hardness && <Row label={c.careLabels.hardness}>{c.hardnessValue(hardness[0] === null ? undefined : fmt.number(hardness[0]), hardness[1] === null ? undefined : fmt.number(hardness[1]))}<span className="block text-[11px] text-[#71858d] sm:text-[10px]">{c.hardnessNote}</span></Row>}
    </dl></Section>}
    {confused.length > 0 && <Section title={c.confusedTitle}>
      <p className="mt-1 text-[11px] leading-relaxed text-[#91a3aa] sm:text-[10px]">{c.confusedNote}</p>
      {confused.map((group) => <div key={group.source.url}><ul className="mt-1 divide-y divide-white/[.05]">{group.species.map((entry, index) => {
        const other = entry.speciesId ? data?.profiles?.[entry.speciesId] : undefined;
        // Yaygın ad Türkçedir (çevirisi yok): yalnız Türkçe ekranda; katalogdaki türde katalogun çevrilmiş adı.
        const label = other ? nameOf(other) : locale === "tr" ? entry.commonName : undefined;
        const scientific = entry.scientificName ?? other?.scientificName;
        if (!label && !scientific) return null;
        return <li key={`${entry.speciesId ?? entry.scientificName ?? entry.commonName}-${index}`}><SpeciesLink name={label} scientificName={scientific} open={other && openSpecies ? () => openSpecies(other) : undefined} openLabel={c.openFor(label ?? scientific ?? "")} /></li>;
      })}</ul>
      <SourceLink name={group.source.name} url={group.source.url} label={c.source} /></div>)}
    </Section>}
    {similar.length > 0 && <Section title={c.similarTitle}>
      <p className="mt-1 text-[11px] leading-relaxed text-[#91a3aa] sm:text-[10px]">{c.similarNote}</p>
      <ul className="mt-1 divide-y divide-white/[.05]">{similar.map((other) => <li key={other.id}><SpeciesLink name={nameOf(other)} scientificName={other.scientificName} open={openSpecies ? () => openSpecies(other) : undefined} openLabel={c.openFor(nameOf(other))} /></li>)}</ul>
    </Section>}
    {sources.sources.length > 0 && <Section title={c.sourcesTitle}><ul className="mt-1 flex flex-wrap gap-x-4">{sources.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 text-[13px] font-bold text-aqua hover:underline sm:text-xs">{source.name}<ExternalLink size={12} aria-hidden="true" /></a></li>)}</ul>{sources.verifiedAt && <p className="text-[11px] text-[#71858d] sm:text-[10px]">{c.verifiedAt(fmt.calendarDate(sources.verifiedAt))}</p>}</Section>}
  </>;
}

/** Tür kartını açan küçük düğme (simge ve "Tür kartı" yazısı); 44 piksellik dokunma alanı. */
export function SpeciesCardButton({ name, onClick }: { name: string; onClick: () => void }) {
  const { t } = useI18n();
  return <button type="button" onClick={onClick} aria-label={t.livestock.card.openFor(name)} className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-aqua/25 px-3 text-[11px] font-extrabold text-aqua hover:bg-aqua/10 sm:text-[10px]"><Info size={13} aria-hidden="true" />{t.livestock.card.open}</button>;
}
