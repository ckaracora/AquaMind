# 0048 — Deniz suyu hedefleri 2: pH, kalsiyum, magnezyum, yalnız balıkta KH ve kabul edilebilir tuzluluk

- Tarih: 2026-11-29
- Durum: Kabul edildi. Ürün sahibi (Burak) 2026-11-29'da araştırma tablosundaki ("Tuzlu su hedef aralıkları", 2026-11-29) dört öneriyi onayladı. Motor 1.22.0, kural seti 1.19.0. 1. karar, sürüm yayımlanmadan 2026-11-30'da değişti: kalsiyum ve magnezyum puansız bilgidir (aşağıda).
- **Veri dondurması (karar 0039) bu iş için Burak'ın kararıyla açıldı.**

## Bağlam

Motor 1.13.0'dan beri (karar 0029, 0030) deniz akvaryumunun son ölçümü OATA'nın ev akvaryumu kurulum rehberindeki ("How to set up and maintain a marine aquarium", Eylül 2022) hedeflerle karşılaştırılıyor; yalnız balıklı tuzluluğun üst sınırı 1.16.0'dan beri (karar 0041) OATA balık kartlarından, kesin tehlike sınırları 1.17.0'dan beri (karar 0042) bir okuma basamağı bandıyla. Bugüne kadar:

- Yalnız balık: özgül ağırlık 1,017–1,025, pH 8,0–8,2, nitrat en çok 20 mg/L; KH yok.
- Omurgasızlı: özgül ağırlık 1,024–1,026, pH 8,0–8,2, KH 8–12 dKH; nitrat ve fosfat bilgi.
- Kalsiyum ve magnezyum için hedef ve ölçüm alanı yoktu.

2026-11-29'daki araştırma bu değerleri bağımsız kaynaklarla karşılaştırdı (her değer sayfa ya da PDF açılarak okundu; arama özeti kaynak sayılmadı; OATA belgeleri aynı kurumdan olduğu için tek kaynak sayıldı).

## Karar (ürün sahibi, 2026-11-29)

1. **Omurgasızlı profilde kalsiyum 380–450 mg/L ve magnezyum 1250–1350 mg/L, puansız bilgi.** Uyarı ve puan etkisi yok, ölçülmese de. (2026-11-29'daki ilk hâli hedef dışında sarı uyarıydı; 2026-11-30'da değişti, aşağıdaki "Kalsiyum ve magnezyum neden bilgi" bölümü.)
2. **Yalnız balıklı profilde KH 8–12 dKH bilgi olarak.** Uyarı ya da puan etkisi yok; omurgasızlıdaki nitrat/fosfat bilgi satırı gibi.
3. **pH üst sınırı 8,2'den 8,3'e** (iki deniz profilinde).
4. **Yalnız balıklı tuzluluk hedefi 1,020–1,025 gösterilir; 1,017 kabul edilebilir değer olarak kalır.** Kesin tehlike sınırları (yalnız balıkta 1,016'nın altı, 1,027'nin üstü) korunur.

Değişmeyenler: omurgasızlı tuzluluk 1,024–1,026, omurgasızlı KH 8–12, nitrat kuralları, amonyak ve nitrit sıfır.

## Kalsiyum ve magnezyum neden bilgi (ürün sahibi, 2026-11-30)

- Motorun omurgasızlı profili balık olmayan tek bir canlıyla (ör. bir karides) başlar; uygulamada mercan ayrı kategori değildir. Kalsiyum ve magnezyum kaynakları ise mercan ve resif içindir: araştırma notuna göre OATA rehberi bunları yalnız mercan varsa ölçtürür. İlk hâl, mercansız karidesli akvaryumu da sarı uyarı ve 74 tavanıyla değerlendiriyordu; bu kapsam hatasıydı.
- Ürün sahibine "Kalsiyum/magnezyum mercan ayırt edilene kadar puansız bilgi olsun mu?" soruldu; cevabı: "Evet, puansız bilgi".
- Uygulama: satırlar her zaman `info`; uyarı kodları, canlı riski listesi kayıtları ve uyarı metinleri kaldırıldı. Ekranda "Bilgi" etiketi ve "mercanlı akvaryumlar için" notu vardır. Mercan ayırt edilirse konu yeniden ele alınır.

## Kaynaklar ve alıntılar

| Değer | Kaynak | Sayfadaki ifade |
|---|---|---|
| pH 8,1–8,3 (resif) | OATA, How to care for small polyp stony corals (Eylül 2022), https://ornamentalfish.org/wp-content/uploads/Corals-SPS-Sept-2022.pdf | "pH: 8.1-8.3" |
| pH 8,1–8,3 (resif) | OATA, How to care for large polyp stony corals (Eylül 2022), https://ornamentalfish.org/wp-content/uploads/Corals-LPS-Sept-2022.pdf | "pH: 8.1-8.3" |
| pH 7,9–8,3 (balık) | OATA, How to look after clownfish, https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-marine-fish/how-to-look-after-clown-fish/ | "pH: 7.9-8.3" |
| pH 8,1–8,3 daha iyi | UF/IFAS EDIS 4H433, Marine Aquarium Project Book (Caskey, Haziran 2023), https://ask.ifas.ufl.edu/publication/4H433/pdf | "7.8-8.5 OK 8.1-8.3 is better" |
| pH 8,1–8,3 | NOAA Technical Memorandum NOS NCCOS 165 (Bartlett 2013), Tablo 6, https://cdn.coastalscience.noaa.gov/cdhc/docs/TCB%20Small%20Scale%20Exp%20Systems%20TM%20Final.pdf | "pH 8.1-8.3" |
| Kalsiyum 380–450 | OATA SPS ve LPS kartları | "Calcium: Between 380-450 ppm" |
| Kalsiyum 380–450 | UF/IFAS EDIS 4H433 | "This level should be between 380-450 ppm (parts per million)." |
| Kalsiyum 380–450 | NOAA NCCOS 165, Tablo 6 | "Calcium 380-450 ppm" |
| Kalsiyum (üretici) | Tropic Marin, Optimum water parameters for reef aquariums, https://www.tropic-marin.com/optimale-wasserparameter?lang=en | "Calcium 400 – 440 mg/l" (aralığın içinde) |
| Kalsiyum (üretici) | Red Sea, Reef Care Program Foundation kılavuzu (v21a), https://g1.redseafish.com/wp-content/uploads/2020/11/24653_Manual-Foundation-Complete-GB-_v21a-WEB.pdf | karışık resif 450, SPS ağırlıklı 430 (tek değerler, aralığın içinde) |
| Magnezyum 1250–1350 | OATA SPS ve LPS kartları | "Magnesium: Between 1250-1350 ppm" |
| Magnezyum 1250–1350 | UF/IFAS EDIS 4H433 | "Magnesium Less commonly used ... 1250-1350 ppm" |
| Magnezyum 1250–1350 | NOAA NCCOS 165, Tablo 6 | "Magnesium 1250-1350 ppm" |
| Magnezyum (üretici) | Red Sea (v21a) | karışık resif 1350, SPS ağırlıklı 1280 (aralığın içinde); Tropic Marin 1280–1380 biraz yukarıda |
| KH 8–12 (balık) | OATA palyaço kartı ve OATA, How to look after tangs and rabbitfish, https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-marine-fish/how-to-look-after-tangs-and-rabbitfish/ | "Carbonate hardness: Hard (8-12°dkH)" |
| Tuzluluk 1,020–1,025 (balık) | OATA palyaço ve tang kartları; Fishkeeper, Common Clownfish, https://www.fishkeeper.co.uk/fish/marine/damselfish/common-clownfish | "Salinity: Between 1.020-1.025"; "SG: 1.020-1.025" |
| Tuzluluk 1,017 (balık, alt uç) | OATA, How to set up and maintain a marine aquarium (Eylül 2022), https://ornamentalfish.org/wp-content/uploads/How-to-set-up-and-maintain-a-marine-aquarium-Sept-2022.pdf | "1.017 - 1.023 SG (23-30 ppt)" |

ppm ve mg/L eşit kabul edilir (kaynakların kendisi de öyle kullanıyor). Seachem ve Salifert sayfaları açılamadı; kullanılmadı.

## Yalnız balıklı tuzlulukta 1,017–1,020 nasıl davranır (teknik yorum, Claude)

Seçilen yorum: **hedef 1,020–1,025 gösterilir; 1,017–1,020 "kabul edilebilir"dir, sarı uyarı vermez ve puanı etkilemez.** Satır `ok` durumunda kalır ve `acceptable: true` taşır; sağlık sayfasının "Deniz suyu" bölümünde ve su değeri kartlarında "Kabul edilebilir" etiketiyle, hedefin yanında "1,017'ye kadar kabul edilebilir" notuyla görünür. Hedef dışı uyarının metni de bu ucu yazar ("hedefi 1,020–1,025 (1,017'ye kadar kabul edilebilir); son ölçüm 1,026").

Gerekçe:

- Ürün sahibinin 4. kararı 1,017'yi kabul edilebilir değer olarak bırakıyor: kabul edilebilir bir değer uyarı almamalı. Sarı uyarı vermek bugün uyarısız olan 1,017–1,020 kullanıcısını "Dikkat"e düşürürdü (canlı riski sınıfı, karar 0040); bu, onaylanmamış bir hüküm değişikliği olurdu.
- Mevcut kurala en yakın yol: değerlendirme, bant ve kesin tehlike sınırları 1.17.0'daki gibi kalır (yalnız balıkta 1,017–1,025 uyarısız, 1,016 ve 1,027 dahil sarı, dışı kesin tehlike). Yalnız gösterilen hedef ve etiket değişir.
- 1,017 tek bir kaynağın (OATA kurulum rehberi) alt ucu; OATA'nın kendi balık kartları ve Fishkeeper 1,020'den başlıyor. Ekranda 1,020–1,025 göstermek bu çoğunluğa uyar, 1,017'yi silmez.

## Teknik kararlar (Claude)

- **Motor (`packages/compatibility-engine/src/marine.ts`):** `MARINE_TARGETS.fishOnly`: `specificGravity` [1,020, 1,025], `specificGravityAcceptableMin` 1,017, `ph` [8,0, 8,3], `khInfo` [8, 12]. `MARINE_TARGETS.invertebrates`: `ph` [8,0, 8,3], `calciumInfo` [380, 450], `magnesiumInfo` [1250, 1350]. `MarineRow` iki isteğe bağlı alan alır: `acceptableMin` ve `acceptable`. Yeni parametreler `calcium`, `magnesium`. `MARINE_SPECIFIC_GRAVITY_SAFE` (1,017–1,026) ve `MARINE_SPECIFIC_GRAVITY_DANGER_LIMITS` değişmedi.
- **Uyarılar:** yeni uyarı kodu yok: toplam 66, canlı riski sınıfı 26 kod (1.21.0'daki gibi). `marineSpecificGravity` değişkenlerine yalnız balıkta `acceptableMin` eklendi.
- **Puan:** omurgasızlıda kalsiyum ve magnezyum, yalnız balıkta KH bilgi satırıdır; ölçülse de ölçülmese de puana girmez.
- **Ölçüm kaydı:** `WaterParameters` ve şemasına isteğe bağlı `calcium` ve `magnesium` (mg/L). Göç yok: eski kayıt ve yedekler aynen açılır; yeni alanlı bir yedek eski sürümde de açılır. Yedek okuma ve depolama şemayı yalnız doğrulama için kullanır ve özgün nesneyi saklar; bu yüzden eski sürüm bilmediği bu iki alanı atmaz, korur, yalnız ekranda göstermez ve hesapta kullanmaz (`src/lib/backup-restore.ts`, `src/lib/aquarium-storage.ts`; sınaması `src/lib/__tests__/backup-restore.test.ts`). Sunucu veritabanında ölçüm tablosu yok.
- **Ekran:** su sayfasında ölçüm penceresi, son ölçüm özeti ve not kalsiyum ve magnezyumu yalnız omurgasızlı deniz akvaryumunda gösterir (profil motorun `marineProfileFor` işlevinden); özette "Bilgi" etiketi ve "mercanlı akvaryumlar için" satırı ("Kaynak: OATA, UF/IFAS, NOAA"). Yalnız balıklı akvaryumda eskiden kaydedilmiş değer silinmez, yalnız ölçüm geçmişinde görünür. Sağlık sayfasının "Deniz suyu" bölümünde kaynak cümlesi ve not profile göredir (yalnız balıkta kalsiyum ve magnezyum kaynakları anlatılmaz); hedef dışı satırın rozeti "Hedefin dışında" der, hedef yanında yazar. İspanyolcada kabul edilebilir uç "1.017 como mínimo" diye yazılır ("hasta" yönü belirsizdi). Su kartlarının rozeti sığmazsa simgenin altına iner. Metinler Türkçe, İngilizce (ABD) ve İspanyolca (Latin Amerika ortak).
- **Özgül ağırlığın yazımı:** her yerde en az üç ondalıkla ("1,020"; sayı biçimleyicisi sondaki sıfırı atmaz), dört ondalıklı ölçüm korunur ("1,0169"): ekran biçimleyicisinde `specificGravity`, motor metinlerinin biçimleyicisinde `specificGravity` (üç dil), motorun Türkçe metninde de aynı kural. Altın fikstürde özgül ağırlık uyarısı olmadığı için fikstür bundan etkilenmedi.
- **Sürüm:** motor 1.22.0; gömülü eşikler değiştiği için kural seti 1.19.0.

## Puan etkisi

- Altın fikstür (1138 vaka; `main`'deki 13 yeni balıktan, PR #106, sonra 1167 vaka ile yeniden ölçüldü, sonuç aynı; kalsiyum ve magnezyum bilgiye çevrildikten sonra 2026-11-30'da `main`'deki fikstürle yine ölçüldü: 1167 vakanın 62'si, puan ve hüküm farkı 0): 62 vaka değişti; hiçbirinin puanı, durumu ya da su değeri ölçütü değişmedi. 31 vakada yalnız `marinePh` metnindeki hedef (8–8,2 → 8–8,3), 31 vakada yalnız `marineWater` satırları. Fikstürde 8,2–8,3 arası pH, kalsiyum/magnezyum ölçümü ve 1,017–1,020 arası yalnız balıklı tuzluluk yok.
- Temsilî örneklerin girdileri (gerçek katalog; `src/lib/__tests__/marine-targets.test.ts` aynı girdilerle 1.22.0 puanlarını sınar): 100×50×50 cm, net 200 litre tuzlu su akvaryumu; yalnız balık: 2 × `ocellaris-clownfish`; omurgasızlı: aynı balıklar + 1 × `cleaner-shrimp`; ekipman `eheim-classic-250` ve `eheim-thermo-150`; son ölçüm 25 °C, pH 8,1, özgül ağırlık 1,025, KH 9 dKH, amonyak 0, nitrit 0, nitrat 10 mg/L, kalsiyum ve magnezyum ölçülmemiş. Her örnekte yalnız yazılan değer değişir.
- Temsilî örneklerin sonuçları (okun solu 1.21.0, sağı 1.22.0): yalnız balık pH 8,25 ve 8,3 "Dikkat 74" → "İyi 99"; pH 8,31 "Dikkat 74" kalır; omurgasızlı pH 8,25 "Dikkat 74" → "İyi 99"; omurgasızlı kalsiyum 360 / magnezyum 1200, 460 / 1400 ve 420 / 1300 "İyi 99" kalır (uyarı yok); yalnız balık 1,018 "İyi 99" kalır (etiket "Kabul edilebilir"); yalnız balık KH 6 "İyi 99" kalır.

## Sonuçlar

- pH 8,21–8,30 tutan deniz akvaryumu artık uyarı görmez.
- Omurgasızlı akvaryum kalsiyum ve magnezyumu kaynaklı aralığın yanında bilgi olarak görür; uyarı ya da puan etkisi yoktur.
- Altın fikstür kod ve belge commit'inden ayrı bir fikstür commit'inde üretildi; `main` alındıktan (13 yeni balık, PR #106) sonra yine ayrı bir fikstür commit'inde yeniden üretildi.

## Denetim

- Claude, sıfır bağlam (2026-11-29): özgül ağırlığın üç ondalıkla yazımı ve bir İngilizce metin düzeltildi.
- Codex: iki kez limitle yarıda kaldı, tamamlanmadı. Yarıda kalmadan önce fikstürü, dokuz örnek puanı, kaynak eşleşmesini ve tip denetimini doğruladı; sınır, yedek, form ve metin testlerini ekledi (`marine-targets.test.ts`, `backup-restore.test.ts`, `aquarium-selection-pages.test.ts`, `marine-water.test.ts`).
- Gemini 4 Argon, salt okuma: yalnız kod ve belge inceledi, kodda hata bulmadı; dört belge bulgusu düzeltildi. Ürün turunu bitiremedi.
- Devin (SWE-2.1 High, salt okuma, 2026-11-30): kalsiyum ve magnezyumun mercansız omurgasızlı akvaryumu da değerlendirdiğini (kapsam hatası) buldu; düzeltildi. Aynı turda ekran, metin ve belge düzeltmeleri yapıldı (hedef dışı rozeti, yalnız balıklı kaynak cümlesi, İspanyolca alt uç, `docs/DATA_SOURCES.md` pH).
- Ekranlar başsız Chrome'da görüldü (bu düzeltme turundan önceki hâliyle).
- `marine-water.test.ts` ve `aquarium-selection-pages.test.ts` içindeki üç dilli testler dil paketini yüklemediği için İngilizce ve İspanyolcada da Türkçe metinle koşuyordu; paket artık yüklenir.
