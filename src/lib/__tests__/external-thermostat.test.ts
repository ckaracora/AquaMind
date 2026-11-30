import { createElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { loadLocaleBundle, messagesFor, type Locale } from "@aquamind/localization";
import { equipmentById } from "@/data/catalog-equipment";
import { withExternalThermostat } from "@/lib/user-equipment-value";
import type { Aquarium, Equipment } from "@/types/aquarium";

// "Harici termostata bağlı" seçeneği (docs/DECISIONS/0051-harici-termostata-bagli-secenegi.md): ekleme penceresi, kart satırı ve düzenleme penceresi.
// Sayfa gerçek bileşen çıktısıyla çizilir; sayfanın ve pencerelerin `useState` değerleri sırayla saklanır, böylece seçim yapılmış hali kurulur.
const store = vi.hoisted(() => ({
  locale: "tr" as Locale, slots: new Map<number, unknown>(), calls: 0, equipment: [] as unknown[], added: [] as unknown[], updated: [] as unknown[],
  submit: undefined as undefined | ((event: unknown) => void), form: undefined as unknown,
}));
vi.mock("react", async (importOriginal) => {
  const react = await importOriginal<typeof import("react")>();
  const useState = (initial: unknown) => {
    const index = store.calls++;
    if (!store.slots.has(index)) store.slots.set(index, initial);
    return [store.slots.get(index), (next: unknown) => store.slots.set(index, next)];
  };
  return { ...react, useState, useEffect: () => {} };
});
const tank: Aquarium = { id: "a", name: "Nano", type: "freshwater", lengthCm: 40, widthCm: 25, heightCm: 25, netVolumeLiters: 20, setupDate: "2026-01-01" };
vi.mock("@/providers/aquarium-provider", () => ({ useAquariums: () => ({ aquariums: [tank], equipment: store.equipment, addEquipment: (item: unknown) => store.added.push(item), updateEquipment: (item: unknown) => store.updated.push(item), removeEquipment: () => {} }) }));
vi.mock("@/providers/i18n-provider", async () => { const { messagesFor: messages } = await import("@aquamind/localization"); return { useI18n: () => ({ t: messages(store.locale), locale: store.locale }) }; });
vi.mock("@/lib/use-display-format", async () => { const { createDisplayFormat: format } = await import("@aquamind/localization"); return { useDisplayFormat: () => format(store.locale, { temperature: "celsius", volume: "liters", dateFormat: "day-first" }) }; });
vi.mock("@/lib/use-equipment-text", () => ({ useEquipmentText: () => (text: string) => text }));
vi.mock("@/components/app-shell", () => ({ AppShell: ({ children }: { children: ReactNode }) => children }));
vi.mock("@/components/page-header", () => ({ PageHeader: () => null }));
vi.mock("@/components/modal-dialog", async () => {
  const { createElement: h } = await vi.importActual<typeof import("react")>("react");
  return { ModalDialog: ({ children }: { children: ReactElement<{ onSubmit?: (event: unknown) => void }> }) => { store.submit = children.props.onSubmit; store.form = children; return h("div", { role: "dialog" }, children); } };
});
const { default: EquipmentPage } = await import("@/app/(app)/equipment/page");
const { ExternalThermostatField, ExternalThermostatRow } = await import("@/components/external-thermostat");
await loadLocaleBundle("en");
await loadLocaleBundle("es");

const AH1002 = "dophin-ah-1002-10";
const AH1001 = "dophin-ah-1001-25";
const record = (catalogId: string, extra: Partial<Equipment> = {}): Equipment => ({ id: "e", aquariumId: "a", catalogId, category: "heater", brand: "Dophin", model: equipmentById(catalogId)!.model, installedAt: "2026-11-30", ...extra });
// Sayfanın durumları: 0 akvaryum, 1 tür, 2 arama, 3 ekleme penceresi, 4 düzenlenen, 5 silinen. Pencerelerin durumları 6'dan başlar.
// Ekleme: 6 tür, 7 elle, 8 marka, 9 arama, 10 model, 11 değer, 12 birim, 13 hata, 14 elle marka, 15 elle model, 16 işaret. Düzenleme: 6 işaret.
const draw = (slots: Record<number, unknown>, equipment: Equipment[] = [], locale: Locale = "tr") => {
  Object.assign(store, { locale, calls: 0, equipment, added: [], updated: [], submit: undefined, slots: new Map(Object.entries(slots).map(([key, value]) => [Number(key), value])) });
  return redraw();
};
const redraw = () => { store.calls = 0; return renderToStaticMarkup(createElement(EquipmentPage)); };
const adding = (model: string, connected = false) => ({ 3: true, 6: "heater", 8: "Dophin", 10: model, 16: connected });
const send = () => {
  vi.stubGlobal("FormData", class { get(key: string) { return key === "installedAt" ? "2026-11-30" : null; } });
  try { store.submit?.({ preventDefault: () => {}, currentTarget: {} }); } finally { vi.unstubAllGlobals(); }
};
/** Penceredeki öğeyi bulur (çizilmemiş bileşen ağacında). */
const find = (node: unknown, match: (element: ReactElement<Record<string, unknown>>) => boolean): ReactElement<Record<string, unknown>> | undefined => {
  if (Array.isArray(node)) { for (const child of node) { const found = find(child, match); if (found) return found; } return undefined; }
  if (!isValidElement(node)) return undefined;
  const element = node as ReactElement<Record<string, unknown>>;
  return match(element) ? element : find(element.props.children, match);
};
const field = () => find(store.form, (element) => element.type === ExternalThermostatField);
const checkbox = /<input type="checkbox"[^>]*>/;

describe("harici termostat seçeneği: form", () => {
  it("ekleme penceresinde yalnız termostatsız ısıtıcıda çıkar, işaretsiz başlar", () => {
    const html = draw(adding(AH1002));
    expect(html.match(checkbox)?.[0]).toContain('name="externalThermostatConnected"');
    expect(html.match(checkbox)?.[0]).not.toContain("checked");
    for (const model of [AH1001, "eheim-thermo-50", ""]) expect(draw(adding(model, true))).not.toMatch(checkbox);
    expect(draw({ 3: true, 6: "filter", 8: "Dophin", 10: "dophin-fc-602", 16: true })).not.toMatch(checkbox);
  });

  it("elle yazılan ad listedeki cihazsa çıkar, listede yoksa çıkmaz", () => {
    expect(draw({ 3: true, 6: "heater", 7: true, 14: "Dophin", 15: "AH-1002 10 W" })).toMatch(checkbox);
    expect(draw({ 3: true, 6: "heater", 7: true, 14: "Dophin", 15: "AH-9999" })).not.toMatch(checkbox);
  });

  it("işaretlenince kayda `true` yazılır; işaretlenmezse alan hiç yazılmaz", () => {
    draw(adding(AH1002));
    (field()!.props.onChange as (checked: boolean) => void)(true);
    expect(redraw().match(checkbox)?.[0]).toContain("checked");
    send();
    expect(store.added).toEqual([expect.objectContaining({ catalogId: AH1002, externalThermostatConnected: true })]);
    draw(adding(AH1002));
    send();
    expect(store.added).toHaveLength(1);
    expect(store.added[0]).not.toHaveProperty("externalThermostatConnected");
  });

  it("cihaz, marka, tür ya da arama değişince işaret sıfırlanır; geri dönülünce işaretsizdir", () => {
    const change = (select: (element: ReactElement<Record<string, unknown>>) => boolean, value: string) => (find(store.form, select)!.props.onChange as (event: unknown) => void)({ target: { value } });
    for (const [select, value] of [
      [(element: ReactElement<Record<string, unknown>>) => element.props.name === "catalogId", AH1001],
      [(element: ReactElement<Record<string, unknown>>) => element.type === "select" && element.props.value === "Dophin", "Eheim"],
      [(element: ReactElement<Record<string, unknown>>) => element.type === "select" && element.props.value === "heater", "filter"],
      [(element: ReactElement<Record<string, unknown>>) => element.props.placeholder === messagesFor("tr").equipment.form.modelSearch, "AH-1001"],
    ] as const) {
      draw(adding(AH1002, true));
      change(select, value);
      expect(store.slots.get(16)).toBe(false);
    }
    draw(adding(AH1002, true));
    change((element) => element.props.name === "catalogId", AH1001);
    redraw();
    change((element) => element.props.name === "catalogId", AH1002);
    expect(redraw().match(checkbox)?.[0]).not.toContain("checked");
    // Bellekte kalmış işaret bile öbür cihazın kaydına yazılmaz.
    draw(adding(AH1001, true));
    send();
    expect(store.added[0]).not.toHaveProperty("externalThermostatConnected");
  });
});

describe("harici termostat seçeneği: var olan kayıt", () => {
  it("kart satırı yalnız ilgili ısıtıcıda çıkar; işareti kullanıcının beyanı diye yazar", () => {
    for (const locale of ["tr", "en", "es"] as const) {
      const texts = messagesFor(locale).equipment.externalThermostat;
      expect(draw({}, [record(AH1002)], locale)).toContain(texts.notMarked);
      expect(draw({}, [record(AH1002, { externalThermostatConnected: true })], locale)).toContain(texts.yours);
      expect(texts.yours).toMatch(/beyan|statement|declaración/);
      expect(texts.help).toMatch(/doğrulanmaz|not verified|no se verifica/);
      const other = draw({}, [record(AH1001, { externalThermostatConnected: true })], locale);
      for (const text of [texts.title, texts.yours, texts.notMarked]) expect(other).not.toContain(text);
    }
    // Geçersiz tür işaretli sayılmaz.
    expect(draw({}, [record(AH1002, { externalThermostatConnected: "true" as unknown as boolean })])).toContain(messagesFor("tr").equipment.externalThermostat.notMarked);
  });

  it("düzenleme penceresinde işaretlenir ve kaldırılır; kaydın öbür alanları aynı kalır", () => {
    const item = record(AH1002, { notes: "not" });
    expect(draw({ 4: item }, [item]).match(checkbox)?.[0]).toContain("data-autofocus");
    (field()!.props.onChange as (checked: boolean) => void)(true);
    redraw();
    send();
    expect(store.updated).toEqual([{ ...item, externalThermostatConnected: true }]);
    const marked = record(AH1002, { externalThermostatConnected: true });
    expect(draw({ 4: marked }, [marked]).match(checkbox)?.[0]).toContain("checked");
    (field()!.props.onChange as (checked: boolean) => void)(false);
    redraw();
    send();
    expect(store.updated).toEqual([record(AH1002)]);
  });

  it("işareti kabul etmeyen kayıttan eski işaret silinir", () => {
    const stale = record(AH1001, { externalThermostatConnected: true });
    expect(withExternalThermostat(stale, equipmentById(AH1001), true)).toEqual(record(AH1001));
    expect(withExternalThermostat(stale, undefined, true)).toEqual(record(AH1001));
    expect(withExternalThermostat(record(AH1002), equipmentById(AH1002), true)).toEqual(record(AH1002, { externalThermostatConnected: true }));
  });
});

describe("harici termostat seçeneği: erişilebilirlik", () => {
  it("kutu etiketine ve açıklamasına bağlı, dokunma alanı ve düğme adı var", () => {
    const html = renderToStaticMarkup(createElement(ExternalThermostatField, { checked: false, onChange: () => {} }));
    const id = /aria-describedby="([^"]+)"/.exec(html)![1];
    expect(html).toContain(`<p id="${id}"`);
    expect(html).toMatch(/<label class="[^"]*min-h-11[^"]*"><input[^>]*>[^<]+<\/label>/);
    store.locale = "tr";
    expect(renderToStaticMarkup(createElement(ExternalThermostatRow, { connected: false, edit: () => {} }))).toContain('aria-label="Harici termostat: Değiştir"');
  });
});
