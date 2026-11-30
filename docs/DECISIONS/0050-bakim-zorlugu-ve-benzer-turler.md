# 0050 — Bakım zorluğu, karıştırılabilir ve benzer türler

- Tarih: 2026-11-30
- Durum: Veri, kural ve eşikler onaylandı (Burak, 2026-11-30). Ürün sahibi (`buraksenfx`) 2026-11-29'da veri dondurmasını (karar 0039) yalnız bu iş için açtı. Kural netleştirmeleri ve yöntem teknik karardır (Claude). Numara: 0048 (deniz suyu hedefleri 2, PR #107, `409f1cb`) ve 0049 (ısıtıcıda dış termostat uyarısı, PR #108, `ad21446`) ayrı kararlardır ve `main` dalındadır.
- Dayanak: karar 0039 (2. madde), `docs/DATA_SOURCES.md` → "Tür bakım bilgisi alanları", `docs/CATALOG_LOG.md` 2026-11-30, `docs/research/difficulty-2026-11/` ve ek paket `docs/research/difficulty-2026-11-ek/`.

## Karar

1. **Dondurma yalnız bu iş için açıldı.** Katalogdaki 471 türün kayıtlı kaynaklarında yalnız bakım zorluğu ve karıştırılan tür arandı; ilk taramanın dışında kalan 13 balık (Canberk'in dalından paket 2, PR #106; katalog 484) aynı kurallarla ek pakette işlendi. Yeni tür, yeni kaynak ailesi ve başka alan yok. Bundan sonra dondurma aynen sürer.
2. **Zorluk kuralı.** Yalnız kaynağın düzyazısındaki koşulsuz açık ifade; yapısal etiketler (Seriously Fish kutusu, Fishipedia alanı) ve FishBase sayılmaz. Koşullu, göreli, "most X" ve "specialised care" cümleleri tek başına değer vermez; çelişkide koruyucu değer. Ayrıntı `docs/DATA_SOURCES.md`. Kaynak yazmıyorsa alan boş kalır ve ekran "bilgi yok" der.
3. **Karıştırılabilir türler.** Yalnız kaynağın açıkça yazdığı karışıklık, yanlış adla satış ya da gözle ayırt etme ölçütü. Her kaydın kendi `sourceUrl` adresi vardır; kart kayıtları kaynağa göre kümeleyip her kümenin altına kaynağını yazar. Bilimsel adı yazılmayan tür kaydedilmez (yaygın adı çevirmek uydurma olur).
4. **Kanıt.** Her zorluk ve her karıştırılan tür kaydının özgün alıntısı, adresi ve okuma günü `src/data/species-care-evidence.ts` içindedir; tarayıcıya gitmez. E3'ten kalan ve alıntısı bulunamayan 16 değer Devin denetimiyle (2026-11-30) kaldırıldı; zorluğu dolu her türün alıntısı vardır.
5. **Benzer bakım isteyen türler** kaynak iddiası değil, katalogdan hesaptır (`src/lib/similar-species.ts`): aynı kategori ve su türü, aynı cins ya da grup, örtüşen sıcaklık ve pH, boyun yarısı ile iki katı arası, en çok 5 tür. Kaynaklı av/avcı ilişkisi iki yönde de elenir. Ekran "birlikte tutulabilir demek değildir" der. Uyumluluk motoru bu alanların hiçbirini kullanmaz.
6. **Dikkat isteyen noktalar.** Kaynakta zorluk yoksa kart katalogdaki olguları yazar, not vermez.

## Onaylanan eşikler (Burak, 2026-11-30)

- Dikkat noktaları (`ATTENTION_THRESHOLDS`, `src/lib/species-card.ts`): en az hacim 300 L ve üstü, en az grup 6 ve üstü, sıcaklık aralığı 3 °C ve altı, pH aralığı 0,5 ve altı.
- Benzer türler: en çok 5 tür, boy oranı 0,5–2 katı (`SIMILAR_SPECIES_LIMIT`, `SIMILAR_SIZE_RATIO`). Bu listeler ve dikkat noktaları uyumluluk puanını etkilemez.

## Sonuç

- Ek paket sonrası zorluk 99 türde dolu (önce 41; 76 `easy`, 21 `notForBeginners`, 2 `expertsOnly`), karıştırılabilir tür 161 türde 244 kayıt. Kullanıcı verisi ve motor sonucu değişmedi; eski kayıtlar etkilenmez.
- Geri alma: `species-care.ts`'ten `confusedWith` alanları ve yeni `difficulty` değerleri, kanıt dosyası ve kartın üç bölümü çıkarılır; başka veri bağımlı değildir.
