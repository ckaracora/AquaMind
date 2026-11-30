# Parti 5 denetimi (Claude, 2026-11-30)

Kararları yazan: Gemini 4 Argon. Denetleyen: Claude Opus 5.5, sıfır bağlam, önbellekteki sayfa metinleriyle. Lider ek kuralları uygulandı. `verify_decisions.py` değiştirilmedi.

## Mekanik denetim

Başta 63 alıntı / 68 parça, 0 bulunamadı, 0 hata. Düzeltmeden sonra 51 alıntı / 56 parça, 0 bulunamadı, 0 hata. 2 uyarı: fishbase.org sailfin-molly ve silver-mono sayfaları engelli; alıntı dayanmıyor. Ayrıca sailfin-molly'nin OATA "Guppies and mollies" PDF'inin metni okunmadı.

## Anlam denetimi

İncelenen: 20 zorluk kaydının ve 26 türün bütün (40) `confusedWith` kaydı. 79 türün önbellekteki bütün sayfaları zorluk ve karıştırma ifadeleri için (İngilizce, Almanca, Fransızca, İspanyolca, İtalyanca; "new to", "starting out" dahil) tarandı; FishBase karıştırma taramasına alınmadı.

### Zorluk

| Tür | Eski | Yeni | Gerekçe ve alıntı |
|---|---|---|---|
| saddleback-clownfish | easy, add | null, none | "Most clownfish in the trade are tank-bred ... excellent beginner species" grubun çoğu; saddleback anılmıyor. Fishkeeper: yalnız "popular and robust aquarium fish which thrives in mature reef aquaria". |
| ramirezi | notForBeginners, add | null, none | Cümle yalnız yabani bireyler için, çekinceli ve koşullu: "wild fish are more demanding ... arguably suitable only for experienced aquarists ... unless a reputable private breeder can be found". Sınır vaka. |
| red-striped-killifish | easy, add | null, none | Çelişki: Fishkeeper "A fish for the specialist, best kept in a well-furnished softwater aquarium" / "excellent introductory species for hobbyists who are just starting out into the world of killifish keeping"; SF "good beginner's killifish" (görünüm, üreme, ömür). Olumlular killifish içinde göreli. Sınır vaka. |
| prl-shrimp, red-fancy-tiger-shrimp, red-galaxy-shrimp, red-pinto-shrimp, red-wine-shrimp | keep / notForBeginners | keep-unverified / notForBeginners; alıntı, adres, tarih null | "Black Crystal Bee Shrimps are considered somewhat delicate and so they are not recommended for beginners." yalnız Black Crystal Bee için (king-kong-shrimp kararıyla aynı). Galaxy sayfada yalnız form olarak anılıyor. PFK "not aimed at beginners" fiyatla ilgili; arı karidesleri için "they aren't really difficult". |
| senegal-bichir | easy | easy, alıntı güçlendi | Yalnız "beginners with these fish" yerine koşulsuz "An incredibly hardy, nocturnal species with very poor vision ... recommended for beginners with these fish." |
| rusty-cichlid, rosy-barb, royal-gramma, scissortail-rasbora | not | yalnız not | Yanlış ya da kural dışı not iddiaları düzeltildi. |

### Karıştırılan türler

| Tür | Eski | Yeni | Gerekçe |
|---|---|---|---|
| red-bellied-piranha | P. piraya, P. cariba | boş | Işın/omur sayılı teşhis listesi ("Following Fink (1993) ..."). |
| red-eyed-puffer | C. irrubesco, C. borneensis, C. salivator | boş | Fishkeeper yalnız "similar-looking species"; SF ışın sayılı teşhis listesi. |
| redhead-tapajos | G. surinamensis | boş | "the majority of Geophagus species"; aynı sayfa "G. surinamensis is in fact almost never traded" ve bu tür için "among the easiest to distinguish". |
| siamese-algae-eater | + Crossocheilus oblongus | oblongus çıkarıldı | OATA "The true Siamese algae eaters are Crossocheilus oblongus" diye tanımlıyor; SF "seemingly never been exported". |
| silver-dollar-argenteus | M. hypsauchen (ayırt etmesiz alıntı) | alıntıya ayırt etme eklendi; + Myleus, Mylossoma (cins), + piranha (ortak ad) | Kaçırılmış: "closely related to both the myleus and mylossoma genera and the species are often misidentified or confused with each other."; "often mistaken for their predatory cousins." |
| redline-rasbora | T. gracile, yarım alıntı | aynı tür, gözle ayırt etme alıntısı | "smaller, more delicate-looking fish than T. pauciperforatum, has relatively longer fins, and the lateral stripe is dark in colour ..." |

## Değiştirilmeyen sınır vakalar

- platy `easy`: "Most platies and swordtails ... are easy to keep" cümlesi platy'yi adıyla anıyor; Fishipedia ES "Fácil de mantener y reproducir" destekliyor. SF koşullu.
- red-tailed-goodeid `easy`: "Very hardy and adaptable", "incredibly hardy" koşulsuz; saldırganlık mizaç.
- rusty-cichlid `easy`: "great choice for newcomers to Mbuna" (afra-cichlid, kribensis emsali).
- rope-fish `expertsOnly`: Fishkeeper "advanced aquarists only"; SF "incredibly hardy" çelişkide yazılı.
- red-rili, red-sakura `easy`: "All Neocaridina are easy to keep." (aynı sayfa yalnız Snowball ve Blue Pearl için "fairly easy").
- rainbow-shark / E. munense: ticari sarı yüzgeçli form "sometimes misidentified as E. munense". Kaldı. red-tailed-black-shark'a eklenmedi: aynı sayfadaki E. munense ayırt etme cümlesi Kottelat teşhisi, ticarette olduğu yazmıyor.
- redline-rasbora / T. gracile: karışıklık literatür adıyla ilgili, gözle ayırt etme ölçütü açık; kaldı.
- none olarak doğru: scissortail-rasbora ("provided a large enough tank"), red-garra-rufa, red-lip-goby (koşullu), redhook-myleus (koşullu), silver-hatchetfish (göreli), royal-gramma (PFK'nin yeni başlayana verdiği tür listesinde adı var, zorluk cümlesi yok; Gemini "anmıyor" demişti), red-empress ("more robust than others in the genus"; Fishipedia kalıp cümleleri), serrata-dwarf-shrimp, silver-mono, silver-scat.

## Son sayılar

easy 10, notForBeginners 6 (5'i keep-unverified), expertsOnly 1, null 62; confusedWith 23 tür, 36 kayıt.
