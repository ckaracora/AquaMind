# AquaMind mimarisi

Son güncelleme: 2026-11-21 (karar 0047: herkese açık tür sayfaları; uygulama ekranları `src/app/(app)/` altında kendi kök yerleşimiyle, adresleri aynı; herkese açık sayfalar `src/app/(public)/<dil>/` altında, aşağıda "Herkese açık sayfalar"); 2026-11-14 (motor 1.20.0, kural seti 1.17.0, karar 0045: ikinci kademe (çapraz kontrollü hobi kaynakları) değerleri canlı ve bitki kaydında `secondarySources`, davranış kaydında `tier: "secondary"`; yeni dosya ya da parça yok, alan katalog parçalarına kendiliğinden girer; kısa bilgi `src/components/secondary-source-note.tsx`); 2026-11-12 (motor 1.17.0, kural seti 1.14.0, karar 0042: deniz akvaryumunda özgül ağırlığın sınır bandı, güvenli aralığın bir okuma basamağı dışı kesin tehlike değil sarı uyarı; `MARINE_SPECIFIC_GRAVITY_DANGER_LIMITS`); 2026-11-12 (motor 1.16.0, kural seti 1.13.0, karar 0041: karides yeme uyarısı kaynağın kapsamına göre, yalnız balıklı deniz akvaryumunda özgül ağırlık 1,017–1,025, canlısız akvaryumda amonyak ve nitrit "dikkat"; davranış kaydına `smallShrimpOnly` alanı); 2026-11-12 (motor 1.15.0, kural seti 1.12.0, karar 0040: canlı riski uyarıları genel sonucu en fazla "dikkat" yapar, fırsatçı avcının uyarısı kırmızı); 2026-11-11 (motor 1.14.0, kural seti 1.11.0, karar 0037; kontrol sırasında uyarı sınırlarının sayı biçimi düzeltildi); 2026-11-03 (karar 0036: Supabase bırakıldı, giriş sistemi ve veritabanı 4. aşamada kendimizce kurulacak; aşama sırası değişti, aşağıda "Phase planı"); 2026-11-01 (Phase 1A: `supabase/` klasörü, ilk migration ve yerel yetki testleri — `docs/DECISIONS/0033-cekirdek-sema-ve-yetki.md`; hedef mimaride geliştirme ortamı: Docker gerektirmeyen yerel test veritabanı ve Phase 1'in 1A–1D paketleri — `docs/DECISIONS/0032-docker-gerektirmeyen-gelistirme-yolu.md`); 2026-10-30 (deniz suyu hedefleri: motor 1.13.0, `src/marine.ts`, sonuçta `marineWater`; sağlık analizinde "Deniz suyu" bölümü `src/components/marine-water.tsx`; su değeri kartları aynı değerlendirmeyi `src/lib/water-status.ts` üzerinden kullanır, tatlı su dışındaki akvaryumda ana sayfa ve akvaryum sayfası TDS yerine özgül ağırlığı gösterir — `docs/DECISIONS/0030-deniz-suyu-hedefleri.md`); 2026-10-29 (bitki etiketleri sağlık analizinde: motor 1.12.0, bitki kartı etiket uyarılarını kendi listesine almaz — `docs/DECISIONS/0028-bitki-etiketleri-saglik-analizinde.md`); 2026-10-28 (bitki uyarıları: motorun ayrı girişi `@aquamind/compatibility-engine/plants`, dil paketinin ayrı girişi `@aquamind/localization/plant-warnings`, `src/lib/plant-warning-text.ts` ve `src/components/plant-warnings.tsx` — `docs/DECISIONS/0025-bitki-uyarilari.md`; veri kapsamı raporu: `scripts/data-coverage.cjs` ve `src/lib/data-coverage.ts`, `docs/DATA_COVERAGE.md`; bitki sayfasında katalogdan seçme: `Plant` kaydına isteğe bağlı `catalogId`, bitki kataloğu `src/lib/use-plant-catalog.ts` ile ayrı parça olarak yüklenir — `docs/DECISIONS/0024-bitki-secme.md`); 2026-10-11 (elle girilen ekipman değerleri: `Equipment` kaydına isteğe bağlı iki alan ve `src/lib/user-equipment-value.ts` — `docs/DECISIONS/0017-elle-girilen-ekipman-degerleri.md`); 2026-10-07 (sayfa hızı 2: sağlık sayfası ve ana sayfa yalnızca gereken katalog parçalarını yükler — `docs/DECISIONS/0016-gereken-katalog-kayitlarinin-yuklenmesi.md`; sayfa hızı 1: katalog tür/ekipman modüllerine ayrıldı, aramalar dizinlendi, sağlık analizi sonradan yükleniyor — `docs/DECISIONS/0015-katalog-modulleri-ve-sayfa-hizi.md`); 2026-10-03 (motor 1.7.0 — salyangoz uyarısı; motor 1.6.0 — alan uyarısının şiddeti; aynı gün Canberk'in `b1fb27d` katalog işinin ikinci entegrasyonu ve motor 1.5.0 — taban ısıtıcısı; 2026-09-29'da motor 1.4.0 — kaynaklı tür davranış verisi `src/data/species-behavior.ts`; önceki büyük güncelleme 2026-09-03, Issue #8 — yerel depolama bütünlüğü). Bu belge iki bölümden oluşur: **mevcut yapı** (depoda bugün olan) ve **hedef mimari** (planlanan, henüz uygulanmamış). Planlanan kısımlar tamamlanmış gibi gösterilmez.

## Mevcut yapı (Phase 0B sonrası)

Depo, kökünde çalışan Next.js 15 web uygulamasını barındıran bir pnpm çalışma alanıdır. Web uygulaması `apps/web` altına taşınmamıştır; bu ayrı ve onaylı bir görevdir (bkz. `docs/DECISIONS/0001-web-uygulamasi-kokte-kalir.md`).

| Yer | İçerik | Notlar |
|---|---|---|
| `src/` | Next.js App Router uygulaması, bileşenler, sağlayıcı, `localStorage` katmanı | Ürün davranışı Phase 0B'de değişmedi |
| `src/data/` | Canlı, ekipman ve bakım ürünü katalogları; kaynaklı tür davranış verisi (`species-behavior.ts`, motor 1.4.0; karides kaydının kapsamı `smallShrimpOnly`, 1.16.0); kaynaklı tür bakım bilgisi (`species-care.ts`, veri sprinti E3: beslenme, cinsiyet ayrımı, üreme, ömür, zorluk, yüzme bölgesi, sertlik; yalnız bilgi, motor kullanmaz; ekran `import("@/data/species-care")` ile ayrı parça olarak yükler, metin çevirisi `@aquamind/localization/species-care`); içe aktarma anı bütünlük denetimleri (geliştirmede, testlerde ve CI'da; üretim derlemesinde tarayıcıda çalışmaz). Katalog 2026-10-07'den beri iki modül: `catalog-species.ts` (canlılar) ve `catalog-equipment.ts` (ekipman), ortak yardımcılar `catalog-shared.ts`; `catalog.ts` yalnızca ikisini yeniden dışa aktarır (betikler ve testler için). Bitki kataloğu (`catalog-plants.ts`, 2026-10-25, karar 0023) ayrı modüldür; bitki sayfası onu yalnız `src/lib/use-plant-catalog.ts` kancasıyla ayrı parça olarak yükler (0024; arayüzü `src/components/plant-catalog.tsx`), öbür dosyalar ondan yalnız tür alır | Yerinde kaldı; Phase 0B'de değişmedi, 2026-09 katalog entegrasyonuyla genişledi. Uygulama kodu birleşik `catalog.ts`'yi değer olarak içe aktarmaz (`src/lib/__tests__/catalog-lookup.test.ts` denetler) |
| `src/types/aquarium.ts` | Tip köprüsü: aynı adları `@aquamind/domain` üzerinden yeniden dışa aktarır | 13 tüketici değişmeden çalışır |
| `src/lib/health-analysis.ts` | Uyarlayıcı: tam kataloğu motora bağlar ve `analyzeAquarium`'u aynı imzayla dışa aktarır | `scripts/test-health.cjs` ve testler kullanır. Çekirdek veri içermeyen `src/lib/health-analysis-core.ts`'tedir (`createHealthAnalyzer(lookup)`) |
| `src/lib/catalog-slice.ts`, `src/lib/use-catalog-lookup.ts` | Bir akvaryumun analizi için yalnızca gereken katalog parçalarını yükler (0016) | Sağlık sayfası ve ana sayfa kullanır; parçalar derleme anında `src/app/catalog-data/**/route.ts` ile durağan JSON olarak üretilir |
| `src/lib/user-equipment-value.ts` | Elle girilen ekipman değeri (0017): formdaki metni sayıya çevirir, ekran metinlerini ve etiket değeri bekleyen cihazların listesini üretir | Ekipman ekranı ve sağlık sayfası kullanır; katalog verisi içe aktarmaz. Hangi kayıtta değer girilebileceğini ve kabul edilen aralığı motor belirler (`userValueKindFor`, `userValueLimitsFor`, `userValueFor`) |
| `src/lib/dialog-focus.ts` | Açılan pencerelerde klavye odağı: odağı pencereye alır, Sekme tuşuyla içeride döndürür, Esc ile kapatır, kapanınca odağı açan öğeye döndürür | Ortak pencere kabuğu ve telefondaki yan menü (`src/components/mobile-nav.tsx`) kullanır; sıra mantığı (`trappedFocusIndex`) ve hangi pencerenin klavyeyi işleyeceği (`topDialogIndex`) birim testlidir. İlk odak `data-autofocus` taşıyan alana, yoksa pencerenin kendisine gider. Bütün pencereler için tek klavye dinleyicisi vardır; iki pencere birden açıksa tuşu yalnızca en üstte görünen pencere işler |
| `src/components/modal-dialog.tsx` | Ekranı kaplayan pencerelerin ortak kabuğu (`ModalDialog`): karartılmış arka plan, panel, `role="dialog"`, başlık ve açıklama bağlantısı, klavye odağı | Su ölçümü, bitki ekleme (`src/components/plant-catalog.tsx`), bakım, canlı seçimi, ekipman ekleme ve değer düzenleme pencereleri kullanır. Yeni pencereler de bu bileşenle açılmalıdır; `src/lib/__tests__/dialog-focus.test.ts` kaynak dosyaları tarayarak bunu denetler |
| `packages/domain` | `@aquamind/domain`: alan tipleri, Zod şemaları, tercihler, depo anahtarları ve günlük/arşiv şemaları, `LocalExportV1` | Şemalar uygulamada kullanılıyor: `src/lib/aquarium-storage.ts` yüklemeyi ve dışa aktarmayı bunlarla doğruluyor. Bu nedenle zod istemci paketine dahildir |
| `packages/compatibility-engine` | `@aquamind/compatibility-engine`: deterministik uyumluluk/sağlık motoru, `createAnalyzer(resolver)`; ayrı girişte (`@aquamind/compatibility-engine/plants`) bitki uyarıları (`assessPlants`, 1.11.0, 0025; etiketler 1.12.0, 0028); deniz akvaryumunun su hedefleri (`assessMarineWater`, 1.13.0, 0030); genel durum ve uyarı düzeltmeleri (1.14.0, 0037); canlı riski uyarıları genel durumda (1.15.0, 0040); karides kapsamı, balık-yalnız tuzluluk ve balıksız döngü (1.16.0, 0041); özgül ağırlığın sınır bandı (1.17.0, 0042); deniz suyu hedefleri 2: pH 8,0–8,3, omurgasızlıda kalsiyum ve magnezyum puansız bilgi, yalnız balıkta KH bilgi ve kabul edilebilir tuzluluk (1.22.0, 0048) | Kataloğu içe aktarmaz; bilgiye `KnowledgeResolver` ile ulaşır |
| `packages/localization` | `@aquamind/localization` (0021): dil dosyaları (`messages/tr.ts`, `Messages` tipi), desteklenen diller, dile göre sayı ve tarih biçimi, birim dönüşümü, tercihe bağlı biçimleyici (`createDisplayFormat`), form girişinin metriğe çevrilmesi; ayrı girişte (`@aquamind/localization/engine`) sağlık analizi motorunun uyarı ve ölçüt kodlarının metinleri (`messages/tr-engine.ts`); ayrı girişte (`@aquamind/localization/diseases`) hastalık ve tedavi sayfasının metinleri (`messages/tr-diseases.ts`, 0022); ayrı girişte (`@aquamind/localization/plant-warnings`) bitki uyarılarının metinleri ve sayı biçimi (`messages/tr-plant-warnings.ts`, 0025) | Bağımlılıksız; web ve ileride telefon uygulaması kullanır. Bütün sayfa metinleri ve motor metinleri dil dosyasında; katalog adları 4. pakette. Motor metinleri ve hastalık sayfasının metinleri ana girişten içe aktarılmaz, yalnız kendi sayfalarının paketine girer |
| `src/lib/use-display-format.ts` | `useDisplayFormat()`: arayüz diline ve ayarlardaki birim/tarih tercihine bağlı biçimleyici | Tercihler `AquariumProvider` içinde (`preferences`, `updatePreferences`); kayıt metrik kalır |
| `src/providers/i18n-provider.tsx` | Arayüz dili sağlayıcısı ve `useI18n()` | Kök yerleşimde; şimdilik yalnız Türkçe |
| `src/lib/plant-warning-text.ts`, `src/components/plant-warnings.tsx` | Bitki uyarıları (0025, 0028): bir akvaryumun bitkilerini katalogla eşleştirip `assessPlants`'a verir (yalnız o akvaryumun ekipmanı ve en son su ölçümü), kodlardan seçili dilde metin kurar; bitki kartındaki kısa liste (etiket uyarıları hariç, kart onları katalogun kısa uyarısıyla gösterir) ve sağlık analizindeki ayrı bölüm | Bitki sayfası ve sağlık sayfası kullanır; bitki kataloğu `usePlantCatalog` ile ayrı parça olarak yüklenir. Sağlık puanını etkilemez |
| `src/lib/engine-text.ts` | Motorun uyarı ve ölçüt kodlarından (sonuç biçimi v2, motor 1.10.0) seçili dilde ekran metni kurar; sayıları, hacimleri ve (1.14.0'dan beri) sıcaklıkları ekranın biçimleyicisiyle yazar (`engineTextFormat`: dilin ayırıcıları, hacim ve sıcaklık tercihi) | Sağlık sayfası kullanır; dil dosyasında karşılığı olmayan kodda motorun Türkçe metnine düşer |
| `src/data/species-care.ts`, `src/lib/use-species-care-text.ts` | Tür bakım bilgisi (veri sprinti E3, 2026-11-14): beslenme, cinsiyet ayrımı, üreme, ömür, zorluk, yüzme bölgesi, sertlik; yalnız kaynağın açıkça yazdığı alanlar. Metin çevirisi `@aquamind/localization/species-care` (`en/es-catalog-species-care.ts`, kaynak `translations/<dil>-species-care.json`) | Yalnız bilgi; motor kullanmaz. Tür kartı `import()` ile ayrı parça olarak yükler; sertlik hesaba girmez |
| `src/lib/species-card.ts`, `src/components/species-card.tsx` | Tür kartı (2026-11-14): katalog değerleri, davranış özeti, bakım bilgisi ve kaynak listesi tek pencerede; veri içermeyen mantık `species-card.ts`'te | Canlı penceresi ve canlılar sayfası açar; davranış ve bakım verisi pencere açılınca yüklenir |
| `src/lib/similar-species.ts`, `src/data/species-care-evidence.ts` | Tür kartında "Bakım zorluğu", "Karıştırılabilir türler" ve "Benzer bakım isteyen türler" (2026-11-29). Benzer türler katalogdaki kaynaklı alanlardan hesaplanır (aynı kategori ve su türü, aynı cins ya da grup, örtüşen sıcaklık/pH, boy yarısı–iki katı; sıralama kuralı dosyada); kaynak iddiası ve uyum hükmü değildir. Kaynakta zorluk yoksa kart katalogdan "dikkat isteyen noktalar" gösterir (eşikler `ATTENTION_THRESHOLDS`, `src/lib/species-card.ts`), not vermez. Zorluk ve karıştırılan türlerin alıntıları kanıt dosyasında | Kanıt dosyasını uygulama kodu içe aktarmaz (test ve `scripts/check-locale-bundle.cjs` denetler). Herkese açık tür sayfaları aynı bölümleri sunucuda kurar; başka türe bağlantı yalnız o türün herkese açık sayfası varsa |
| `src/lib/aquarium-fit.ts`, `src/components/aquarium-fit.tsx` | "Bu akvaryuma ne uyar?" (2026-11-14): her aday tür, akvaryumun canlıları, ekipmanı ve son ölçümüyle seçme penceresindeki aynı analizle (`createHealthAnalyzer`) sınanır; uyarı üreten, davranışı belgesiz ya da alanı, suyu, sıcaklığı tutmayan tür listelenmez | Canlı penceresi ve sağlık sayfası açar; katalog, davranış ve ekipman parçaları pencere açılınca yüklenir |
| `src/data/search-suggestions.ts`, `src/components/did-you-mean.tsx` | Gündelik ad önerileri ("Bunu mu demek istedin?", 2026-11-14): canlı (`searchSuggestions`) ve bitki (`plantSearchSuggestions`) listesi; her terimde en az iki bağımsız Türkçe siteden alıntılı kanıt (`suggestionEvidenceProblems`); ilk `DID_YOU_MEAN_LIMIT` (6) öneri görünür, fazlası "Tümünü göster" | Öneri veri değildir, yalnız aramada hiç sonuç yokken çıkar; bütünlüğü `searchSuggestionProblems` ve `plantSearchSuggestionProblems` denetler |
| `scripts/` | CommonJS doğrulama betikleri (katalog akışı, sağlık senaryoları, hesaplayıcılar, katalog denetimi) | `pnpm verify` içinde kalır; hesaplayıcı betiği katalog entegrasyonuyla eklendi |
| `vitest.config.mts` | Vitest yapılandırması; `packages/**/*.test.ts`, `src/**/*.test.ts`, `supabase/tests/**/*.test.ts` | `@` takma adı `src/` hedefler. Hazırlık projesine karşı çalışan testler ayrı: `vitest.staging.config.mts` (`pnpm test:staging`, karar 0034) |
| `supabase/` | Phase 1A (karar 0033): `migrations/` (ilk migration: `profiles`, `aquariums`, `aquarium_members`, izinler, RLS, tetikleyiciler), `rollbacks/` (geri alma SQL'i), `tests/` (Supabase taklidi, PGlite test veritabanı, yetki matrisi, izin denetimleri ve iki yerde çalışan `catalog-checks.sql`), `staging/` (gerçek istemciyle yetki senaryoları, karar 0034), `config.toml` (CLI için en küçük yapılandırma) | Yerel test veritabanında (karar 0032) ve 2026-11-01'den beri hazırlık projesinde doğrulandı (karar 0034); uygulama henüz bağlanmıyor. `@electric-sql/pglite` yalnız geliştirme bağımlılığı |
| `.github/workflows/verify.yml` | `pnpm verify`; yalnızca `main` dalına push'ta ve tüm pull request olaylarında tetiklenir (diğer dallara push tetiklemez) | Değişmedi |
| `.github/workflows/staging-db.yml` | "Hazırlık veritabanı" (karar 0034): yalnız elle; varsayılan deneme, `apply` ile migration'ları IPv4 oturum havuzundan (`supabase db push --db-url`) hazırlık projesine gönderir, `catalog-checks.sql`'i `psql` ile ve `pnpm test:staging`'i çalıştırır | Sırları ürün sahibi girer; yalnız `STAGING_*`. İlk çalıştırma 2026-11-01'de geçti |

### Herkese açık sayfalar (karar 0047)

- **İki tür kök yerleşim.** Uygulama ekranları `src/app/(app)/` altındadır (kök yerleşim `src/app/(app)/layout.tsx`: dil seçme betiği, `I18nProvider`, `AquariumProvider`; adresler değişmedi). Herkese açık tür sayfaları `src/app/(public)/{tr,en,es}/` altında, her dilin kendi kök yerleşimiyle (`<html lang>` adresten); betik, sağlayıcı ve yerel depo yoktur. `catalog-data/**`, `robots.ts`, `sitemap.ts`, `globals.css`, `icon.svg` kökte kalır. Eşleşmeyen uygulama adresleri `(app)/[...notFound]/page.tsx` üzerinden `notFound()` çağırır; önceki kök yerleşimin dil betiği, sağlayıcıları ve 404 görünümü korunur.
- **Adresler:** `/tr/tur`, `/en/species`, `/es/especies` (dizin) ve `/<dil>/<kelime>/<katalog kimliği>`; her sayfada tek `canonical`, üç dilin `hreflang` bağlantısı, `x-default` İngilizce. Tür listesi `src/lib/public-pages.ts` → `PUBLIC_SPECIES_IDS` (ilk paket 30 tatlı su türü).
- **Derleme anında düz HTML.** Adres dosyaları yalnız dili verir (`src/components/public/public-routes.tsx`); içerik `src/lib/public-species.ts`'te katalogdan, tür kartıyla aynı kurallarla kurulur (`src/lib/species-card.ts`), bileşenler `src/components/public/` altında (yeni tasarımda yalnız onlar değişir). Metinler `@aquamind/localization/public-pages` (yalnız sunucuda). Tarayıcıya yalnız Next'in ortak çatısı gider; `scripts/check-locale-bundle.cjs` katalogun bu sayfaların ilk yüklemesine girmediğini, sayfa metinlerinin hiçbir tarayıcı parçasında olmadığını ve üretilen her HTML dosyasında `lang`, arama motoru izni, `canonical` ve `hreflang` bulunduğunu denetler. İçerik testi: `src/lib/__tests__/public-pages.test.ts`.
- **Açma ayarı (derleme anında okunur, `src/lib/site-config.ts`):** `PUBLIC_PAGES_INDEXING=on` olmadıkça herkese açık sayfalar `noindex, nofollow`, `robots.txt` `Disallow: /`, site haritası boş. Açılınca yalnız herkese açık sayfalar (ve görünüm için `/_next/static/`, `/icon.svg`) açılır; uygulama ekranları her durumda `noindex`. Alan adı `SITE_URL` (yoksa `VERCEL_PROJECT_PRODUCTION_URL`, o da yoksa yerel adres); uygulama adı dil dosyasındaki `app.name` (`SITE_NAME`).

### Bağımlılık yönü

```
src/app/page.tsx, src/app/aquariums/[id]/health (tarayıcı)
  ├─► src/lib/use-catalog-lookup.ts ─► src/lib/catalog-slice.ts ─► fetch /catalog-data/<tür>/<parça> (durağan JSON)
  └─► src/lib/health-analysis-core.ts  (çekirdek; katalog verisi içermez)
        └─► @aquamind/compatibility-engine        (hesaplama; kataloğu bilmez)
              └─► @aquamind/domain (yalnızca tip)

src/app/catalog-data/**/route.ts (derleme anında, sunucu) ─► src/data/catalog-bucket-builders.ts
  ├─► src/data/catalog-species.ts           (bilgi: canlı profilleri, ad dizini)
  ├─► src/data/catalog-equipment.ts         (bilgi: ekipman profilleri, marka/model dizini)
  └─► src/data/species-behavior.ts          (bilgi: davranış kayıtları)

src/lib/health-analysis.ts (tam katalog; betikler ve testler) ─► health-analysis-core + katalog modülleri

src/types/aquarium.ts ─► @aquamind/domain (yalnızca tip; çalışma zamanında silinir)
scripts/*.cjs ─► src/data, src/lib/health-analysis.ts (kendi TS yükleyicileriyle)
src/app/livestock, src/components/catalog-livestock-form.tsx ─► src/data/catalog-species.ts
src/app/equipment ─► src/data/catalog-equipment.ts
```

Sayfa hızı (2026-10-07, `docs/DECISIONS/0015-katalog-modulleri-ve-sayfa-hizi.md` ve `0016-gereken-katalog-kayitlarinin-yuklenmesi.md`): liste sayfaları (canlılar, ekipman, ürünler) katalog verisini istemciye gönderir; bu yüzden her sayfa yalnızca ihtiyaç duyduğu katalog modülünü içe aktarır. Sağlık sayfası ve ana sayfa ise katalog modüllerini hiç içe aktarmaz; yalnızca akvaryumdaki kayıtların parçalarını JSON olarak ister (eşleme kuralı katalog modülleriyle aynı; kullanıcı verisi sunucuya gitmez). Katalog aramaları (`speciesForLivestock`, `profileForEquipment`, katalog araması) Türkçe biçimlendirmeyi kayıt başına bir kez yapan dizinler kullanır; sonuçlar eski doğrusal aramalarla aynıdır.

Ekipmanda eski kimlik ve eş ad (2026-11-11, `docs/DECISIONS/0038-ekipman-eski-kimlik-ve-es-ad.md`): birleştirilip katalogdan kaldırılan kaydın kimliği (`formerIds`) ve aynı ürünün öbür adları (`aliases`) kanonik katalog kaydında durur; kimlik ve marka/model dizinleri, tarayıcının katalog parçaları ve ekipman ekleme penceresinin model araması bunları okuma anında kanonik kayda bağlar, kullanıcı verisi yazılmaz (`assertEquipmentRedirects` denetler).

Kontrol turu 2 (2026-11-14): kimliği bulunmayan canlıda ad dizinleri birlikte okunur; ad tutarlılığını kontrol etmek için yalnız bilimsel adayın profili, bilimsel aday yoksa ortak ad adayının profili indirilir. İkinci adayın kimliği karşılaştırma için yeterlidir; ayrıca profil parçası istenmez. Boş adlar ağ isteği üretmez. Tam katalogla sonuç eşitliği ve istek sınırı `src/lib/__tests__/engine-identity-checks.ts` içinde, `node scripts/test-catalog-flow.cjs` ile de doğrulanır. Kullanıcı kayıtları yeniden yazılmaz.

Kural: paketler uygulamaya (`src/`) bağımlı olamaz. Uygulama paketlere bağımlıdır. Katalog bugün `src/data` içinde olduğu için motor kataloğa değil, uyarlayıcının verdiği çözümleyiciye bağlıdır.

### Tarayıcı deposu (yerel kullanıcı verisi)

> Bu bölüm Issue #8 ile gelen davranışı anlatır. Değişiklik PR #9 ile `main` dalına birleştirildi (`76cabd2`, 2026-09-03); GitHub Actions `Doğrulama` ve Vercel üretim dağıtımı başarılı olduğu için canlı uygulamada da yayındadır.

Kullanıcı verisi hâlâ tarayıcı `localStorage` alanındadır; anahtar adları ve JSON biçimi (`aquamind:*:v1`) geriye uyumluluk için değişmemiştir. `src/lib/aquarium-storage.ts` üç güvence sağlar (ayrıntı: `docs/DECISIONS/0006-yerel-depolama-butunlugu.md`):

- **Doğrulama ve karantina.** Yükleme `packages/domain` içindeki Zod şemalarıyla doğrulanır. Bozuk veya şemaya uymayan değer asla demo/varsayılan ile değiştirilmez; ham değer `<anahtar>:corrupt:<ISO>` altına kopyalanır ve birincil anahtar yalnızca kopya yazılabildiyse onarılır. Kısmen bozuk koleksiyonda geçerli satırlar korunur.
- **Kaydetme askısı ve aktif günlük koruması.** Normal `saveX()` çağrıları, modül içi askı bayrağı açıkken veya `aquamind:journal:v1` anahtarı varken fiziksel olarak yazamaz. Hidrasyon da askı altında yapılır; bu yüzden demo veri kalıcı olarak yazılmaz.
- **Günlüklü silme.** `localStorage` transaction desteklemediği için akvaryum silme yazma öncesi günlükle yapılır: günlük (tam yük) → silinen akvaryum paketi (30 gün saklanır) → altı koleksiyon → günlük silinir. Yarıda kesilirse sonraki açılışta toparlama tamamlar; bağlı kayıtlar sessizce kaybolmaz.

Ayarlar sayfasındaki JSON yedeği yapılandırılmıştır: ana koleksiyonlar yalnızca geçerli ve yetim olmayan kullanıcı verisini taşır; yetim kayıtlar, karantina değerleri ve silinen akvaryum paketleri ayrı bölümlerdedir. Aynı sayfada, kayıt içeriği göstermeyen bir kurtarma/karantina özeti bulunur.

Yedek aynı sayfadan geri yüklenir (`docs/DECISIONS/0027-yedekten-geri-yukleme.md`): dosya şemadan bütünüyle geçmelidir; altı koleksiyon ve tercihler yedektekiyle değişir, silinen akvaryum arşivi ve karantina kayıtları birleştirilir. Yazma, silme günlüğüyle aynı anahtarda `op: "restore-backup"` günlüğüyle yapılır; yarıda kalırsa açılışta tamamlanır. Son yedek zamanı `aquamind:backup-status:v1` anahtarındadır (yedeğe girmez); yedek hatırlatması ve tarayıcıdan kalıcı depolama isteği bu kayda ve `navigator.storage` arayüzüne dayanır.

### Paketlerin yayım biçimi

- Paketler derlenmiş çıktı değil TypeScript kaynağı yayımlar (`main`, `types`, `exports` → `./src/index.ts`).
- Next.js bunları `next.config.ts` içindeki `transpilePackages` ile derler.
- Doğrulama betikleri, pnpm'in `node_modules/@aquamind/*` sembolik bağı ve kendi `.ts` kancaları üzerinden aynı kaynağı okur.
- Kök `tsconfig.json` include deseni (`**/*.ts`) paketleri de kapsar; `tsc --noEmit` tüm çalışma alanını denetler.

### Araç zinciri ve kilit dosyası politikası

- Node 24, pnpm 11.11.0. `package.json` içindeki `packageManager` alanı CI'daki (`pnpm/action-setup`, `version: 11.11.0`) sürümle aynıdır; farklı olsaydı CI hata verirdi.
- Varsayılan kurulum: `pnpm install --frozen-lockfile`.
- Yeni bir workspace paketi veya bağımlılık eklerken kilit dosyası **bir kez** `pnpm install` ile yenilenir, ardından frozen kurulumla tutarlılık doğrulanır. Phase 0B'de bu üç kez yapıldı: `@aquamind/domain` + `zod`, `vitest`, `@aquamind/compatibility-engine`; 2026-10-19'da `@aquamind/localization` için (0021; dış bağımlılık yok); 2026-11-01'de `@electric-sql/pglite` için (0032; yalnız geliştirme, tam sürüm 0.5.8, bağımlılığı yok) ve `@supabase/supabase-js` için (0034; yalnız geliştirme, tam sürüm 2.118.0, Supabase'in alt paketleriyle 8 paket).
- `engines` alanı eklenmedi: Vercel Node sürümünü bu alandan seçer ve bu aşamada yayın doğrulanamaz.

### Doğrulama

```bash
pnpm verify
```

Sırasıyla: `tsc --noEmit`, `scripts/test-catalog-flow.cjs`, `scripts/test-health.cjs`, `scripts/test-calculators.cjs`, `scripts/audit-catalog.cjs`, `vitest run`, `next build`. Vitest paketi testleri `pnpm test` ile ayrıca çalıştırılabilir. Motorun değişmezliği `packages/compatibility-engine/test/golden.test.ts` ile 1132 vakalık altın fikstüre karşı denetlenir (bkz. `docs/COMPATIBILITY.md`).

## Hedef mimari (planlanan)

Aşağıdakiler karar verilmiş yön, uygulanmış iş değildir.

### Platformlar

- **Web**: mevcut Next.js uygulaması. Mobil uygulama oluşturulduğunda (Phase 2) tek bir mekanik PR ile `apps/web` altına taşınır.
- **Mobil (iOS, Android)**: `apps/mobile` altında Expo ile React Native; `@aquamind/domain` ve `@aquamind/compatibility-engine` paketlerini kullanır. Phase 2.
- **Yönetici**: `apps/admin` altında ayrı, sunucu tarafında render edilen Next.js uygulaması; service role yalnızca sunucuda. Phase 3.

### Arka uç: kendi sunucumuz (karar 0036)

2026-11-03'te Supabase bırakıldı; ürün sahibi giriş sistemini ve veritabanını kendimizin kurmasını istedi. Giriş e-posta, Google, Apple ve Facebook ile; veritabanı PostgreSQL. Yetki veritabanı düzeyinde (RLS) kalır, şema sürümlü migration dosyalarıyla değişir. Giriş kütüphanesi (sıfırdan yazılmaz), sunucu ve barındırma yeri 4. aşamada (telefon uygulaması ve altyapı) seçilir. Eski aday ve gerekçesi: `docs/DECISIONS/0003-supabase-postgres-adayi.md`. Bugün depoda duran Supabase'e özgü araçlar: karar 0033, 0034. Ayrıntı: `docs/DATABASE.md`, `docs/SECURITY.md`.

### Paket haritası (hedef)

| Paket | Durum | Amaç |
|---|---|---|
| `packages/domain` | Var | Alan tipleri, doğrulama şemaları, dışa/içe aktarma biçimleri |
| `packages/compatibility-engine` | Var | Deterministik puanlama; sürümlü kural seti |
| `packages/knowledge` | Planlanan (Phase 1) | Kataloglar `src/data`'dan buraya taşınır ve sunucuda sürümlü veri olarak yayımlanır (0020) |
| `packages/localization` | Var (0021, 1., 2. ve 3. paket) | Dil dosyaları, dile göre tarih/sayı biçimi ve birim dönüşümü, motor uyarı ve ölçüt kodlarının metinleri; katalog adları ve İngilizce sonraki paketlerde (0020, 0021) |
| `packages/ui`, `packages/ai` | Planlanan (Phase 2–3) | İhtiyaç doğduğunda, boş paket açılmaz |
| `supabase/` | Var (1A şeması; yerelde ve 2026-11-01'den beri hazırlık projesinde doğrulandı, uygulama henüz bağlanmıyor) | Migration, geri alma, politika testleri ve hazırlık projesine gönderme (karar 0033, 0034) |

### Ortamlar

- `development`: yerel test veritabanı (`docs/DECISIONS/0032-docker-gerektirmeyen-gelistirme-yolu.md`): migration'lar PGlite'a (Postgres'in WASM derlemesi, yalnız geliştirme bağımlılığı) testte kurulan küçük bir Supabase taklidiyle uygulanır; Docker gerekmez. `.env.local` git dışıdır; depoda yalnızca `.env.example` (adlar, değer yok).
- `staging`: ayrı hazırlık veritabanı ve Vercel önizleme ortamı. Bugün ürün sahibinin hesabında bir Supabase hazırlık projesi var (karar 0034; migration'lar elle tetiklenen bir iş akışıyla gönderilir); karar 0036 ile tarihseldir, 4. aşamada kendi hazırlık ortamımız kurulur.
- `production`: ayrı üretim veritabanı (4. aşamada); yalnızca kullanıcı onayıyla ve migration üzerinden değişir. Yapay zekâ araçları üretim verisine bağlanmaz.

### Gözlemlenebilirlik

Sentry (web, mobil, sunucu; sürüm etiketli), sunucu logları, ürün analitiği için PostHog veya eşdeğeri, `ai_requests` ve `admin_audit_log` tabloları. Web'de Sentry Phase 1 başında; geri kalanı veriyi üreten özelliklerle birlikte.

### Yapay zekâ geçidi

İstemci hiçbir zaman sağlayıcıyla konuşmaz. Kimliği doğrulanmış sunucu uç noktası, kullanıcının erişebildiği akvaryum verisinden bağlam kurar, sunucuda tutulan anahtarla sağlayıcıyı çağırır, yanıtı doğrular, üst veriyi kaydeder. Uyumluluk puanı yapay zekânın girdisidir, çıktısı değildir. Phase 3.

### Çevrimdışı yön

Web'de `localStorage` hesap öncesi dönemde birincil depo olarak kalır; hesaplar geldiğinde okuma önbelleğine dönüşür. Mobilde expo-sqlite önbellek ve ertelenmiş yazımlar için giden kutusu; çakışma tespiti `updated_at` + `version` sütunlarıyla, V1 politikası satır başına son yazan kazanır. Phase 2.

### Ölçek hedefi

1k–10k kullanıcı için en yalın çözüm; 100k+ için mimari değişikliği gerektirmeyen yol (bağlantı havuzu, okuma kopyaları, daha büyük hesaplama). Kubernetes, Kafka, Redis, mikroservis ve GraphQL katmanı ölçülmüş bir ihtiyaç olmadan eklenmez. Bu hedefler ölçüm değil tasarım hedefidir; yük testi yapılmadan "destekliyor" iddia edilmez.

## Phase planı

| Phase | İçerik | Durum |
|---|---|---|
| 0A | Depo denetimi ve mimari plan | Tamamlandı (2026-09-01) |
| 0B | Workspace, `packages/domain`, `packages/compatibility-engine`, Vitest, belgeler, yönetişim | Tamamlandı (2026-09-02); PR #5 ile `main` dalına squash merge edildi (`7e8d63b`), GitHub Actions `Doğrulama` ve Vercel üretim dağıtımı başarılı, Issue #4 kapandı |
| 0C | Veri ve dil temeli (0020): dil altyapısı (`packages/localization`, motor uyarıları kod ve değişken olarak, katalog adları dile göre, birimler), 133 türün kaynağı, hastalık yönlendirme sayfası, bitki kataloğu, tuzlu su başlangıç paketi, kalan veri işleri | Planlanan (2026-10-19) |
| 1 | Yerel test veritabanı (0032; 1A–1D paketleri), çekirdek şema ve RLS, politika testleri, kimlik doğrulama (e-posta, Google, Apple), yerel veri içe aktarımı, plan/olay ayrımı, kalıcı uyumluluk hesaplamaları, staging, katalogun sunucuya taşınması (`packages/knowledge`), bilgi geri bildirimi (artı/eksi, düzeltme önerisi) | Planlanan |
| 2 | Tasarım sistemi ve taslaklar, sosyal ilk sürüm (profil, paylaşma, takip, yorum, şikâyet/engelleme), Expo uygulaması (iOS, Android), web'in `apps/web` altına taşınması, çevrimdışı önbellek, bildirimler, uygulama içi ödeme, ek diller; yayın öncesi yasal hazırlık | Planlanan |
| 3 | Yapay zekâ geçidi, AquaMap, gelişmiş sosyal özellikler, yönetici uygulaması | Planlanan |

2026-11-03'ten beri iş aşama aşama yürür (karar 0036); bu tablo tarihsel çerçevedir. Sıra: (1) veri, gerekenler; (2) veri testi ve düzeltme, veri dondurulur; (3) ad ve tasarım; (4) telefon uygulaması ve altyapı (kendi sunucu, veritabanı, giriş sistemi, bulut verisi); (5) sosyal (önce avukat görüşü); (6) mağaza hazırlığı (ödeme, hesap silme, gizlilik metni, güvenlik denetimi, kapalı test); (7) yayın; ilk 3 aylık bilgi yenilemesi yayından sonra (ürün sahibi 2026-11-04'te erteledi).

## Phase 0B'de bilinçli olarak yapılmayanlar

Ürün özelliği, kimlik doğrulama, RLS, Supabase bağlantısı, mobil veya yönetici uygulaması, katalog taşıma, `aquarium-storage.ts` değişikliği, `localStorage` anahtarlarının merkezileştirilmesi, motor sonuç nesnesine yeni alan (sürüm veya bulgu kodu), `engines` alanı, i18n çatısı, `next lint` düzeltmesi, panodaki sabit yer tutucuların kaldırılması. Bu son maddeler ayrı issue olarak ele alınır.
