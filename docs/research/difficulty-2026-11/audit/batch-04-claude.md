# Parti 4 denetimi (Claude, 2026-11-30)

Kararları yazan: Gemini 4 Argon. Denetleyen: Claude Opus 5.5, sıfır bağlam, önbellekteki sayfa metinleriyle.

## Mekanik denetim

`verify_decisions.py 4`: başta 79 alıntı / 82 parça, 0 bulunamadı; düzeltmeden sonra 82 alıntı / 86 parça, 0 bulunamadı, 0 hata. 2 uyarı: OATA `Rasboras.pdf` (404) ve fishbase.org Geophagus (403) önbellekte yok; hiçbir alıntı bunlara dayanmıyor. Betik değiştirilmedi.

## Anlam denetimi

İncelenen: 24 zorluk kaydının tamamı, 36 türün bütün (51) `confusedWith` kaydı, ayrıca 79 türün önbellekteki bütün sayfalarında güçlü ifade taraması (yalnız 10 örnek değil).

| Tür | Eski | Yeni | Gerekçe ve alıntı |
|---|---|---|---|
| madagascar-rainbowfish | easy, add | null, none | Koşullu: "Fairly undemanding provided the water is well oxygenated and high quality is maintained"; aynı paragraf "requires spotless water at all times in order to thrive. Weekly water changes of 30-50% should also be considered mandatory." Koşullu "not difficult" kayıtlarıyla (mascara-barb, panda-garra) aynı ölçüt. |
| melon-barb | easy, koşullu alıntı | easy, alıntı değişti | "it is relatively peaceful and hardy, but a vigorous feeder ... Fairly undemanding provided the aquarium is well-maintained" |
| lujans-pleco-l127 | easy, yarım cümle | easy, alıntı tamamlandı; nottaki yanlış aktarım düzeltildi | "...as it is quite a hardy character living quite happily in different water conditions as long as they are not too extreme" |
| mexican-dwarf-crayfish | confusedWith: Cambarellus montezuma | boş | "ähnlich c. montezuma, jedoch leuchtend rot/orange" morfoloji tarifi. |
| pearl-danio | confusedWith: D. kerri, D. roseus | D. kerri | D. roseus cümlesi yalnız Yunnan formunun yüzeysel benzerliği: "this is unlikely to have been collected for the aquarium trade"; devamı melez. |
| napo-cory | G. elegans | + G. bilineatus, G. nanus | "other members of which include G. bilineatus and G. nanus. They can be quite tough to tell apart" |
| otocinclus | O. vittatus, O. vestitus | + Otocinclus affinis | "This species is frequently mislabelled in stores, usually as O. affinis or O. vittatus." |
| normans-lampeye | boş | + Poropanchax luxophthalmus | "Très proche de Poropanchax luxophthalmus, Ce poisson s'en distingue par l'absence de lignes bleues au niveau du flanc." |
| pink-skunk-clownfish | A. leucokranos, A. sandaracinos | + A. akallopisos, A. pacificus; A. sandaracinos alıntısı güçlendirildi | Fishkeeper: "several very similar species, but the combination of white head bar and dorsal stripe distinguishes it from A. akallopisos, A. pacificus, and A. sandaracinos (which all lack the white head bar)"; "possibly A. nigripes" alınmadı. |
| maroon-clownfish | yalnız not | yalnız not | Nottaki PFK "hardiness" dayanağı domates palyaço kompleksine ait; çıkarıldı. Değer değişmedi. |

## Değiştirilmeyen sınır vakalar

- maroon-clownfish, percula-clownfish, pink-skunk-clownfish `easy`: OATA grup cümlesi ("Most clownfish in the trade are tank-bred ... excellent beginner species"). Maroon ve percula sayfada adıyla sayılıyor, pink skunk sayılmıyor (Fishkeeper: "popular and robust aquarium fish"). Maroon çok saldırgan; bu mizaçtır.
- long-tentacle-anemone `notForBeginners`: grup cümlesi (anemonlar), koruyucu yönde.
- lyretail-killifish `easy`: "ideal for aquarists new to killifishes" yalnız killifish'e yeni başlayan demek; "relatively hardy and adaptable" ile birlikte geçerli.
- ninja-woodcat / Tatia sp. aff. musaica: kaynak ayrı tür olduğunun belirsiz olduğunu söylüyor; "very similar-looking species" yazdığı için kaldı.
- pictus-catfish / Synodontis angelicus: yalnız ortak ticari ad karışıklığı.
- pearl-danio / D. kerri: yalnız Malezya (tweediei) formu literatürde yanlış tanımlanmış.
- `none` olarak doğru bulunanlar: pea-puffer ("keeping pygmy puffers is so easy" + "single, difficult aspect is feeding"), manacapuru-bristlenose-l148 (cümle yaygın üretim Ancistrus için), mascara-barb, panda-garra (koşullu "Not difficult to keep"), normans-lampeye ("relatively delicate"), pagoda-snail ("Fütterung ... sehr schwierig"), oscar ("relatively unfussy"), otocinclus, marine-turbo-snail, nerite türleri.
- midas-cichlid, ornate-snakehead, piquiti-peacock-bass: Fishipedia'nın "Difficulté de maintenance" bölümündeki "aquariophiles avertis / más experimentados" cümlesi yapısal alandan üretilmiş kalıp; null kaldı (Burak'a sorulabilir).

## İkinci tur: lider kararları (2026-11-30)

Yukarıdaki "Değiştirilmeyen sınır vakalar" bölümünün palyaço, ninja-woodcat, pictus ve pearl-danio satırlarının yerine geçer.

| Tür | Eski | Yeni | Gerekçe |
|---|---|---|---|
| maroon-clownfish, percula-clownfish, pink-skunk-clownfish | easy, add | null, none | Tek dayanak OATA "Most clownfish in the trade are tank-bred, which makes them very adaptable and an excellent beginner species."; kayıtlı öteki sayfalar tarandı, türe özgü açık ifade yok (pink skunk: yalnız "robust aquarium fish"). PFK ocellaris rehberi percula için "either species an excellent choice for beginners" diyor, ama percula kaydının adreslerinde değil. |
| ninja-woodcat | Tatia sp. aff. musaica | boş | Ayrı tür olduğu belirsiz. |
| pearl-danio | D. kerri | boş | Yalnız Malezya formu. |
| pictus-catfish | Synodontis angelicus | boş | Yalnız ticari ad. |
| piquiti-peacock-bass | C. temensis, C. pinima | boş | "le font ressembler à" yalnız benzerlik. |
| orinoco-angel-pleco-l201 | "closely resembles" alıntısı | ayırt etme alıntısı | "When viewed from the side, L201 has a flatter profile than contradens and grows larger than L471, with more pronounced odontodes. inspector can be distinguished by its dark, unspotted fin margins." |
| penguin-tetra | ortak ad alıntısı | ayırt etme alıntısı | "The two are easy to tell apart, as in T. boehlkei the thick black stripe ..." |

Kalan sınır vakalar: A. leucokranos (pink skunk; benzerlik + ayırt etme ölçütü aynı cümlede) kaldı. Cins içi taksonomik teşhis cümleleri eklenmedi (medaka: SF "distinguishes it from the congeners O. bonneorum, ..."; lujans: FishBase P. pankimpuju; ocellaris peacock bass: FishBase). long-tentacle-anemone grup cümlesi ("Anemones ... are best kept by more experienced aquarists", "most" değil) kaldı.

## Üçüncü tur: FishBase ve teşhis kuralları (2026-11-30)

| Tür | Eski | Yeni | Gerekçe |
|---|---|---|---|
| medaka | easy, add | null, none | Tek dayanak FishBase "Are easy to maintain in the aquarium". |
| lujans-pleco-l127 | Peckoltia caenosa | boş | Yalnız FishBase. |
| molly | Poecilia mexicana | boş | Yalnız FishBase. |
| neon-tetra | diş teşhisi alıntısı | renk farkı alıntıları | SF: "P. innesi differing from P. axelrodi in possessing relatively less red pigment on the body, a narrower blue lateral stripe which extends less posteriorly and a more distinct white line on the anal-fin." / "It differs from P. simulans in possessing a bluer (vs. greener) lateral stripe which extends only as far as the adipose-fin (vs. extending to caudal-fin base)" |
| mascara-barb | D. filamentosa, bıyık ölçüsü alıntısı | "Dawkinsia filamentosus (A) and D. assimilis (B) are not easy to tell apart" | Teşhis yerine açık ifade. |

"new to ..." (ve "starting out", "new keeper", "starter", "getting into") kalıbı 79 türün bütün önbellek sayfalarında tarandı: yeni `easy` yok. "new to" yalnız lyretail-killifish'te (zaten easy); ScotCat lujans "if you are starting out with a tentative dip into ... Loricariids" mevcut easy'yi destekliyor. `keep-unverified` gereken kayıt yok (molly ve panda-shrimp alıntısı doğrulandı).

## Son sayılar

easy 15, notForBeginners 4, expertsOnly 0, null 60; confusedWith 30 tür, 48 kayıt.
