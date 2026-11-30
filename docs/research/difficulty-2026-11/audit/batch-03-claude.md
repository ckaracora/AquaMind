# Parti 3 denetimi (Claude Opus 5.5, 2026-11-30)

Kararları Gemini 4 Argon yazdı; denetim önbellekteki sayfa metinleriyle, sıfır bağlamla yapıldı. `verify_decisions.py` değiştirilmedi. Lider ek kuralları (2026-11-30) uygulandı.

## Mekanik denetim

Önce 59 alıntı, 0 bulunamayan, 0 hata. Sonra 53 alıntı (55 parça), 0 bulunamayan, 0 hata. Tek uyarı: livingstonii-cichlid'in fishbase.org sayfası engelli (alıntı yok).

## Anlam denetimi

16 dolu zorluk kaydının ve 31 türün bütün karıştırma kayıtlarının (43 alıntı) alıntı çevresi okundu. `none` kararları örnekle değil, açılabilen bütün sayfalarda ifade taramasıyla denetlendi; PFK ve OATA genel sayfalarında yalnız türü anan bölümler tarandı. Açılmayan PDF: endler'in OATA "Guppies and mollies" belgesi.

## Değişiklikler

| Tür | Eski | Yeni | Gerekçe | Alıntı |
|---|---|---|---|---|
| harlequin-rasbora | none / null | add / easy | Kaçırılmış, koşulsuz yeni başlayan önerisi (SF) | "…an unreserved recommendation for those new to fishkeeping." |
| honey-gourami | none / null | add / easy | Kaçırılmış, koşulsuz yeni başlayan önerisi (SF) | "…is a good subject for those new to the hobby given its peaceable nature and relative adaptability in terms of water chemistry." |
| green-neon-tetra | add / notForBeginners | none / null | Alıntı topluluk uyumunun gerekçesi; aynı sayfa bakımın genelde az sorunlu olduğunu söylüyor | "Maintenance generally presents few problems although a degree of care is necessary" |
| indian-glass-fish (confusedWith) | P. lala | P. lala + Chanda siamensis | Kaynak ikisini birlikte sayıyor; alıntı ikisini de kapsayan cümleyle değişti. Sayfa yalnız "C. siamensis" yazıyor, cins C. ranga = Chanda ranga'dan açıldı | "Parambassis lala and C. siamensis are often imported under its name." |
| leopard-sailfin-pleco (confusedWith) | boş | Hypostomus (cins) | Kaçırılmış açık ifade (ScotCat) | "can sometimes be confused with other suckermouth catfishes such as Hypostomus for example" |
| hengeli-rasbora (confusedWith) | 3 tür | Trigonopoma pauciperforatum çıkarıldı | Yalnız ticari ad benzerliği (ek kural) | "It is sometimes sold as the 'glowlight rasbora', a name also applied to Trigonopoma pauciperforatum." |
| jack-dempsey (confusedWith) | Rocio ocotal, R. gemmata | boş | Taksonomik anahtar; dar endemikler, karışma ya da satış ifadesi yok (ek kural) | "R. octofasciata is told apart from these congeners by the following combination of characters…" |
| high-fin-green-phantom-l200a (confusedWith) | commonName "L200" | commonName null | L200 iki türün ortak kodu, H. subviridis'in adı değil | — |
| freshwater-needlefish (confusedWith) | Xenentodon canciloides | boş | Sayılı cins içi teşhis listesi (son ek kural) | "Following Roberts (1989), X. cancila can be distinguished from its only congener…" |
| giant-snakehead (confusedWith) | Channa diplogramma | boş | Ölçü/pul/omur teşhis listesi | "C. micropeltes can be distinguished from C. diplogramma by a combination of characters…" |
| glowlight-danio (confusedWith) | Danio flagrans, D. aesculapii | boş | Biri ölçü listesi ("closely resembles" tek başına yetmez), öbürü 1937'deki bilimsel yanlış tanımlama | "body deeper (26.6-31.6 % SL vs. …)" |
| green-neon-tetra (confusedWith) | diş teşhisi alıntısı | aynı iki tür, görsel alıntı | Gözle ayırt etme cümlesi aynı sayfada var | "A greener lateral stripe that extends to the caudal-fin base and duller red flanks separate it from P. innesi and P. axelrodi." |
| indochinese-needlefish (confusedWith) | Roberts listesi alıntısı | aynı tür, görsel ve ticaret alıntısı | Aynı sayfadaki sade ayırt etme cümlesi | "…its congener X. cancila, from which it differs in its slender, delicate jaws and smaller size" |
| flameback-bleeding-heart-tetra (confusedWith) | kanca/omur alıntısı | aynı iki tür, görsel alıntı | Aynı sayfadaki kırmızı leke ölçütü | "…can be told apart from the other bleeding heart tetras quite easily since it uniquely possesses a red, wedge-shaped patch…" |
| king-kong-shrimp | keep / notForBeginners | keep-unverified / notForBeginners, alıntı, adres ve tarih null | Lider kararı: kaynak sayfası King Kong'u anmıyor (Black Crystal Bee); PFK notu da yanlıştı (biri fiyat, biri Sulawesi karidesi) | eski: "Black Crystal Bee Shrimps are considered somewhat delicate and so they are not recommended for beginners." |
| golden-wonder-killifish | add / easy | none / null | Lider kararı: FishBase kabul edilen bakım kaynağı değil, başka dayanak yok | eski: "Is easy to maintain in the aquarium (Ref. 27139)." |

## Bilinçli bırakılanlar (lider bilsin)

- freshwater-bumblebee-goby / Brachygobius kabiliensis: ayırt etme açık, ama SF iki adı da "nominal taxa" sayıyor. "B. doriae-type fishes" belirli tür olmadığı için eklenmedi.
- golden-king-tiger-pleco-l333 / L066 ve L400: kaynaklara göre L066 (Fishkeeper'a göre L400 de) aynı türün formu; karışıklık ifadesi açık.
- giant-gourami, endlicheri-bichir: koşulsuz "incredibly hardy" var; dev boy/tank nedeniyle null bırakılması korundu.
- green-spotted-puffer, hujeta-gar, leleupi-cichlid, giant-sailfin-molly, least-killifish: göreli, bağlama bağlı ya da dolaylı ifade; null doğru.

## Son sayılar

easy 12, notForBeginners 4 (1'i keep-unverified), expertsOnly 0, null 63. confusedWith 28 tür, 38 kayıt; FishBase dayanaklı karıştırma kaydı yok.
