# 0051 — "Harici termostata bağlı" kullanıcı seçeneği

- Tarih: 2026-11-30
- Durum: Uygulandı; denetim bekliyor. Ürün sahibi (`buraksenfx`) 2026-11-30'da istedi ("kullancıya bu bilgeri isteyelm"). Alan adı, kuralın biçimi ve metinler Claude'un kararıdır. Motor 1.24.0, kural seti 1.21.0.
- Bağlı kararlar: 0049 (sabit sıcaklık kontrolü olmayan ısıtıcının sarı uyarısı), 0017 (elle girilen ekipman değeri), 0027 (yedekten geri yükleme).

## Bağlam

Karar 0049'a göre üreticisi sabit sıcaklık kontrolü olmadığını yazan ısıtıcı (bugün yalnız Dophin AH-1002) sarı `externalThermostatRequired` uyarısı alır; önerimiz cihazı harici termostata bağlamaktır. Öneriyi yapmış kullanıcının bunu söylemesinin yolu yoktu, uyarı hep kalıyordu.

## Karar

1. **Kayıt.** Ekipman kaydına isteğe bağlı `externalThermostatConnected?: boolean` gelir. İşaretsiz kayıtta alan yazılmaz. Göç yoktur: eski kayıtlar ve yedekler olduğu gibi geçerlidir, depolama anahtarı ve yedek sürümü değişmez. Boolean olmayan değer projenin kalıbıyla (0017'deki alanlar gibi) şemadan geçmez: yedek reddedilir, depodaki kayıt karantinaya gider. Motor ayrıca yalnız `true` değerini sayar.
2. **Hangi cihazda.** Yalnız işareti kabul eden cihazda (`acceptsExternalThermostat`: `requiresExternalTemperatureControl`, pasif olmayan, ısıtıcı ya da ısıtıcılı filtre). Öbür cihazda seçenek görünmez, saklı işaretin etkisi yoktur. Formda cihaz, marka, tür ya da arama değişince işaret sıfırlanır; kaydederken işareti kabul etmeyen cihazdan alan silinir.
3. **Motor.** İşaretli kayıt uyarıda sayılmaz. İşaret kayda aittir: aynı modelden iki kayıttan yalnız biri bağlı olabilir. `names` ve `count` bağlı olmayan cihazlara göredir; hepsi bağlıysa uyarı çıkmaz. `alone`, kullanılabilir ısıtıcıların hepsi bağlı olmayan işaretli cihazsa true; bağlı bir cihaz da varsa false olur (öneri "bağlayın ya da çıkarın"). Puan, ölçütler, hüküm, tavan, kapasite ve veri güveni değişmez.
4. **Kullanıcının beyanı.** Ekipman kartında "Senin beyanın: harici termostata bağlı" yazar, formda "Bu senin beyanındır, doğrulanmaz." denir. Kataloğa yazılmaz, doğrulanmış bilgi sayılmaz.
5. **Arayüz.** Ekleme penceresinde küçük onay kutusu; var olan kayıtta karttaki satır ve "Değiştir" ile açılan, elle girilen değerin kullandığı düzenleme penceresi. İşaret varsayılan olarak boştur.
6. **Uyarı metni.** Sonuna tek cümle: "Bağlıysa bunu Ekipmanlar sayfasında işaretleyin." Üreticinin yazdığı önce, "önerimiz" sonra, seçenek en sonda durur. EN ve ES metinlerini Claude yazdı.
7. **Sürüm.** Uyarının koşulu değiştiği için kural seti 1.21.0. Yeni uyarı kodu (67) ve ölçüt açıklaması (41) yok; sonuç nesnesinin biçimi değişmez.

## Değerlendirilen seçenekler

- **Harici termostat cihazını tanımak** (ör. Ferplast HYDROSET): motorda kategori yok, ayrı veri kararı ister (0049, açık iş).
- **Akvaryum düzeyinde işaret:** iki ısıtıcıdan yalnız biri bağlıysa yanlış olur. Reddedildi.
- **Geçersiz değeri sessizce silmek:** öbür alanların kalıbından ayrılırdı. Reddedildi.
- **Puanı da değiştirmek:** 0049'da puan zaten değişmiyor. Reddedildi.

## Ölçüm (2026-11-30)

- Karar 0049'daki 1.410 kurulumun aynı girdileri ve aynı katalogla `main` `858733f` (motor 1.23.0) ile bu dal (1.24.0): puan, hüküm, ölçüt farkı 0; uyarı kodu, düzeyi ve değişkenleri aynı. AH-1002'li 11 kurulumda yalnız uyarı metnine seçenek cümlesi eklendi; öbür 1.399 birebir aynı.
- Aynı 11 kurulumda AH-1002 işaretlenince yalnız sarı uyarı kalktı; puan, hüküm, ölçüt ve öbür uyarılar aynı.
- Altın fikstür yeniden üretildi, `main`'dekiyle birebir aynı.

## Doğrulama

- `packages/compatibility-engine/test/external-thermostat-option.test.ts`: sürüm; işaretli, işaretsiz, karışık, iki model, aynı modelden iki kayıt, termostatlı, tanınmayan, pasif, ısıtıcılı filtre, elle güç, geçersiz değer. Her durumda sonuç işaretsiz haliyle yalnız bu uyarıda ayrılır.
- `packages/domain/test/schemas.test.ts`, `src/lib/__tests__/backup-restore.test.ts`: isteğe bağlı boolean, eski yedek, koruma, yanlış tür.
- `src/lib/__tests__/external-thermostat.test.ts`: ekleme ve düzenleme penceresi, kart, sıfırlama, üç dil, erişilebilirlik. `engine-text.test.ts`, `catalog-slice.test.ts`, `scripts/test-health.cjs`: metin, gereken parçalar, gerçek katalog.
- Yerel sunucuda 375 px genişlikte TR/EN/ES denendi: klavyeyle işaretleme, kaydetme, sayfa yenilenince uyarının kalkması, işaret kaldırılınca geri gelmesi, yatay kayma olmaması.

## Geri alma

Eski kod alanı bilmez ve yok sayar (bilinmeyen alanlar korunur, karar 0027); uyarı yeniden çıkar, veri kaybolmaz.
