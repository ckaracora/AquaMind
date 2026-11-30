import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { speciesById } from "@/data/catalog-species";
import { speciesCare } from "@/data/species-care";
import { SPECIES_CARE_EVIDENCE_MARKER, speciesCareEvidence } from "@/data/species-care-evidence";

// Zorluk ve karıştırılan türlerin kanıtı (2026-11-29): her dolu alanın kaynak sayfasından özgün alıntısı vardır; alıntılar tarayıcıya gitmez.

const root = resolve(__dirname, "../../..");
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const isCalendarDate = (value: string) => ISO_DATE.test(value) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
const evidenceFor = (id: string, field: "difficulty" | "confusedWith") => speciesCareEvidence.filter((entry) => entry.speciesId === id && entry.field === field);
/** Durağan ya da dinamik içe aktarma ve `require`; yorumdaki dosya adı sayılmaz. */
const IMPORTS_EVIDENCE = /(?:from\s*|import\s*\(\s*|require\s*\(\s*)["'][^"']*species-care-evidence/;

describe("tür bakım bilgisinin kanıtı", () => {
  it("zorluğu dolu her türün kaynak adresiyle aynı adresten alıntısı var", () => {
    const missing: string[] = [];
    for (const [id, care] of Object.entries(speciesCare)) {
      if (!care.difficulty) continue;
      const entries = evidenceFor(id, "difficulty");
      if (!entries.length) missing.push(id);
      for (const entry of entries) expect(entry.sourceUrl, `${id} zorluk kaynağı`).toBe(care.sources.difficulty);
    }
    expect(missing, "alıntısız zorluk kaydı").toEqual([]);
  });

  it("karıştırılan her türün kendi alıntısı var: aynı bilimsel ad, aynı adres; sahipsiz ya da yinelenen kanıt yok; tür bağlantısı katalogla uyuşur", () => {
    for (const [id, care] of Object.entries(speciesCare)) {
      if (!care.confusedWith) continue;
      expect(care.confusedWith.length, `${id} boş liste`).toBeGreaterThan(0);
      const key = (name: string | null | undefined, url: string) => `${name} ${url}`;
      const entries = evidenceFor(id, "confusedWith").map((entry) => key(entry.confusedScientificName, entry.sourceUrl));
      expect(new Set(entries).size, `${id} yinelenen kanıt`).toBe(entries.length);
      expect(new Set(entries), `${id} karıştırılan tür kanıtı`).toEqual(new Set(care.confusedWith.map((other) => key(other.scientificName, other.sourceUrl))));
      for (const other of care.confusedWith) {
        expect(other.scientificName !== null || Boolean(other.commonName) || Boolean(other.speciesId), `${id}: adı olmayan karıştırılan tür`).toBe(true);
        expect(other.speciesId, `${id}: kendisiyle karıştırılmaz`).not.toBe(id);
        expect(other.scientificName, `${id}: kendisiyle karıştırılmaz`).not.toBe(speciesById(id)?.scientificName);
        expect(other.sourceUrl, `${id} kaynak adresi`).toMatch(/^https:\/\//);
        if (other.speciesId) {
          const target = speciesById(other.speciesId);
          expect(other.speciesId, `${id}: kendi kaydına bağlantı`).not.toBe(id);
          expect(Boolean(target && (target.scientificName === other.scientificName || target.aliases?.includes(other.scientificName ?? ""))), `${id}: bağlantı tam bilimsel ad ya da katalog eş adı olmalı`).toBe(true);
        }
      }
    }
  });

  it("her kanıt kaydı geçerli: alıntı dolu, tarih takvimde ve gelecekte değil, adres http(s), alan bakım kaydında dolu", () => {
    const today = new Date().toISOString().slice(0, 10);
    for (const entry of speciesCareEvidence) {
      const label = `${entry.speciesId}.${entry.field}`;
      expect(entry.quote.trim().length, `${label} alıntı`).toBeGreaterThan(0);
      expect(isCalendarDate(entry.accessedAt), `${label} tarih ${entry.accessedAt}`).toBe(true);
      expect(entry.accessedAt <= today, `${label} gelecek tarih`).toBe(true);
      expect(entry.sourceUrl, label).toMatch(/^https?:\/\/\S+$/);
      expect(speciesCare[entry.speciesId]?.[entry.field], `${label}: bakım kaydında alan yok (sahipsiz kanıt)`).toBeDefined();
    }
  });

  it("uygulama kodu kanıt dosyasını içe aktarmaz (alıntılar tarayıcıya gitmez)", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const full = join(dir, name);
        if (statSync(full).isDirectory()) { if (name !== "__tests__" && name !== "node_modules") walk(full); continue; }
        if (!/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(name) || /\.test\./.test(name) || full.endsWith("species-care-evidence.ts")) continue;
        if (IMPORTS_EVIDENCE.test(readFileSync(full, "utf8"))) offenders.push(relative(root, full));
      }
    };
    for (const dir of ["src", "packages"]) walk(join(root, dir));
    expect(offenders).toEqual([]);
    expect(readFileSync(join(root, "scripts/check-locale-bundle.cjs"), "utf8")).toContain(SPECIES_CARE_EVIDENCE_MARKER);
  });
});
