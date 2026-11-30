# Tutarlılık taraması (Claude Opus 5.5, 2026-11-30)

Altı partinin bütün kararları yan yana okundu; "..." ile bölünmüş bütün alıntıların parçaları önbellekteki sayfada çevresiyle görüldü; değer almayan türlerin Seriously Fish, Fishkeeper, ScotCat ve benzeri kendi sayfaları zorluk ifadeleri için yeniden tarandı. Devin düzeltmeleri sonrası karar dosyalarında 99 alıntılı zorluk ve 237 karıştırma kaydı var (bilimsel adı olmayan 5 kayıt uygulamaya alınmadı; uygulamada 153 türde 232 kayıt). `verify_decisions.py` 1–6: 0 hata (denetimdeki biçim destekleri: `crossSourceFrom`; kaldırılan mevcut değerlerde `action: "none"`).

## Düzeltilenler

| Tür | Önce | Sonra | Gerekçe |
|---|---|---|---|
| melon-barb | iki bölümden birleşik, biri koşullu | easy, tek cümle | "it is relatively peaceful and hardy, but a vigorous feeder that may outcompete slower or more timid fishes." |
| senegal-bichir | iki paragraftan birleşik | easy, tek cümle | "... recommended for beginners with these fish." |
| white-cloud | iki paragraftan birleşik, biri biyotop projesi | easy, tek cümle | "Although White Cloud Mountain minnows are very hardy, ..." |
| yellowtail-damsel | PFK, iki paragraftan birleşik, türü anan parça göreli | easy, OATA grup cümlesi | "Chromis and damselfish are among the most commonly kept fish in the hobby, because of their bright colours, small size and hardiness."; kart Chrysiptera parasema'yı adıyla sayıyor (anemon emsali) |
| lujans-pleco-l127 | koşullu ("as long as they are not too extreme") | önce easy, Devin denetiminde kaldırıldı | yedek alıntı zorluk hükmü değil dolaylı övgü: "if you are starting out with a tentative dip into ... Loricariids you could do no worse than ..." |
| percula-clownfish | none | add / easy | PFK ocellaris rehberi iki türü bilimsel adıyla sayıp "either species an excellent choice for beginners" diyor |
| forktail-rainbow, phoenix-rasbora (karıştırma) | alıntı sonuna fotoğrafçı adı yapışmış | ad çıkarıldı | değer aynı |

## Aynı ölçüte uyduğu görülenler

- Karides: Neocaridina formlarının hepsi `easy` ("All Neocaridina are easy to keep."); Caridina cantonensis formlarında yalnız `crystal-black-shrimp` alıntılı, 15 formun doğrulanamayan değeri Devin denetiminde kaldırıldı, öbürleri null.
- Anemonlar (2), mbuna saldırganlığı (auratus, demasoni, elongatus, kenyi), Cichla (monoculus, ocellaris), Polypterus/Erpetoichthys "advanced aquarists only", "newcomer to X" kayıtları aynı.
- "Most guppies and mollies / platies and swordtails" yalnız adı geçen dört türde; sailfin molly, giant sailfin molly ve endler değer almadı.
- "relatively" derece sözü (melon-barb, blackbelt) değer verir; aynı cümle bakım şartı taşıyorsa vermez (`pearlscale-cichlid` bu yüzden 2026-11-30 kontrolünde kaldırıldı); gruba göre karşılaştırma (hujeta-gar, silver-hatchetfish, giant-sailfin-molly) vermez. `assassin-snail`'in çekinceli cümlesi Devin denetiminde bu sınırın dışında sayılıp kaldırıldı.
- FishBase dayanaklı ve "specialised care" dayanaklı değer yok. peppered-cory cümlesi Fishipedia'nın "Cohabitation & Environnement" düzyazısında; `firefish` değeri yapısal "Difficulté de maintenance" kalıbına dayandığı için Devin denetiminde kaldırıldı.

## Sınır vakalar

- gardneri-killifish `easy` ("perhaps among the best choices for those new to keeping killifishes being relatively hardy") ile apisto-baenschi null ("perhaps among the most suitable Apistogramma ..."): ilki geniş grup ve ayrıca dayanıklılık söylüyor, ikincisi tek cins içi.
- Koşulsuz "hardy" yazan ama dev boy ya da dolaylı bağlam nedeniyle null bırakılanlar: giant-gourami, endlicheri-bichir, dojo-loach. Sıkı okumada `easy` olabilirdi; koruyucu yönde boş bırakıldı.
- thai-micro-crab ("indications are that ... very hardy") çekinceli ama korundu; `assassin-snail`'in çekinceli/göreli cümlesi Devin denetiminde kaldırıldı.
- `emerald-cory` karıştırma kayıtları yalnız sırt yüzgeci ışını sayısına dayandığı için Devin denetiminde kaldırıldı; convict-cichlid ayırt etmesi kısmen anatomik olduğu hâlde kaynağın açık ayrımıyla kaldı.
- Katalogda eş adla bulunan ve harfi harfine eşleşmediği için bağlantı almayan karıştırma kayıtları: Epalzeorhynchos kalopterus (`flying-fox`), Corydoras julii (`true-julii-cory`), Gastrodermus pygmaeus (`pygmy-cory`), Osteogaster aeneus (`bronze-cory`), Hyphessobrycon erythrostigma (`bleeding-heart-tetra`), Megalamphodus pyrrhonotus (`flameback-bleeding-heart-tetra`), Megalamphodus bentosi (`ornate-tetra`), Ancistrus sp. (3) (`ancistrus`).

## Eklenmeyen (bilimsel adı yazılmamış)

golden-king-tiger-pleco-l333 / L066 ve L400, orinoco-angel-pleco-l201 / L471, silver-dollar-argenteus ve spotted-silver-dollar / piranha.
