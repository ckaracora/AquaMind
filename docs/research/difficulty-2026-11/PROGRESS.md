# Zorluk ve karıştırılan türler araştırması (2026-11): ilerleme

## Amaç

- Katalogdaki 471 canlının bakım zorluğunu (`src/data/species-care.ts` → `difficulty`: `easy` / `notForBeginners` / `expertsOnly`) bugünkü kaynak kuralıyla yeniden taramak. Başlangıçta 41 türde doluydu; sonuç aşağıda "Durum".
- Aynı okumada kaynakta **açıkça** yazan "karıştırılan tür" bilgisini toplamak (alan henüz yok; biçim önerisi aşağıda).
- Dayanak: ürün sahibinin 2026-11-29 onayı (veri dondurması, karar 0039, yalnız bu iş için açıldı). Ön araştırma: depo dışındaki `zorluk-benzer-kapsam.md`.

## Kurallar (özet)

- Hiçbir değer uydurulmaz ya da tahmin edilmez. Kaynak yazmıyorsa alan yoktur.
- Zorluk yalnız düzyazıdaki açık ifadeden gelir ("easy to keep", "not recommended for beginners", "advanced aquarists only", "hardy" gibi; `docs/DATA_SOURCES.md` → "Tür bakım bilgisi alanları").
- Seriously Fish'in "Difficulty: N of 8 measures" kutusu ve yalın "Easy/Moderate/Difficult/Beginner" etiketi zorluk **sayılmaz**. Fishipedia'nın "Difficulty breeding / Difficulté d'élevage / Maintenance difficulty" alanları da kuralda yok: aday dosyalarında yalnız `structuralLabels` olarak, ayrı tutulur (Burak'a sorulabilsin diye).
- Genel sayfa (PFK makalesi, OATA grup kartı) başka türden söz edebilir: cümlenin bu türü andığı okunarak doğrulanmalı (`*NamingSpecies` yalnız ipucu).
- Kaynaklar çelişirse koruyucu olan (daha zor) alınır, çelişki not edilir (ön araştırmanın önerisi; uygulanmadan önce lider onayı).
- Kaynak adresi yalnız kayıttaki adreslerdir; yeni adres ya da başka dil sürümü türetilmez. Engelli sayfa (403, Cloudflare) zorlanmaz.
- Katalog değeri değişikliği riskli iştir: yazandan farklı kontrolcü ve son kapı (`pnpm verify`). Değişiklik ve alıntı `docs/CATALOG_LOG.md`'ye yazılır.

## Başlangıç durumu (1. parti, 2026-11-29)

- Dal `claude/exciting-hugle-670d1d`, `git status --short` temiz, son commit `feaf94d` (Merge pull request #104).
- `pnpm verify` yeşil: tip kontrolü, catalog-flow, health, calculators, audit-catalog temiz; vitest 85 dosya / 1.164 test geçti; `next build` ve dil paketi denetimi geçti. Önceden kırmızı test yok.
- Katalog: 471 canlı; 420 bakım kaydı; 41'inde zorluk dolu (kaynak adresi `sources.difficulty`, tarih yalnız kayıt düzeyinde `verifiedAt` 2026-11-14; alıntı depoda yok).

## Dosyalar

| Dosya | Ne |
|---|---|
| `scripts/difficulty-research/species-index.cjs` | Tür listesi ve kayıtlı kaynak adresleri → `species-index.json` |
| `scripts/difficulty-research/fetch_pages.py` | Kabul edilen bakım kaynakları (`ACCEPTED_CARE_SOURCE`) + FishBase adreslerini depo dışı önbelleğe indirir; site başına tek sıra, 2 sn gecikme, robots.txt, kaldığı yerden devam |
| `scripts/difficulty-research/extract_candidates.py` | Önbellekten aday cümleleri ve yapısal etiketleri çıkarır → `candidates/batch-NN.json` |
| `species-index.json` | 471 tür: kimlik, ad, bilimsel ad, su türü, mevcut zorluk ve kaynağı, bütün kayıtlı adresler (`foundIn`: hangi alandan; `download`: indirilecek mi) |
| `candidates/batch-NN.json` | Parti başına: türler (`sources[]`: adres, sonuç, aday cümle numaraları) ve `pages` (adres başına HTTP durumu, alınma tarihi, `structuralLabels`, `difficultyCandidates`, `confusionCandidates`; her aday önceki/sonraki cümleyle) |

`candidates/` kaynak metin parçaları içerdiği için depoya girmez (`.gitignore`), yalnız yerelde kalır; aşağıdaki betiklerle yeniden üretilir. `verify_decisions.py` bu klasörü ister, önce üretilmelidir.

Önbellek: `%LOCALAPPDATA%\Temp\aquamind-difficulty-cache` (depoya girmez). Yeniden üretmek için:

```
node scripts/difficulty-research/species-index.cjs
py -I scripts/difficulty-research/fetch_pages.py            # önbellekte olanı atlar; --retry-failed ağ hatalarını yeniden dener
py -I scripts/difficulty-research/extract_candidates.py     # bütün partileri yeniden yazar
```

## İndirme sonucu (2026-11-29)

- 471 türün 1.990 kayıtlı adresi var; 1.633'ü (1.236 tekil) kabul edilen bakım kaynağı ya da FishBase, indirildi. 357 adres (mağaza, makale, ikinci kademe hobi siteleri) zorluk için kabul edilen kaynak olmadığından indirilmedi, aday dosyasında "not-downloaded" yazar.
- Tekil adres sonucu: 1.230 açıldı; 5 engelli (fishbase.org, 403); 1 bulunamadı (OATA `Rasboras.pdf`, 404). Robots engeli yok.
- Site site açılan: Seriously Fish 363, FishBase 306 (+5 engel), Fishkeeper 237, Fishipedia 179 (com/fr/es/it), PFK 66, OATA 29 (+1 404), wirbellose.de 22, ScotCat 19, goodeidworkinggroup 4 (2'si PDF, metni çıkarılmadı), meerwasser-lexikon 3, parosphromenus-project 2.
- Kayıtlı adresi olmayan tür: 0. Açılan kabul edilmiş sayfası olmayan tür: 0.

## Aday sayıları (ham, karar değil)

- En az bir zorluk adayı: 395 tür (geniş anahtar listesi; "sensitive", "difficult", "advanced" gibi gürültülü sözcükler dahil). Güçlü ifade (beginner, newcomer, novice, first-time, easy to keep, easily kept, undemanding, hardy, not recommended, unsuitable, experienced, expert, specialised, débutant, principiante, Anfänger…) içeren: 310 tür; bunların 142'sinde cümle ya da çevresi türün adını anıyor.
- En az bir karıştırma adayı: 376 tür (ham). Güçlü ifade (confused, mistaken, told apart, often sold as, misidentified, lookalike, resembles, confondu, ressemble, confundir, verwechselt…): 283 tür; 152'sinde tür adı anılıyor. "Resembles" ve "distinguished" morfoloji tanımlarında da geçer, gürültülüdür.
- Yapısal etiket: Seriously Fish "Difficulty" kutusu 302 türde (Moderate 166, Easy 99, Difficult 26, Beginner 11); Fishipedia zorluk/dayanıklılık alanı 114 türde.

## Partiler

Sıra `species-index.json`'daki kimlik sırası (alfabetik). Mevcut 41 dolu tür kendi partisinde yeniden kontrol edilir (`currentDifficulty`).

| Parti | Tür aralığı | Tür | Durum | Sonuç dosyası | Denetim |
|---|---|---|---|---|---|
| 0 | Kurulum, indirme, aday çıkarma | 471 | Bitti (2026-11-29) | `candidates/batch-01..06.json` | Gerekmez (karar yok) |
| 1 | `adolfos-cory` … `blue-shadow-mosura-shrimp` | 79 | Bitti (2026-11-30) | `decisions/batch-01.json` | `audit/batch-01-claude.md` |
| 2 | `blue-spotted-bristlenose-l059a` … `emperor-tetra` | 79 | Bitti (2026-11-30) | `decisions/batch-02.json` | `audit/batch-02-claude.md` |
| 3 | `empire-gudgeon` … `livingstonii-cichlid` | 79 | Bitti (2026-11-30) | `decisions/batch-03.json` | `audit/batch-03-claude.md` |
| 4 | `long-tentacle-anemone` … `piquiti-peacock-bass` | 79 | Bitti (2026-11-30) | `decisions/batch-04.json` | `audit/batch-04-claude.md` |
| 5 | `platy` … `silver-tip-tetra` | 79 | Bitti (2026-11-30) | `decisions/batch-05.json` | `audit/batch-05-claude.md` |
| 6 | `six-banded-barb` … `zebra-pleco-l046` | 76 | Bitti (2026-11-30) | `decisions/batch-06.json` | `audit/batch-06-claude.md` |

## Kaldığı yerden devam

1. Bu dosyada "Bekliyor" olan ilk partiyi al; durumunu "Sürüyor" yap.
2. `candidates/batch-NN.json` içindeki her tür için `sources[].difficultyCandidateIdx` ve `confusionCandidateIdx` numaralı cümleleri `pages[url]` altında oku (önceki/sonraki cümleyle). Gerekirse önbellekteki sayfayı aç (`fetch_pages.py`'deki `key(url)` = adresin SHA-1'i, `.html`).
3. Kurala uyan açık ifade varsa: değer, kaynak adresi, alıntı (harfi harfine), alınma tarihi. Yoksa "kaynakta zorluk ifadesi yok". Karıştırma için yalnız kaynağın açıkça yazdığı tür (bilimsel adıyla), katalogda varsa kimliği.
4. Sonucu `results/batch-NN.json` (ya da `.md`) olarak yaz, bu tabloya dosyayı ve sayıları ekle. Katalog dosyasına yazma, kontrol turundan ve lider onayından sonradır.
5. Denetim sütununa kontrolcünün adını ve sonucunu yaz.

## Açık kalanlar

- Veri biçimi: bugünkü kayıtta alıntı ve alan düzeyinde tarih yok; genişletme önerisi lider kararında (1. parti raporu).
- "Karıştırılan türler" alanı yok; biçim önerisi lider kararında.
- 5 FishBase sayfası (fishbase.org 403) ve 2 PDF (goodeid) elle okunmadı; FishBase'te zorluk alanı yok, etkisi küçük.
- Fishipedia'nın İngilizce sayfasında "Maintenance difficulty" alanı "Reproduction protocol" bölümünde de geçiyor; hangisinin bakım zorluğu olduğu belirsiz (`section` alanı yazıldı).

## Durum: BİTTİ (2026-11-30)

- Altı partinin kararları ve denetimi bitti: `decisions/batch-01..06.json`, `audit/batch-01..06-claude.md`, `audit/consistency.md`, `audit/devin-2026-11-30.md`. Sonuç dosyası planlandığı gibi `results/` değil `decisions/` altındadır.
- `src/data/species-care.ts` ve `species-care-evidence.ts` dosyalarına işlendi, Devin denetimiyle düzeltildi: ilk işte zorluk 99 tür (76 `easy`, 21 `notForBeginners`, 2 `expertsOnly`; 99'u alıntılı), karıştırılabilir tür 153 türde 232 kayıt. Kayıt: `docs/CATALOG_LOG.md` 2026-11-30, karar 0050.
- Kapsam: 471 tür tarandı; `species-index.json` taranan 471 türün listesidir. İlk taramanın dışında kalan 13 balık (Canberk'in dalından paket 2, PR #106; `main` `ad21446` ile katalog 484 tür) `docs/research/difficulty-2026-11-ek/` içinde aynı kurallarla işlendi; ek paket sonrası toplam zorluk 99 tür, karıştırılabilir tür 161 türde 244 kayıt.
- Yukarıdaki parti tablosu ve "Kaldığı yerden devam" tarihseldir.

## Durum (tarihsel lider notu, 2026-11-29 17:30)
- Kararlar: parti 1-4 Gemini 4 Argon (high) ile yazıldı: decisions/batch-01..04.json. Alıntılar betikle birebir doğrulandı (verify_decisions.py 1-4 temiz). Zorluk dolu: 28 / 25 / 16 / 24.
- Parti 5-6: Gemini 5 saatlik limit doldu; Claude Opus ile yazılacak (limit 19:09'da açılır).
- Anlam denetimi: henüz yok. Plan: parti 1-4'ü Claude Opus (Gemini'ye karşı firma), parti 5-6'yı Codex denetler (Codex 19:44'te açılır). Codex'in parti 1 denetimi limitten yarıda kaldı; yalnız verify_decisions.py yazıldı.
- Kod: benzer türler, dikkat noktaları, karıştırılabilir türler ekranı ve kanıt dosyası yazıldı (src/lib/similar-species.ts, src/lib/species-card.ts, src/components/species-card.tsx, src/data/species-care-evidence.ts). Hedefli testler geçti; pnpm verify koşulmadı.
- Sonra: kararları species-care.ts + species-care-evidence.ts'e işle, son kapı, PR.
