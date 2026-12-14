# 0049 — Sabit sıcaklık kontrolü olmayan ısıtıcı

- Tarih: 2026-11-29
- Durum: Kabul edildi ve uygulandı. Ürün sahibi (`buraksenfx`) 2026-11-29'da Canberk'in dalındaki bu kuralın alınmasını onayladı ("bunları ekle"); ölçümü gördükten sonra 2026-11-30'da uyarı düzeyini seçti: "Düşmesin, sarı uyarı". Alan adı, kuralın biçimi, ölçüm ve metinler Claude'un teknik kararıdır. Motor 1.23.0, kural seti 1.20.0.
- Fikir: Canberk (`origin/codex/catalog-main-integration`, `aefcab2`; dalın kendi karar 0035'i, motor "1.14.0"). Dalın kodu, sürümü, altın fikstürü ve karar dosyası alınmadı; bu karar onların yerine geçer. Dalın 0035 numarası `main`'de kullanılmadı ve bu kayıtla kapanır.
- Sürüm sırası: motor 1.22.0, kural seti 1.19.0 ve karar 0048 (deniz suyu hedefleri 2) PR #107 ile `main`'e birleşti (`409f1cb`, 2026-11-30); bu dal onu merge commit ile aldı. Altın fikstür yeniden üretildi, `main`'dekiyle birebir aynı çıktı.

## Bağlam

- Dophin AH-1002 10 W, Canberk'in dalından paket 1'de (2026-11-29, PR #105) bırakılmıştı: üretici cihazın sabit sıcaklık kontrolü olmadığını yazıyor, motor bunu ayırt etmiyordu. Katalogda olsaydı sağlık analizi onu ayarlı bir ısıtıcı gibi "Üretici hacim aralığı uygun" diye değerlendirirdi.
- Üreticinin sayfası (https://www.qimeigroup.com/Products_detail/dophin-preset-plastic-heater-ah1000.html, 2026-11-29 okundu): "AH-1000 & AH-1001. With thermomstat heater, pre-set the temperature at 26-28C." ve "AH-1002 Suitable for salt water and fresh water. No constant temperature heating, do place a thermometer to read water temperature." Tablo: "AH-1002 (10W) | 20L/5Gal".
- Üretici yalnız şunu söylüyor: cihazda sabit sıcaklık kontrolü yok, suyun sıcaklığı termometreyle izlenmeli. Harici termostat ya da termostatlı ısıtıcı AquaMind'in önerisidir; üretici bunu yazmıyor.
- Motorda harici termostat ya da sıcaklık kontrol cihazı kategorisi yok (`Equipment["category"]`: filter, lighting, heater, co2, uv, air_pump, dosing_pump, other). Katalogda `other` altında Ferplast HYDROSET "elektronik termostat" var; motor onu tanımaz.

## Karar

1. **Veri.** Ekipman profiline isteğe bağlı `requiresExternalTemperatureControl` alanı gelir (`src/data/catalog-equipment.ts` ve motorun `EquipmentProfileInput`'u; ad Canberk'in dalındakiyle aynı, ileride birleşme kolay olsun). Yalnız üretici cihazın sabit sıcaklık kontrolü olmadığını açıkça yazıyorsa true olur; tahmin edilmez. Bugün yalnız `dophin-ah-1002-10`. 283 ısıtıcı ve ısıtıcılı filtre kaydı tarandı; kaynağı bunu açıkça yazan başka cihaz çıkmadı (`docs/CATALOG_LOG.md`, "2026-11-29 Canberk'in dalından paket 3").
2. **Kapasite.** Cihazın gücü ve hacmi kapasite hesabına bugünkü gibi girer: suyu gerçekten ısıtır. (Dal cihazı kapasiteden ve "hesaplamaya hazır" sayısından çıkarıyordu; değeri kaynakta yazılı olduğu için burada çıkarılmadı. Böylece veri güveni ve kapasite uyarıları değişmez, kural tek bir yerde kalır.)
3. **Yalnız sarı uyarı.** Kurulumdaki kullanılabilir ısıtıcılardan (doğrulanmış katalog kaydı ya da elle değer girilmiş kayıt; pasif taban kablosu sayılmaz) biri işaretliyse sarı `externalThermostatRequired` çıkar, başlık "Isıtıcıda sabit sıcaklık kontrolü yok". Başlık yalnız üreticinin yazdığını söyler; harici termostat yalnız gövdede "önerimiz"dir (2026-11-30; önceki başlık "harici termostat gerekli" diyordu ve kaynaktan ileri gidiyordu). Tek ısıtıcı bu cihaz olsa bile hiçbir ölçüt, genel puan, hüküm ya da tavan değişmez. Uyarı canlı riski sınıfında (`LIVESTOCK_RISK_WARNING_CODES`) ve tür notlarında değildir; sağlık sayfasında risk listesine girer, bu yüzden "Belirgin bir risk görünmüyor" kutusu çıkmaz.
4. **`alone` yalnız metni seçer.** Kullanılabilir ısıtıcıların hepsi işaretliyse `alone: true`; işaretsiz bir ısıtıcı da varsa `alone: false`. "İşaretsiz" yalnız katalogda bu işaretin bulunmadığını söyler; öbür cihazın termostatı olduğu iddia edilmez. Metin öbür ısıtıcıdan söz etmez; öneri cihazı harici termostata bağlamak ya da çıkarmaktır.
5. **Elle girilen ve tanınmayan ısıtıcı.** Katalogda işareti bulunmayan, geçerli elle güç girilmiş ısıtıcı (karar 0017) kullanılabilir listeye işaretsiz girer (AH-1002 yanında `alone: false`). Katalogda kaynaklı işaret varsa elle güç girmek bunu silmez. Tanınmayan ve geçerli elle değeri olmayan ısıtıcı listeye girmez (AH-1002 yanında `alone: true`): özellikleri bilinmediği için hesaba katılmaz. Ayrıca "Katalogla eşleşmeyen ekipman" uyarısı ve `unknownEquipment` kaydı çıkar.
6. **Metin (TR/EN/ES, Claude yazdı).** Tek başına: "Dophin AH-1002 10 W: üreticisi bu cihazda sabit sıcaklık kontrolü olmadığını yazıyor ve suyun sıcaklığının termometreyle izlenmesini istiyor. Önerimiz: cihazı harici bir termostata bağlayın ya da yerine termostatlı bir ısıtıcı kullanın." Yanında işaretsiz ısıtıcı: "… Önerimiz: cihazı harici bir termostata bağlayın ya da çıkarın." İşaretli cihaz sayısı (`count`) birden çoksa cihazlar çoğul yazılır (aynı modelden ikisi de); birden çok model adı varsa üretici de çoğuldur. İngilizce başlık "Heater without constant temperature control", İspanyolca "Calentador sin control de temperatura constante".
7. **Sürüm.** Motor 1.23.0, kural seti 1.20.0: yeni uyarı kodu (67 kod) ve koşulu. Ölçüt açıklamaları (41) değişmedi; yeni eşik yok. Sonuç nesnesinin biçimi değişmez.

## Değerlendirilen seçenekler

- **Kırmızı uyarı ve tavan (ilk öneri, A):** tek ısıtıcıysa kırmızı, ısıtıcı ölçütü en çok 45, genel en çok "Dikkat 74" (20 L, 10 kiraz karides: İyi 98 → Dikkat 74; ölçülen 1.405 kurulumun 3'ü "İyi"den "Dikkat"e iniyordu). Ürün sahibi 2026-11-30'da reddetti: "Düşmesin, sarı uyarı".
- **Normal ısıtıcı saymak (bugünkü davranış):** üreticinin açık uyarısını gizler; reddedildi.
- **Kesin tehlike ("Uygun değil"):** cihaz değiştirilebilir (karar 0046, ekipman). Reddedildi.
- **Kapasiteden çıkarmak (daldaki yol):** gücü kaynakta yazılı; çıkarmak veri güvenini ve kapasite uyarılarını da değiştirir, etkisi dağılır. Reddedildi.
- **Harici termostat cihazını tanımak:** motorda kategori yok; `other` kaydına yeni bir işaret ("sıcaklık kontrol cihazı") açmak ayrı bir veri kararıdır ve kaynağın (Ferplast HYDROSET sayfası bu okumada açılmadı) okunmasını ister. Açık iş.

## Ölçüm (değişiklikten önce ve sonra, aynı katalogla)

- Kümeler: altın fikstür vakaları (1.167), `scripts/test-health.cjs` senaryolarının yaptığı bütün analiz çağrıları (234, AH-1002 senaryosunun 5 çağrısı dahil) ve AH-1002 için 9 elle kurulmuş kurulum (7'si AH-1002'li, 2'si karşılaştırma). Toplam 1.410 kurulum. Önce: `main` `409f1cb` (motor 1.22.0, kural yok), sonra: bu dal (motor 1.23.0); iki tarafa aynı girdiler ve aynı katalog verildi (2026-11-30).
- Sonuç: 1.410 kurulumda puanı, hükmü ya da ölçütü değişen 0. 11 kurulum (7 elle kurulmuş, 4 `test-health.cjs` çağrısı) yalnız sarı uyarı aldı, hepsi AH-1002 içeriyor; AH-1002 içermeyen 1.399 kurulumun çıktısı, `main`'in kendi kataloğuyla da birebir aynı. "İyi"den "Dikkat"e inen 0.
- Sarı uyarı alan 7 elle kurulmuş kurulum (puanlar önce ve sonra aynı):
  - 60 L, 10 neon, Aquael PAT Mini + yalnız AH-1002: Dikkat 74 (10 W 60 L için zaten küçük).
  - 20 L, 10 kiraz karides, Dophin FC-602 + yalnız AH-1002: İyi 98.
  - 20 L, 10 kiraz karides, FC-602 + AH-1002 + AH-1001 (termostatlı): Dikkat 74.
  - 20 L, 10 kiraz karides, FC-602 + AH-1002 + elle 25 W girilen ısıtıcı: Dikkat 74.
  - 20 L, 10 kiraz karides, FC-602 + AH-1002 + katalogda tanınmayan ısıtıcı: İyi 95.
  - 20 L canlısız, FC-602 + AH-1002: İyi 94.
  - 100 L, 1 Japon balığı (soğuk su), PAT Mini + AH-1002: Dikkat 74.
- Değişmeyen karşılaştırmalar: yalnız AH-1001 (termostatlı) ve yalnız elle 25 W girilen ısıtıcı İyi 98.
- `scripts/test-health.cjs`: AH-1002'li 4 çağrı da yalnız sarı uyarı aldı (İyi 98, Dikkat 74, İyi 95, İyi 98; önce ve sonra aynı).
- İlk ölçüm (motor 1.21.0 üstünde, 1.405 kurulum) da aynı sonucu vermişti: puan, hüküm ya da ölçüt farkı 0.
- Altın fikstür 1.22.0'ınkiyle birebir aynı: ısıtıcı vakaları kimlik sırasıyla ilk 30 ısıtıcıdır, `dophin-ah-1002-10` bu aralıkta değil.

## Doğrulama

- `packages/compatibility-engine/test/heater-external-control.test.ts`: sürüm; işaretli sonucun işaretsiz ikizinden yalnız sarı uyarıyla ayrıldığı (puan, hüküm, ölçüt, öbür uyarılar aynı): tek ve çift cihaz, termostatlı, elle değerli, tanınmayan, geçersiz elle değerli ve doğrulanmamış ısıtıcı yanında, eksik güç ya da hacim, ısıtıcılı filtre, soğuk su, deniz, canlısız akvaryum, küçük ve büyük hacim.
- `src/lib/__tests__/engine-text.test.ts`: üç senaryo (tek, iki farklı model, termostatlı ısıtıcıyla); motorun Türkçe metniyle dil dosyasının aynı olması, değişkenlerin okunuşu, kod sayıları. Üç dilde: başlık; önerinin "Önerimiz / We suggest / Te sugerimos" ile yazılması; `alone: false` metninde öbür ısıtıcıya "termostatlı / with a thermostat / con termostato" denmemesi; iki metnin de tekil ve çoğulu.
- `scripts/test-health.cjs`: gerçek katalogla AH-1002 (20 L karides: İyi 98 kalır, sarı uyarı; AH-1001 ile uyarısız; tanınmayan ve elle değerli ısıtıcı; "risk yok" kutusunun çıkmaması).
- `scripts/test-catalog-flow.cjs`: AH-1002'nin değerleri, işareti ve kaynağı; işaretin yalnız bu kayıtta olması.

## Sıradaki ayrı iş

- Kapandı (2026-11-30): ürün sahibinin istediği isteğe bağlı "Harici termostata bağlı" kullanıcı seçeneği karar 0051 ile yapıldı (`0051-harici-termostata-bagli-secenegi.md`, motor 1.24.0).

## Açık işler

- Harici termostat cihazı (ör. Ferplast HYDROSET) kurulumda olsa da uyarı kalkmaz; motor böyle bir cihazı tanımıyor. Kullanıcı AH-1002'yi harici termostata bağladıysa bunu kendisi işaretler (karar 0051).
- Kapandı (2026-11-30): Jeneca BX-29, SX-265 500 W ve Resun RH9000'in kaynakları okundu; üçü de sıcaklık kontrollü, işaret konmadı (`docs/CATALOG_LOG.md`, "2026-11-30 Üç ısıtıcı ailesinin sıcaklık kontrolü"). Katalog ve motor sonucu değişmedi.
- Codex karşı kontrolü limit yüzünden yarım kaldı; kontrolü Claude tamamladı (aşağıda).

## Kontrol turu (2026-11-30)

- Codex başladı, limit yüzünden raporunu yazamadan kesildi; Claude sıfır bağlamla Codex'in bıraktıklarını da denetleyip tamamladı. Aynı turda kural ürün sahibinin kararıyla kırmızıdan sarıya çevrildi; tavan sabiti, kırmızı düzey ve `externalControl` ölçüt açıklaması kaldırıldı.
- Sarı kuralı Antigravity (Gemini) sıfır bağlamla okudu: puana dolaylı etki, ölü kod ve belge-kod çelişkisi bulmadı. Tek bulgusu metindeydi (öbür ısıtıcıya kaynaksız "termostatlı" denmesi, birden çok öbür ısıtıcıda tekil kalması); düzeltildi. "Durmadan ısıtır" ve "fazla ısınabilir" ifadeleri de üreticinin yazmadığı çıkarım olduğu için çıkarıldı.
- Codex 2026-11-30'da salt okumayla yeniden denetledi (PR #108): puana ya da hükme doğrudan etki görmedi. İki metin bulgusu düzeltildi: "başka ısıtıcı olması bu cihazı kapatmaz" cümlesi kaynakta olmadığı için üç dilde kaldırıldı; tekil/çoğul model adı yerine işaretli cihaz sayısına bağlandı (yeni değişken `count`).
- Tanınmayan ısıtıcının anlatımı (5. madde, `docs/COMPATIBILITY.md`, `version.ts`) kodla aynı yapıldı.
- Yeni sınır testleri: tanınmayan cihazda eksik, geçersiz ve geçerli elle güç; doğrulanmamış profil; güç ya da hacim eksikliği; elle değerin kaynaklı işareti silmemesi; ısıtıcılı filtre; pasif kablo; soğuk su; deniz; kapasite uyarılarının kalması; üç dilde tekil ve çoğul metin.
- Ölçüm o gün yeniden çalıştırıldı. İşaret bellekte silinerek koşulan motor aynı 1.405 kurulumda eski ölçümle birebir aynı sonucu verdi.
- Kaynak yeniden okundu: AH-1002 10 W, 20 L ve sabit sıcaklık kontrolünün olmaması doğrulandı.
