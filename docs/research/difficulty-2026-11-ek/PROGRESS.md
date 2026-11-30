# Bakım zorluğu ek paketi — 13 balık (2026-11-30)

- Kapsam: Canberk paket 2'deki, ilk 471 türlük taramanın dışında kalan 13 balık (`species-index.json`). Sayfa metinleri `candidates/<id>.md`; kararlar `decisions/batch-01.json`; sertlik çıkarımı `hardness.json`.
- Doğrulama: `python -I scripts/difficulty-research/verify_decisions.py 1 --research docs/research/difficulty-2026-11-ek` → 13/13 tür, 12 alıntı / 12 parça, 0 bulunamayan, 0 hata, 0 uyarı.
- Sonuç: 13 türde de zorluk değeri yok (Claude denetimi `kitty-tetra-heliacus` `easy` değerini kaldırdı: cümle bütün tetraları anlatıyor). Karıştırılabilir tür 8 sahip türde 12 kayıt. `src/data/species-care.ts` 436 → 444 kayıt, `species-care-evidence.ts` 331 → 343 satır.
- Toplam (ek paket sonrası): zorluk 99 tür (76 `easy`, 21 `notForBeginners`, 2 `expertsOnly`), karıştırılabilir tür 161 türde 244 kayıt, katalog bağlantılı 77 kayıt.
- Sertlik: 10 türün dGH değeri `hardness.json` içindedir; `lowes-tetra`, `reed-tetra-elachys` ve `shortnose-gar` için kurala uygun değer yok (Fishipedia değeri doğal yaşam alanı bölümünde). `src/data/species-care.ts`'e işlendi (sertliği dolu tür 385 → 395, bakım kaydı 444 → 448); yalnız gösterilir, uyumluluk hesabına girmez.
- Eş ad: eski kayıtlarda 8 eş ad eşleşmesine `speciesId` eklendi. Kendi eş adıyla çakışan 5 kayıt sayfa kanıtına göre ayrı/yanlış uygulanan tür adı olduğu için korundu ama kendi türüne bağlanmadı.
- Benzer tür: kaynaklı av/avcı ilişkisi iki yönde de benzer tür listesinden elenir; motor değerleri değişmedi.
