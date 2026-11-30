# Parti 2 denetimi (Claude Opus 5.5, 2026-11-30)

Kararları Gemini 4 Argon yazdı; denetim sıfır bağlamla, önbellekteki sayfa metinleriyle yapıldı. `verify_decisions.py` değiştirilmedi. Lider ek kuralları (2026-11-30) uygulandı.

## Mekanik denetim

Önce 71 alıntı / 72 parça, 0 bulunamayan, 0 hata. Sonra 72 alıntı / 77 parça, 0 bulunamayan, 0 hata, 0 uyarı.

## Anlam denetimi

25 dolu zorluk kaydının ve 28 türün bütün (44) karıştırma kaydının çevresi okundu. 79 türün FishBase dışındaki açılabilen bütün sayfaları geniş ifade listesiyle tarandı; OATA ve PFK genel sayfalarında türü anan bölümler, ayrıca güçlü ifadeler tür adı süzgeci olmadan. Okunamayan: butterfly-goodeid'in goodeidworkinggroup PDF'i.

## Zorluk değişiklikleri

| Tür | Eski | Yeni | Gerekçe | Alıntı |
|---|---|---|---|---|
| clown-killifish | add / notForBeginners | none / null | Topluluk uyumu; notta dayanılan FishBase kaynak olamaz | "does not make an ideal community fish due to its small size and somewhat specialised requirements" |
| clown-knifefish | add / notForBeginners | none / null | Dev boy ve özel istek; açık deneyim ifadesi yok | "arguably has no place in the ornamental hobby given its adult size and specialised requirements" |
| elephantnose-fish | add / notForBeginners | none / null | Özel istek cümlesi (ek kural) | "does have some specialist care requirements" |
| discus | add / notForBeginners | none / null | Özel istek cümlesi (ek kural) | "they do have specialised care requirements" |
| caridina-crystal | add / notForBeginners | none / null | Göreli; PFK aynı grup için zıt yönde | "a little more demanding than the Neocaridina species" / PFK "they aren’t really difficult" |
| blue-spotted-bristlenose-l059a | keep / easy | keep-unverified / easy | Alıntı koşullu ve yarım kesilmişti; PFK hükmü genel bristlenose için | "Quite an easy species to keep as long as there is adequate aeration ..." |

Notu genişletilen, değeri değişmeyen: convict-cichlid (easy), dojo-loach (null).

## Karıştırma değişiklikleri

| Tür | Eski | Yeni | Gerekçe ve alıntı |
|---|---|---|---|
| buenos-aires-tetra | H. auca | boş | Yalnız diş ve kanca sayılı teşhis |
| butterfly-loach-beaufortia | B. k. gracilicauda | B. leveretti | gracilicauda: ölçü teşhisi, ticarette yok ("only B. kweichowensis is known in the trade"). leveretti: "the name is often applied to B. kweichowensis" |
| chinese-algae-eater | 4 kayıt | G. pennocki çıkarıldı | Ticarette yok: "neither G. pennocki ... or G. pustulosus ... are normally available in the aquarium trade" |
| colombian-tetra | H. ecuadorensis, H. panamensis | H. panamensis, renk alıntısıyla | ecuadorensis: tanımdan önceki kapanmış yanlış tanımlama; panamensis alıntısı solungaç dikeniydi |
| common-pleco | P. disjunctivus | P. joselimaianus, P. gibbiceps, P. multiradiatus, Hypostomus plecostomus | P. disjunctivus kaydın kendisine dahil. PFK: "due to frequent confusions, two other often encountered species (P. joselimaianus and P. gibbiceps)"; "should prevent misidentifications"; "Common plecs remain incorrectly identified as H. plecostomus" |
| dark-edged-splitfin | G. innominatus | boş | 1904 öncesi bilimsel yanlış tanımlama |
| cardinal-tetra | diş teşhisi alıntısı | aynı iki tür, renk alıntıları | SF: "For aquarists perhaps more useful are the subtle differences in colour pattern" |
| chili-rasbora | B. merah (alıntıya fotoğrafçı adı yapışmış) | B. merah (temiz) + B. urophthalmoides | Kaçırılmış: "The congener B. urophthalmoides is often traded as B. brigittae" |
| cobalt-blue-goby-semoni | boş | S. elegans, S. atropurpureus, S. kalfatak, S. sapphirinus | Kaçırılmış: "We've seen it on sale as S. elegans or S. atropurpureus on numerous occasions" ve gözle ayırt etme cümleleri |
| bolivian-ram | boş | Mikrogeophagus maculicauda | Kaçırılmış: "these can be distinguished by a dark blotch at the base of the tail" |
| deissners-licorice-gourami | boş | Parosphromenus spp. | Kaçırılmış: "many of the licorice gouramis are still incorrectly traded as deissneri" |
| dojo-loach | Cobitis spp., P. dabryanus | + Misgurnus fossilis; P. dabryanus alıntısı satış cümlesiyle güçlendi | "These two are easy to identify as ..."; "usually sold as M. anguillicaudatus" |

## Bilinçli bırakılanlar (lider bilsin)

- discus ve elephantnose-fish: ilk kural "specialised care requirements"ı notForBeginners sayıyordu, ek kural saymıyor; ek kural uygulandı. Parti 1 axolotl'daki "do have some specialist care requirements" aynı kalıp; birlikte karar verilmeli.
- blue-spotted-bristlenose-l059a: PFK'nin bristlenose hükmü Ancistrus cinsi için sayılırsa keep yapılabilir; parti 4 manacapuru-l148 ile aynı ölçüt uygulandı.
- bubble-tip-anemone: OATA grup cümlesi ("most" değil), koruyucu yön; Fishkeeper yalnız göreli "one of the easier species" diyor. Kaldı.
- cobalt-zebra-cichlid ("good beginner's species of mbuna") ve corydoras-panda ("newcomer to catfish") easy kaldı.
- demasoni ve elongatus: gerekçe saldırganlık, ama "not recommended for the beginner" açık; kaldı.
- dojo-loach "Exceptionally hardy", deissneri "not a difficult task ... very robust", chili-rasbora "surprisingly sensitive", congo-puffer "not recommended to the general aquarist, due to its nasty disposition", common-pleco, denison-barb, celebes-rainbowfish, bola-pleco: göreli, koşullu ya da dolaylı; null.
- convict-cichlid / A. siquia, A. kanna: "distinguished from its close relatives" kısmen anatomik; aynı sayfa yakın türler için "often mistaken for it" diyor. Kaldı.
- bola-pleco / P. caenosa (desen farkı) ve emerald-cory (sırt yüzgeci ışını 10-12 / 15-18): teşhis kökenli ama gözle görülür; kaldı.
- butterfly-loach / B. leveretti: türün kendisi ticarette yok, adı yanlış kullanılıyor.
- Dahil edilmeyen: chinese-snakehead / C. nox, daisys-blue-ricefish / O. asinua (teşhis listesi), colombian-ramshorn / Planorbidae (aile düzeyi), common-pleco albino / P. scrophus (yalnız form ve ticari ad).

## Son sayılar

easy 11, notForBeginners 8, expertsOnly 1, null 59. confusedWith 29 tür, 51 kayıt.
