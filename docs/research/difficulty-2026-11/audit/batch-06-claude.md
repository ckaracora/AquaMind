# Parti 6 denetimi (Claude, 2026-11-30)

Kararları yazan: Gemini 4 Argon. Denetleyen: Claude Opus 5.5, sıfır bağlam, önbellekteki sayfa metinleriyle. Lider ek kuralları uygulandı. `verify_decisions.py` değiştirilmedi.

## Mekanik denetim

Başta 57 alıntı / 61 parça, 0 bulunamadı, 0 hata. Düzeltmeden sonra 59 alıntı / 64 parça, 0 bulunamadı, 0 hata, 0 uyarı. 76 türün hepsi var; kayıtlı ve indirilebilir bütün sayfalar önbellekte, PDF yok.

## Anlam denetimi

İncelenen: 23 zorluk kaydı ve 25 türün bütün (34) `confusedWith` kaydı. 76 türün önbellekteki bütün sayfaları zorluk ve karıştırma ifadeleri için (İngilizce, Almanca, Fransızca, İspanyolca, İtalyanca; "new to", "first time", "ideal/good choice", "dedicated" dahil) tarandı; FishBase karıştırma taramasına alınmadı.

### Zorluk

| Tür | Eski | Yeni | Gerekçe ve alıntı |
|---|---|---|---|
| snow-white-shrimp, taiwan-bee-black-shrimp, taiwan-bee-red-shrimp, taiwan-bee-yellow-kingkong | keep / notForBeginners | keep-unverified / notForBeginners; alıntı, adres, tarih null | "Black Crystal Bee Shrimps are considered somewhat delicate and so they are not recommended for beginners." yalnız Black Crystal Bee için; sayfada bu formların adı yok (parti 3 ve 5 ile aynı). PFK "not aimed at beginners" fiyatla ilgili; arı karidesleri için "they aren't really difficult". |
| yellowtail-damsel | easy, add (OATA) | easy, add (PFK) | Eski alıntı iki ayrı bölümü birleştiriyordu; "other hardy fish" tank arkadaşları. Yeni: "These fish have plenty going for them in terms of outright ease of husbandry. ... the yellow tail and azure damsels, Chrysiptera parasema and C. hemicyanea respectively, are, on the whole, much better behaved and a better choice for the newcomer." |
| white-cloud | easy, add | easy, alıntı güçlendi | Eski cümle biyotop projesi için; türü anan parça eklendi: "Although White Cloud Mountain minnows are very hardy, needlessly exposing them to toxic ammonia and nitrite is cruel." |

### Karıştırılan türler

| Tür | Eski | Yeni | Gerekçe |
|---|---|---|---|
| tinfoil-barb | boş | Barbonymus altus | Kaçırılmış: "The easiest way to differentiate the natural forms of B. altus and B. schwanefeldii is by caudal-fin colour pattern ..."; ikisi de "tinfoil barb" adıyla satılıyor. |
| white-cloud | boş | Aphyocypris lini | Kaçırılmış: "We've also seen some of the more colourful forms mislabelled as Aphyocypris pooni ... or A. lini ... referring to an unrelated species." (A. pooni eş ad, eklenmedi.) |
| tomato-clownfish | A. rubrocinctus | + Amphiprion melanopus | Kaçırılmış: "Une seconde espèce proche, L'Amphiprion melanopus ... se différencie par sa bande blanche plus large ..." |
| three-lined-cory | C. julii | + Corydoras leopardus; alıntı değişti | Kaçırılmış: "incorrectly labeled in dealers tanks as Corydoras julii (or even Corydoras leopardus). ..." |
| spotted-silver-dollar | M. argenteus, M. hypsauchen, M. maculatus | + Myleus, Mylossoma (cins), + piranha (ortak ad) | Kaçırılmış: "... often misidentified or confused with each other."; "often mistaken for their predatory cousins." (silver-dollar-argenteus, parti 5 ile aynı) |
| winemillers-eartheater | G. surinamensis | boş | "the majority of Geophagus species"; aynı sayfa "G. surinamensis is in fact almost never traded" (redhead-tapajos, parti 5 ile aynı). |
| skunk-cory | Hoplisoma arcuatum | Corydoras arcuatus | Yalnız ad yazımı: kaynakta "Corydoras arcuatus (misidentification)". |

## Değiştirilmeyen sınır vakalar

- swordtail `easy`: "Most platies and swordtails ... are easy to keep" swordtail'i adıyla anıyor (platy, guppy emsali). Fishipedia "ideal animal for a first time aquarist" "Maintenance difficulty" bölümünde, kalıp sayıldı.
- three-spot-gourami `easy`: "one of the hardiest fish commonly available in the trade"; "with reservations" yalnız mizaç için.
- thai-micro-crab `easy` (E3): "indications are that these animals are very hardy" çekinceli ama koşulsuz; mevcut değer korundu.
- south-american-bumblebee-catfish, snakeskin-gourami `easy`: "hardy" tutma bağlamında.
- white-pearl-shrimp `easy`: "All Neocaridina are easy to keep."; aynı paragraf Snowball için "fairly easy ... can be more sensitive" diyor (PFK'de Snowball = N. cf. zhangjiajiensis var 'white').
- variatus-platy `easy`: SF "many commercially bred platies are not very hardy" ticari stok kalitesi; çelişki sayılmadı.
- yellow-lab `easy`: "ideal beginner's mbuna" (afra-cichlid emsali).
- tropheus-duboisi `notForBeginners`: Fishkeeper "recommended for those starting with this challenging group" cins içi; çelişki değil.
- none olarak doğru: sterbai-cory ("good choice for the beginner" üreme bölümünde), tomato-clownfish ("they're hardy too" ama yeni başlayana önerilmeyenler arasında; Fishkeeper "robust ... thrives in mature reef aquaria"), striped-twig-catfish ("only recommended to the dedicated hobbyist", topluluk uyumu cümlesi), three-ray-bristlenose (PFK hükmü yaygın üretim Ancistrus için), ucayali-flathead-pleco ve white-cheek-goby (koşullu "Not difficult to maintain under the correct conditions"), yellow-tang (Fishipedia kalıbı), spotted/strawberry-rasbora ("somewhat delicate"), wrestling-halfbeak (göreli "hardier"), tiger-shrimp ("einfach" yapısal alan).
- Karıştırma: ucayali-flathead-pleco / P. caenosa göz ölçütlü teşhis cümlesi, aynı türün bola-pleco-l146 kaydıyla (parti 2) aynı kalsın diye bırakıldı. starry-borneo-sucker / G. punctulatus "not currently traded" ama "sometimes misidentified as" açık (butterfly-loach / B. leveretti emsali). strawberry-rasbora'ya B. maculatus ve B. micros eklenmedi (ışın/pul sayılı teşhis listesi; içinde göz ölçütü de var). wrestling-halfbeak (yalnız ortak ticari ad) ve thicklip-gourami ("Red 'Honey' Gourami", yalnız ad) eklenmedi.

## Son sayılar

easy 15, notForBeginners 8 (4'ü keep-unverified), expertsOnly 0, null 53; confusedWith 26 tür, 40 kayıt.
