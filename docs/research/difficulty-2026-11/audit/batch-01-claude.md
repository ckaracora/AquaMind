# Parti 1 denetimi (Claude Opus 5.5, 2026-11-30)

Kararları Gemini 4 Argon yazdı; denetim sıfır bağlamla, önbellekteki sayfa metinleriyle yapıldı. `verify_decisions.py` değiştirilmedi. Lider ek kuralları ve denetim sırasında gelen karides emsali (2026-11-30) uygulandı.

## Mekanik denetim

Önce 58 alıntı / 58 parça, 0 bulunamayan, 0 hata. Sonra 57 alıntı / 61 parça, 0 bulunamayan, 0 hata. Tek uyarı: `fishbase.org/summary/12283` (blocked).

## Anlam denetimi

28 dolu zorluk kaydının ve 20 türün bütün (28) karıştırma kaydının çevresi okundu. 79 türün FishBase dışındaki önbellekte açılan bütün sayfaları geniş ifade listesiyle (İngilizce, Fransızca, İspanyolca, İtalyanca, Almanca) tarandı; mağaza ve diğer indirilmemiş adresler okunamadı.

## Zorluk değişiklikleri

| Tür | Eski | Yeni | Gerekçe | Alıntı |
|---|---|---|---|---|
| axolotl | add / notForBeginners | none / null | Özel istek değer vermez; "easy" dayanağı da koşullu. İndekste E3 değeri yok, keep-unverified uygulanamaz | "do have some specialist care requirements"; "very hardy and long-lived when kept properly" |
| black-ghost-knifefish | add / easy | none / null | Koşullu | "reasonably easy to keep, provided that some key requirements are met" |
| banggai-cardinalfish | add / easy | none / null | Yalnız üretim bireyleri, göreli ve kayıtlı | "Although tank bred specimens are considered relatively hardy, ..." |
| blue-neon-goby | add / easy | none / null | Doğal yaşam cümlesi; Gemini notundaki "PFK/Fishkeeper genel yazıları" iddiası türün kayıtlı kaynaklarında yok | "In the wild,this hardy species is found amongst coral heads" |
| black-fancy-tiger-shrimp | add / notForBeginners | none / null | Sayfa yalnız Black Crystal Bee; PFK cümlesi pahalı yeni formlar için | "Black Crystal Bee Shrimps are considered somewhat delicate ..." |
| black-galaxy, black-pinto, blue-bolt, blue-shadow-mosura | keep / notForBeginners | keep-unverified / notForBeginners, alıntı, adres ve tarih null | Aynı sayfa; formlara hüküm yok (Galaxy yalnız form olarak sayılıyor) | aynı |
| panda-shrimp (parti 4, lider isteğiyle) | keep / notForBeginners | keep-unverified, alıntı, adres ve tarih null | Panda yalnız form olarak anılıyor | aynı; "A range of forms have been developed ... including Galaxy and Panda shrimps" |

Yalnız notu düzeltilen: assassin-snail, azure-damsel, blackbelt-cichlid.

## Karıştırma değişiklikleri

| Tür | Eski | Yeni | Gerekçe ve alıntı |
|---|---|---|---|
| african-clawed-frog | Hymenochirus spp. | + Xenopus tropicalis | Kaçırılmış: "Your first challenge is to determine whether you have Xenopus laevis ... or Xenopus tropicalis" |
| amano-shrimp | boş | Caridina spp. | Kaçırılmış: "some of the Amano shrimp on offer in the trade are not true C. multidentata"; "easy for imposters to slip under the net" |
| amazon-puffer | yüzgeç ışını sayılı alıntılar | aynı iki tür, gözle görülen ayrım | "base colour in dorsal portion of body golden yellow (vs. light yellow to pale)"; "smaller adult size ... 5 (vs. 6) transverse dark bands" |
| andrao-snakehead | C. bleheri | + C. amphibeus, C. stewartii | Kaçırılmış: "C. amphibeus, C. bleheri or C. stewartii have also been misapplied to it" |
| anthrax-flyer-pleco-l235 | boş | Pseudolithoxus nicoi | Kaçırılmış ayırt etme: "Similar to P. nicoi but this species has white edging to the dorsal and caudal fins." |
| black-kuhli-loach | boş | Pangio spp., P. pangia | Kaçırılmış: "a fair number of which are exported in the aquatics trade, and often misidentified"; "comparatively longer, slimmer fish" |
| black-venezuela-cory | yavru yüzgeci cümlesi | aynı ad, Fishkeeper alıntısı | "many suppliers list the fish with the misleading name ..." |
| bleeding-heart-tetra | teşhis ve benzerlik alıntıları | aynı iki tür, kaynaktaki Megalamphodus adıyla | "A couple of closely-related species could be confused with this fish. ..." |
| blue-neon-goby-atropurpureus | S. semoni, S. kalfatak | + S. elegans, S. sapphirinus | Kaçırılmış: "We've seen it on sale as S. elegans on numerous occasions"; "the former has an elongate fourth dorsal-fin spine" |
| blue-phantom-pleco-l128 | H. subviridis (yalnız benzerlik alıntısı) | H. subviridis, Baryancistrus demantoides | PFK: "telling them apart is simple. It's either a green fish, a green fish with a large dorsal, or a blue fish" |

## Bilinçli bırakılanlar (lider bilsin)

- Parti 5 karidesleri (prl, red-fancy-tiger, red-galaxy, red-pinto, red-wine) aynı Black Crystal Bee alıntısıyla `keep`; bu denetimde dokunulmadı, aynı ölçüt gerekir.
- blue-neon-goby: PFK "marine-starter-fish-to-avoid" "cleaner gobies, Elacatinus spp., ... are hardy, adaptable and peaceful" diyor, ama türün kayıtlı kaynağı değil. bicolour-blenny: Fishkeeper genel yazısı "colour, charisma and hardiness" diyor; o da türün kayıtlı kaynağı değil.
- apisto-baenschi: "perhaps among the most suitable Apistogramma spp. for those new to keeping dwarf cichlids" çekinceli ve cins içi göreli; null.
- angelfish: OATA "American cichlids are usually undemanding aquarium inhabitants" geniş grup; null.
- african-butterfly-fish (dayanıklılık + "ideal species" ama beginner demiyor), assassin-snail ("relatively hardy"), afra-cichlid ("newcomer to these fish") easy kaldı.
- auratus-cichlid: gerekçe saldırganlık ama "not recommended for the beginner" açık; kaldı. blue-panaque-l239 "experienced aquarists only": kural gereği notForBeginners.
- Neocaridina formları: "All Neocaridina are easy to keep." bütün cinsi kapsıyor; kaldı.
- blind-cave-tetra, azure-damsel, blackbelt-cichlid, arowana: Fishipedia'nın deneyimli akvarist cümleleri kalıp ya da yüzey formu için; çelişki sayılmadı.
- betta: OATA "should not be attempted by inexperienced keepers" yalnız erkek + dişi grubu için; null.
- black-tiger-dario / D. hysginon: eski eş tür görüşü ama gözle ayırt etme var; sınırda, kaldı.
- Dahil edilmeyen: adolfos-cory / H. burgessi ve C. imitator (yalnız benzerlik), bala-shark / B. ambusticauda (tükenmiş sayılıyor), blood-parrot / Hoplarchus psittacus (ad benzerliği), S. alleni, imbellis teşhis listeleri, black-devil-snail.

## Son sayılar

easy 16, notForBeginners 7 (4'ü keep-unverified), expertsOnly 0, null 56. confusedWith 23 tür, 38 kayıt. Parti 4 (panda sonrası): 0 hata; değer sayıları değişmedi.
