// Sağlık analizi motorunun uyarı ve ölçüt metinleri (karar 0021, 3. paket ve 3b). Motor her uyarı için `code` ve `params`, her ölçüt
// için `detailCode` ve `detailParams` üretir; ekran metni burada kurulur. Sözcükler motorun kendi Türkçe alanlarıyla aynıdır; sayılar ve
// hacimler dilin ayırıcılarıyla ve kullanıcının hacim tercihiyle yazılır (`EngineTextFormat`, 3b). Eşitlik testi:
// src/lib/__tests__/engine-text.test.ts. Bu metinler yalnız sağlık sayfasında gerektiği için arayüz metinlerinden (`Messages`) ayrı
// tutulur ve paketin ayrı girişinden (`@aquamind/localization/engine`, `engineMessagesFor`) alınır; öteki sayfaların paketine girmez.
import type { EngineTextFormat } from "../engine-format";
import {
  MARINE_NITRATE_LIMIT_PPM, MARINE_SPECIFIC_GRAVITY_SAFE_MAX, MARINE_SPECIFIC_GRAVITY_SAFE_MIN, NITRATE_ABOVE_TAP_LIMIT_PPM, TAP_WATER_NITRATE_LIMIT_PPM,
  marineSpecificGravityDangerBound,
} from "./engine-limits";

export {
  MARINE_NITRATE_LIMIT_PPM, MARINE_SPECIFIC_GRAVITY_SAFE_MAX, MARINE_SPECIFIC_GRAVITY_SAFE_MIN, NITRATE_ABOVE_TAP_LIMIT_PPM, TAP_WATER_NITRATE_LIMIT_PPM,
} from "./engine-limits";

/** Motor değişkenlerinin değer türleri (motorun `EngineParams` türüyle aynı biçim). */
export type EngineTextParams = Record<string, string | number | boolean | string[]>;
type Text = (p: EngineTextParams, f: EngineTextFormat) => string;

const num = (p: EngineTextParams, key: string) => p[key] as number;
const str = (p: EngineTextParams, key: string) => p[key] as string;
const list = (p: EngineTextParams, key: string) => p[key] as string[];
const flag = (p: EngineTextParams, key: string) => p[key] as boolean;
const nameList = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} ve ${names[names.length - 1]}` : names[0]);
const sentence = (text: string) => text.replace(/\.?$/, ".");
const sourceNote = (p: EngineTextParams) =>
  (str(p, "condition") ? ` Kaynağın notu: ${sentence(str(p, "condition"))}` : "") + ` Kaynak: ${str(p, "source")}.`;
const aquariumTypeName = (type: string) => (type === "freshwater" ? "tatlı su" : type === "saltwater" ? "tuzlu su" : "acı su");
const waterFieldName = (field: string) => ({ ammonia: "amonyak", nitrite: "nitrit", nitrate: "nitrat" } as Record<string, string>)[field] ?? field;
const manufacturerCapacity = (p: EngineTextParams, f: EngineTextFormat) =>
  flag(p, "multiple")
    ? `filtrelerin üreticilerince önerilen toplam hacmin (${f.volume(num(p, "liters"), num(p, "volume"))})`
    : `filtrenin üreticisinin önerdiği en büyük hacmin (${f.volume(num(p, "liters"), num(p, "volume"))})`;
const spaceReference = (p: EngineTextParams, f: EngineTextFormat) =>
  flag(p, "hasLength")
    ? `Kayıtlı adet için minimum ${f.volume(num(p, "volume"))} ve ${f.length(num(p, "length"))} uzunluk referansı kullanıldı.`
    : `Kayıtlı adet için minimum ${f.volume(num(p, "volume"))} referansı kullanıldı; kaynak tank uzunluğu yayımlamıyor.`;
/**
 * Motor 1.20.0 (karar 0045): alan uyarısı ikinci kademe (çapraz kontrollü hobi kaynakları) değerinden doğuyorsa (`secondary`) metnin sonundaki
 * not; motorun `SECONDARY_SPACE_NOTE` metniyle aynı.
 */
const secondarySpaceNote = (p: EngineTextParams) =>
  flag(p, "secondary") ? ' Bu türün hacim ya da uzunluk değeri kabul ettiğimiz kaynaklarda yok; birkaç hobi kaynağının ortak değeridir. Bu yüzden bu uyarı sonucu en fazla "Dikkat" yapar.' : "";
const fixed = (text: string): Text => () => text;
/** Değerlendirilemeyen cihazın türü ve girmediği hesap (motor 1.18.0); motor yalnız filtre, ısıtıcı ve hava motorunu listeler. */
const deviceKind = (category: string) => ({ filter: "filtre", heater: "ısıtıcı", air_pump: "hava motoru" } as Record<string, string>)[category] ?? "cihaz";
const deviceCalculation = (category: string) => (category === "heater" ? "ısıtıcı" : "filtrasyon");
/** Son ölçümün, aralığının üstünde (`above`) ve altında (`below`) kaldığı canlılar (motor 1.14.0). */
const outsideRange = (p: EngineTextParams) =>
  list(p, "above").length && list(p, "below").length
    ? `${nameList(list(p, "above"))} için kaynaktaki aralığın üstünde, ${nameList(list(p, "below"))} için altında.`
    : list(p, "above").length
      ? `${nameList(list(p, "above"))} için kaynaktaki aralığın üstünde.`
      : `${nameList(list(p, "below"))} için kaynaktaki aralığın altında.`;
/** Deniz akvaryumunun hedefinin adı (motor 1.13.0, `MarineProfile`). */
const marineTarget = (p: EngineTextParams) => (str(p, "profile") === "fishOnly" ? "yalnız balıklı akvaryum" : "omurgasızlı akvaryum");
const marineRange = (p: EngineTextParams, f: EngineTextFormat) => `${f.measurement(num(p, "min"), 3)}–${f.measurement(num(p, "max"), 3)}`;
const sgRange = (p: EngineTextParams, f: EngineTextFormat) => `${f.specificGravity(num(p, "min"))}–${f.specificGravity(num(p, "max"))}`;
/** Motor 1.22.0 (karar 0048): yalnız balıklı özgül ağırlıkta hedefin altındaki kabul edilebilir uç; düşük ölçüm bu uçla karşılaştırılır. */
const hasAcceptable = (p: EngineTextParams) => "acceptableMin" in p;
const acceptableNote = (p: EngineTextParams, f: EngineTextFormat) => (hasAcceptable(p) ? ` (${f.specificGravity(num(p, "acceptableMin"))}'ye kadar kabul edilebilir)` : "");
/** Birbirine karıştırılmayan türlerin grubu (motor 1.19.0, karar 0044); motorun Türkçe adıyla aynı. */
const groupName = (group: string) =>
  ({ clownfish: "palyaço balığı", hermitCrab: "keşiş yengeci", grammaDottyback: "gramma ve dottyback" } as Record<string, string>)[group] ?? "aynı gruptan";

export const trEngine = {
  /** Ölçütlerin adları, motorun `key` alanına göre. */
  metricLabels: {
    load: "Biyolojik yük",
    space: "Yüzme alanı",
    social: "Sosyal ihtiyaç",
    compatibility: "Tür uyumu",
    filter: "Filtrasyon uygunluğu",
    heater: "Isıtıcı uygunluğu",
    water: "Su değeri uyumu",
    confidence: "Veri güveni",
  },
  /** Ölçüt açıklamaları, motorun `detailCode` alanına göre. */
  metricDetails: {
    loadRatio: (p, f) => `Tahmini yük oranı %${f.number(num(p, "percent"))}`,
    spaceSevere: (p, f) => `${f.number(num(p, "count"))} tür için akvaryum çok küçük`,
    spaceLimited: (p, f) => `${f.number(num(p, "count"))} tür için alan sınırda`,
    spaceOk: fixed("Kayıtlı türler için uygun"),
    /** Motor 1.21.0 (karar 0046): türlerin toplam alan ihtiyacı net hacmin iki katını aşıyor. */
    spaceTotal: fixed("Türlerin toplam alan ihtiyacı akvaryum için fazla"),
    groupLow: (p, f) => `${f.number(num(p, "count"))} türün grup sayısı düşük`,
    groupOk: fixed("Grup ihtiyaçları uygun"),
    habitat: fixed("Akvaryum türüyle yaşam ortamı uyuşmuyor"),
    speciesOnly: fixed("Tür akvaryumu önerilen canlı var"),
    incompatibleGroup: fixed("Birbirine karıştırılmaması gereken türler var"),
    predation: fixed("Küçük canlılar için avlanma riski var"),
    waterRanges: fixed("Su değeri aralıkları kesişmiyor"),
    smallFishPredation: fixed("Küçük balıklar avlanabilir"),
    finNip: fixed("Yüzgeç ısırma riski var"),
    conspecific: fixed("Aynı tür bireyleri kavga edebilir"),
    shrimpEaten: fixed("Karidesler yenebilir"),
    snailEaten: fixed("Salyangozlar yenebilir"),
    flowConflict: fixed("Akıntı ihtiyaçları farklı"),
    shrimpUnverified: fixed("Karides uyumu doğrulanmadı"),
    compatible: fixed("Ortak yaşam aralıkları mevcut"),
    manufacturerMax: (p, f) => `Üretici önerisi en fazla ${f.volume(num(p, "liters"))}`,
    ratedTurnover: (p, f) => `Etiket debisiyle ${f.cycles(num(p, "turnover"))} çevrim/saat`,
    mixedMax: (p, f) => `Üretici önerisi ve etiket debisine göre en fazla ${f.volume(num(p, "liters"))}`,
    airReady: fixed("Hava motorlu sünger filtre bağlantısı hazır"),
    airMissing: fixed("Sünger filtre için hava motoru gerekli"),
    flowUnverified: fixed("Debi bilgisi doğrulanmayı bekliyor"),
    auxiliaryOnly: fixed("Yalnız yardımcı yüzey skimmeri kayıtlı; ana filtre gerekli"),
    noFilter: fixed("Katalogdan filtre bulunamadı"),
    filterNotRecorded: fixed("Filtre kayıtlı değil"),
    estimatedOk: (p, f) => `Toplam ${f.number(num(p, "watts"))} W için tahmini hacim uygun`,
    manufacturerOk: fixed("Üretici hacim aralığı uygun"),
    powerLow: fixed("Isıtma gücü bu hacim için düşük"),
    powerHigh: fixed("Isıtma gücü bu hacim için yüksek"),
    outOfRange: fixed("Hacim aralığı dışında"),
    heaterUnverified: fixed("Watt veya hacim verisi doğrulanmayı bekliyor"),
    noHeater: fixed("Katalogdan ısıtıcı bulunamadı"),
    heaterNotRecorded: fixed("Isıtıcı kayıtlı değil"),
    latestReading: fixed("Son ölçüme göre"),
    readingNeeded: fixed("Ölçüm eklenmesi gerekli"),
    recordsReady: (p, f) =>
      `${f.number(num(p, "ready"))}/${f.number(num(p, "total"))} güvenlik kaydı hesaplamaya hazır${num(p, "userValue") ? ` · ${f.number(num(p, "userValue"))} kayıt senin girdiğin değerle` : ""}`,
    noRecords: fixed("Güvenlik hesabı için kayıt bulunamadı"),
  } satisfies Record<string, Text>,
  /** Uyarıların başlıkları ve metinleri, motorun `code` alanına göre. */
  warnings: {
    unmatchedAnimals: {
      title: fixed("Katalogla eşleşmeyen canlı kaydı var"),
      message: (p, f) => `${f.number(num(p, "count"))} canlı kaydı tanınmadığı için biyolojik yük ve uyumluluk hesabına dahil edilmedi.`,
    },
    unmatchedEquipment: {
      title: fixed("Katalogla eşleşmeyen ekipman kaydı var"),
      message: (p, f) => `${f.number(num(p, "count"))} ekipmanın kapasitesi tanınmadığı için filtrasyon veya ısıtıcı hesabına dahil edilmedi.`,
    },
    unverifiedAnimals: {
      title: fixed("Bazı canlı verileri doğrulanmayı bekliyor"),
      message: (p, f) => `${f.number(num(p, "count"))} canlı kaydı güvenlik hesabına dahil edilmedi; doğrulanmış katalog kaydı seçilmeli.`,
    },
    unverifiedEquipment: {
      title: fixed("Bazı ekipman verileri doğrulanmayı bekliyor"),
      message: (p, f) => `${f.number(num(p, "count"))} ekipman kaydının teknik değerleri otomatik kapasite hesabında kullanılmadı.`,
    },
    missingCapacity: {
      title: fixed("Ekipman kapasite bilgisi eksik"),
      message: (p, f) =>
        `${list(p, "names").join(", ")}${num(p, "remaining") ? ` ve ${f.number(num(p, "remaining"))} ekipman daha` : ""} güvenli kapasite hesabına alınamadı.${str(p, "note") ? ` ${str(p, "note")}` : " Gerekli debi, hacim veya hava motoru bağlantısı doğrulanmalı."}`,
    },
    primaryFilterRequired: {
      title: fixed("Ana filtre gerekli"),
      message: fixed("Yüzey skimmeri su yüzeyindeki filmi toplar ancak tek başına ana mekanik ve biyolojik filtrenin yerine geçmez. Katalogdan akvaryuma uygun bir ana filtre ekleyin."),
    },
    airPumpRequired: {
      title: fixed("Sünger filtre için hava motoru gerekli"),
      message: fixed("Seçilen pipo/sünger filtre kendi başına su çevirmez. Katalogdan uygun bir hava motoru ekleyin."),
    },
    filterMissing: {
      title: fixed("Filtre kayıtlı değil"),
      message: fixed("Akvaryumda kayıtlı bir filtre yok; canlı bulunan her akvaryumda filtre gerekir. Filtreniz varsa ekipman sayfasından ekleyin; yoksa akvaryuma uygun bir filtre kurun."),
    },
    heaterMissing: {
      title: fixed("Isıtıcı kayıtlı değil"),
      message: (p, f) =>
        `Akvaryumda suyu ısıtan kayıtlı bir ısıtıcı yok.${flag(p, "passive") ? " Taban ısıtma kablosu suyu ısıtmak için değildir." : ""} Kaynaklara göre ${nameList(list(p, "tropical"))} için su en az ${f.temperature(num(p, "min"))} olmalı. Isıtıcınız varsa ekipman sayfasından ekleyin; yoksa akvaryuma uygun bir ısıtıcı kurun.`,
    },
    highLoad: {
      title: fixed("Biyolojik yük yüksek olabilir"),
      message: fixed("Tahmini canlı yükü, türlerin kaynaklarında önerilen koşulların belirgin biçimde üstünde. Canlı eklemeden önce filtrasyonu ve bakım sıklığını gözden geçir; amonyak, nitrit ve nitratı düzenli ölç."),
    },
    strongFlow: {
      title: fixed("Filtre akışı güçlü olabilir"),
      message: (p, f) => `Tahmini ${f.cycles(num(p, "turnover"))} çevrim/saat. Düşük akıntı seven türler için çıkışı dağıtmayı düşün.`,
    },
    filterTooSmallManufacturer: {
      title: fixed("Filtre bu akvaryum için küçük"),
      message: (p, f) => `Akvaryumun net hacmi (${f.volume(num(p, "volume"), num(p, "liters"))}), ${manufacturerCapacity(p, f)} %50'den fazla üstünde. Akvaryuma uygun bir filtre ekleyin.`,
    },
    filterOverManufacturer: {
      title: fixed("Filtre üretici önerisinin üstünde"),
      message: (p, f) => `Akvaryumun net hacmi (${f.volume(num(p, "volume"), num(p, "liters"))}), ${manufacturerCapacity(p, f)} üstünde. Filtre bakımını sık yapın; canlı eklemeden önce daha büyük bir filtre düşünün.`,
    },
    filterFlowInsufficient: {
      title: fixed("Filtre debisi yetersiz"),
      message: (p, f) =>
        `Üretici hacim önerisi olmadığı için etiket debisine bakıldı: akvaryumun suyu saatte yaklaşık ${f.cycles(num(p, "turnover"))} kez dolaşıyor. Hortum ve filtre malzemesiyle gerçek debi bunun yaklaşık yarısına iner; akvaryuma uygun bir filtre ekleyin.`,
    },
    filterFlowLow: {
      title: fixed("Filtre debisi düşük olabilir"),
      message: (p, f) =>
        `Üretici hacim önerisi olmadığı için etiket debisine bakıldı: akvaryumun suyu saatte yaklaşık ${f.cycles(num(p, "turnover"))} kez dolaşıyor, önerilen en az ${f.cycles(num(p, "min"))}. Filtre kirlendikçe gerçek debi daha da düşer.`,
    },
    filterTooSmallMixed: {
      title: fixed("Filtre bu akvaryum için küçük"),
      message: (p, f) =>
        `Akvaryumun net hacmi (${f.volume(num(p, "volume"), num(p, "liters"))}), filtrelerin üretici önerisi ve etiket debisine göre karşılayabildiği en büyük hacmin (${f.volume(num(p, "liters"), num(p, "volume"))}) üstünde. Akvaryuma uygun bir filtre ekleyin.`,
    },
    filterCapacityLow: {
      title: fixed("Filtre kapasitesi düşük olabilir"),
      message: (p, f) =>
        `Akvaryumun net hacmi (${f.volume(num(p, "volume"), num(p, "liters"))}), filtrelerin üretici önerisi ve etiket debisine göre uygun olduğu hacmin (${f.volume(num(p, "liters"), num(p, "volume"))}) üstünde. Filtre bakımını sık yapın; canlı eklemeden önce daha güçlü bir filtre düşünün.`,
    },
    heaterTooSmall: {
      title: fixed("Isıtıcı gücü yetersiz olabilir"),
      message: fixed("Seçilen ısıtıcının üretici hacim aralığı veya watt kapasitesi bu akvaryum için düşük kalıyor."),
    },
    heaterTooLarge: {
      title: fixed("Isıtıcı akvaryuma göre güçlü olabilir"),
      message: fixed("Yüksek güçlü ısıtıcı küçük hacimde sıcaklığı hızlı değiştirebilir. Güvenilir termostat ve doğru konumlandırma önemlidir."),
    },
    externalThermostatRequired: {
      title: fixed("Isıtıcıda sabit sıcaklık kontrolü yok"),
      message: (p) => {
        const many = list(p, "names").length > 1;
        return `${nameList(list(p, "names"))}: ${many ? "üreticileri bu cihazlarda" : "üreticisi bu cihazda"} sabit sıcaklık kontrolü olmadığını yazıyor ve suyun sıcaklığının termometreyle izlenmesini istiyor. ${flag(p, "alone") ? `Önerimiz: ${many ? "cihazları" : "cihazı"} harici bir termostata bağlayın ya da yerine termostatlı bir ısıtıcı kullanın.` : `Akvaryumda başka ısıtıcı olması ${many ? "bu cihazları" : "bu cihazı"} kapatmaz. Önerimiz: ${many ? "cihazları" : "cihazı"} harici bir termostata bağlayın ya da çıkarın.`}`;
      },
    },
    heaterMismatch: {
      title: fixed("Isıtıcı hacimle eşleşmiyor"),
      message: fixed("Seçilen ısıtıcının katalog hacim aralığı bu akvaryumu kapsamıyor."),
    },
    habitatMismatch: {
      title: (p) => `${str(p, "name")}: akvaryum türü uyumsuz`,
      message: (p) =>
        `${str(p, "name")}, ${aquariumTypeName(str(p, "aquariumType"))} akvaryumunda güvenli kabul edilmez. Canlı profilinin desteklediği su türüne uygun ayrı bir akvaryum seçin.`,
    },
    salinityReadingNeeded: {
      title: fixed("Özgül ağırlık ölçümü gerekli"),
      message: fixed("Deniz canlılarının tuzluluk uyumu değerlendirilemedi. Refraktometre veya hidrometre ile özgül ağırlık ölçümü ekleyin."),
    },
    salinityOutOfRange: {
      title: fixed("Özgül ağırlık canlı aralığı dışında"),
      message: (p, f) => `${f.number(num(p, "count"))} canlı için son özgül ağırlık ölçümü güvenli katalog aralığının dışında.`,
    },
    // Motor 1.17.0 (karar 0042): ölçüm, aştığı sınırla aynı görünmez. Sarıda hedefin aşılan ucu (1,0251 "1,025" değil), kesin tehlikede
    // aşılan kesin tehlike sınırı (1,0159 "1,016" değil) karşılaştırılır; gerekince daha çok ondalık yazılır.
    marineSpecificGravity: {
      title: fixed("Özgül ağırlık hedefin dışında"),
      message: (p, f) =>
        `OATA'nın ${marineTarget(p)} hedefi ${sgRange(p, f)}${acceptableNote(p, f)}; son ölçüm ${f.specificGravity(num(p, "value"), str(p, "direction") === "high" ? num(p, "max") : hasAcceptable(p) ? num(p, "acceptableMin") : num(p, "min"))}.`,
    },
    marineSpecificGravityDanger: {
      title: fixed("Özgül ağırlık güvenli aralığın dışında"),
      message: (p, f) =>
        `Son ölçüm ${f.specificGravity(num(p, "value"), marineSpecificGravityDangerBound(str(p, "profile"), str(p, "direction")))}. OATA'nın hiçbir ev akvaryumu hedefi bu değeri kapsamıyor (${f.specificGravity(MARINE_SPECIFIC_GRAVITY_SAFE_MIN)}–${f.specificGravity(MARINE_SPECIFIC_GRAVITY_SAFE_MAX)}). Tuzluluğu yavaşça hedefe getirin.`,
    },
    marinePh: {
      title: fixed("pH hedefin dışında"),
      message: (p, f) => `OATA'nın ${marineTarget(p)} hedefi pH ${marineRange(p, f)}; son ölçüm ${f.measurement(num(p, "value"), 2)}.`,
    },
    marineKh: {
      title: fixed("KH hedefin dışında"),
      message: (p, f) => `OATA'nın ${marineTarget(p)} hedefi KH ${marineRange(p, f)} dKH; son ölçüm ${f.measurement(num(p, "value"), 2)} dKH.`,
    },
    marineNitrate: {
      title: fixed("Nitrat hedefin üstünde"),
      message: (p, f) => `OATA'nın ${marineTarget(p)} hedefi nitrat en çok ${f.measurement(num(p, "max"), 3)} mg/L; son ölçüm ${f.measurement(num(p, "value"), 2)} mg/L.`,
    },
    invalidReading: {
      title: fixed("Geçersiz su ölçümü"),
      message: (p) => {
        const names = list(p, "fields").map(waterFieldName);
        return names.length > 1
          ? `Son ölçümdeki ${nameList(names)} değerleri geçersiz (negatif ya da geçerli bir sayı değil); bu değerler değerlendirmeye alınmadı. Yeniden ölçüp kaydedin.`
          : `Son ölçümdeki ${names[0]} değeri geçersiz (negatif ya da geçerli bir sayı değil); bu değer değerlendirmeye alınmadı. Yeniden ölçüp kaydedin.`;
      },
    },
    ammoniaWorstCase: {
      title: fixed("Amonyak zehirli olabilir"),
      message: (p, f) =>
        `Toplam amonyak ${f.measurement(num(p, "total"), 3, num(p, "limit"))} ppm. pH veya sıcaklık ölçümü eksik ya da geçersiz olduğu için zehirli (serbest) kısmı hesaplanamadı; en kötü durumda güvenli üst sınır olan ${f.measurement(num(p, "limit"), 3, num(p, "total"))} ppm aşılıyor. pH ve sıcaklığı da ölçün, bu arada kısmi su değişimi yapın.`,
    },
    ammoniaToxic: {
      title: fixed("Zehirli amonyak sınırın üzerinde"),
      message: (p, f) =>
        `Ölçülen pH ve sıcaklıkta serbest (zehirli) amonyak yaklaşık ${f.measurement(num(p, "free"), 4, num(p, "limit"))} ppm; güvenli üst sınır ${f.measurement(num(p, "limit"), 3, num(p, "free"))} ppm. Hemen kısmi su değişimi yapın, beslemeyi azaltın ve filtreyi kontrol edin.`,
    },
    ammoniaDetected: {
      title: fixed("Amonyak ölçüldü"),
      message: (p, f) =>
        `Toplam amonyak ${f.measurement(num(p, "total"))} ppm. Olgun bir akvaryumda amonyak 0 olmalıdır; sıfırın üstündeki değerler yalnızca kısa süre tolere edilebilir. pH yükselirse zehirli kısmı hızla artar.`,
    },
    nitriteHigh: {
      title: fixed("Nitrit sınırın üzerinde"),
      message: (p, f) => `Nitrit ${f.measurement(num(p, "value"), 3, num(p, "limit"))} ppm; güvenli üst sınır ${f.measurement(num(p, "limit"), 3, num(p, "value"))} ppm. Hemen kısmi su değişimi yapın ve filtreyi kontrol edin.`,
    },
    nitriteDetected: {
      title: fixed("Nitrit ölçüldü"),
      message: (p, f) => `Nitrit ${f.measurement(num(p, "value"))} ppm. Nitrit 0 olmalıdır; sıfırın üstündeki değerler yalnızca kısa süre tolere edilebilir.`,
    },
    /** Motor 1.16.0 (karar 0041): canlı kaydı olmayan akvaryumda amonyak ya da nitrit sıfırın üstünde; yalnız sıfırın üstündeki değer yazılır. */
    cycleIncomplete: {
      title: fixed("Canlı eklemek için erken"),
      message: (p, f) =>
        `Son ölçümde ${nameList([...(p.ammonia !== undefined ? [`amonyak ${f.measurement(num(p, "ammonia"))} ppm`] : []), ...(p.nitrite !== undefined ? [`nitrit ${f.measurement(num(p, "nitrite"))} ppm`] : [])])}. Canlı eklemeden önce amonyak ve nitrit sıfıra inmeli.`,
    },
    nitrateTooHighSaltwater: {
      title: fixed("Nitrat çok yüksek"),
      message: (p, f) =>
        `Nitrat ${f.measurement(num(p, "value"), 3, MARINE_NITRATE_LIMIT_PPM)} ppm; deniz akvaryumu için üst sınır ${f.measurement(MARINE_NITRATE_LIMIT_PPM, 3, num(p, "value"))} ppm. Su değişimini artırın.`,
    },
    nitrateTooHigh: {
      title: fixed("Nitrat çok yüksek"),
      message: (p, f) =>
        `Nitrat ${f.measurement(num(p, "value"), 3, TAP_WATER_NITRATE_LIMIT_PPM + NITRATE_ABOVE_TAP_LIMIT_PPM)} ppm. Musluk suyu yasal olarak en fazla ${f.measurement(TAP_WATER_NITRATE_LIMIT_PPM)} ppm nitrat içerebildiği için önerilen sınır (musluk suyunun en fazla ${f.measurement(NITRATE_ABOVE_TAP_LIMIT_PPM)} ppm üstü) aşılmış. Su değişimini artırın.`,
    },
    nitrateHigh: {
      title: fixed("Nitrat yüksek olabilir"),
      message: (p, f) =>
        `Nitrat ${f.measurement(num(p, "value"), 3, NITRATE_ABOVE_TAP_LIMIT_PPM)} ppm. Önerilen sınır musluk suyunun en fazla ${f.measurement(NITRATE_ABOVE_TAP_LIMIT_PPM)} ppm üstüdür; musluk suyunun nitratını da ölçün ve su değişimini artırın.`,
    },
    speciesTemperatureOutOfRange: {
      title: fixed("Sıcaklık canlı aralığı dışında"),
      message: (p, f) =>
        `Son ölçüm ${f.temperature(num(p, "value"), flag(p, "hasRange") ? (num(p, "value") > num(p, "max") ? num(p, "max") : num(p, "min")) : undefined)}; bu değer ${outsideRange(p)}${
          !flag(p, "hasRange")
            ? ""
            : num(p, "min") === num(p, "max")
              ? ` Seçilen canlıların ortak sıcaklığı yalnız ${f.temperature(num(p, "min"), num(p, "value"))}; sıcaklığı yavaşça bu değere getirin.`
              : ` Seçilen canlıların ortak aralığı ${f.temperatureNumber(num(p, "min"), num(p, "value"))}–${f.temperature(num(p, "max"), num(p, "value"))}; sıcaklığı yavaşça bu aralığa getirin.`
        }`,
    },
    speciesPhOutOfRange: {
      title: fixed("pH canlı aralığı dışında"),
      message: (p, f) =>
        `Son ölçüm pH ${f.measurement(num(p, "value"), 2, flag(p, "hasRange") ? (num(p, "value") > num(p, "max") ? num(p, "max") : num(p, "min")) : undefined)}; bu değer ${outsideRange(p)}${
          !flag(p, "hasRange")
            ? ""
            : num(p, "min") === num(p, "max")
              ? ` Seçilen canlıların ortak pH değeri yalnız ${f.measurement(num(p, "min"), 2, num(p, "value"))}; pH'ı yavaşça bu değere getirin.`
              : ` Seçilen canlıların ortak pH aralığı ${f.measurement(num(p, "min"), 2, num(p, "value"))}–${f.measurement(num(p, "max"), 2, num(p, "value"))}; pH'ı yavaşça bu aralığa getirin.`
        }`,
    },
    temperatureConflict: {
      title: fixed("Türlerin sıcaklık ihtiyaçları uyuşmuyor"),
      message: fixed("Seçilen canlılar için ortak ve güvenli bir sıcaklık aralığı bulunamadı."),
    },
    coldwaterWithTropical: {
      title: fixed("Soğuk su türü ile tropikal balık bir arada"),
      message: (p, f) =>
        `${nameList(list(p, "coldwater"))} soğuk su türü, ${nameList(list(p, "tropical"))} tropikal balık.${
          num(p, "min") === num(p, "max")
            ? ` Seçilen canlıların ortak sıcaklığı yalnız ${f.temperature(num(p, "min"))}.`
            : ` Seçilen canlıların ortak sıcaklık aralığı yalnız ${f.temperatureNumber(num(p, "min"), num(p, "max"))}–${f.temperature(num(p, "max"), num(p, "min"))}.`
        } Soğuk su türlerini tropikal balıklardan ayrı bir akvaryumda tutmayı düşünün.`,
    },
    temperatureRangeNarrow: {
      title: fixed("Türlerin sıcaklık ihtiyaçları tek bir değerde uyuşuyor"),
      message: (p, f) =>
        `Seçilen canlıların kaynaktaki sıcaklık aralıklarının ortak noktası yalnız ${f.temperature(num(p, "value"))}. Sıcaklık bu değerden biraz bile saparsa en az bir canlı kendi aralığının dışında kalır; sıcaklığı sık ölçün ya da tür seçimini gözden geçirin.`,
    },
    phConflict: {
      title: fixed("Türlerin pH ihtiyaçları uyuşmuyor"),
      message: fixed("Seçilen canlılar için ortak ve güvenli bir pH aralığı bulunamadı."),
    },
    flowConflict: {
      title: fixed("Akıntı ihtiyaçları farklı"),
      message: fixed("Düşük ve yüksek akıntı isteyen türler birlikte seçildi. Akvaryumda sakin ve güçlü akış bölgeleri oluşturulmalı."),
    },
    predation: {
      title: (p) => `${str(p, "prey")} için avlanma riski`,
      message: (p) => `${str(p, "predator")}, yetişkin boy farkı nedeniyle ${str(p, "prey")} için güvenli bir tank arkadaşı olmayabilir.`,
    },
    speciesOnly: {
      title: (p) => `${str(p, "name")} için tür akvaryumu önerilir`,
      message: fixed("Bu tür agresiflik ve özel beslenme davranışları nedeniyle başka canlılarla birlikte güvenli kabul edilmedi."),
    },
    /** Motor 1.19.0 (karar 0044): kaynağın birbirine karıştırılmamasını yazdığı farklı türler (kesin tehlike). */
    incompatibleGroup: {
      title: (p) => `Farklı ${groupName(str(p, "group"))} türleri bir arada`,
      message: (p) =>
        `Kaynaklara göre ${nameList(list(p, "fish"))} birbiriyle kavga eder; farklı ${groupName(str(p, "group"))} türleri aynı akvaryumda tutulmamalıdır. Kaynak: ${list(p, "sources").join(", ")}.`,
    },
    communityCaution: {
      title: (p) => `${str(p, "name")}: tank arkadaşı seçimine dikkat`,
      message: (p) => str(p, "text"),
    },
    smallFishPredation: {
      title: (p) => `${str(p, "prey")}: avlanabilir`,
      // Motor 1.21.0 (karar 0046): kaynak avı adıyla (`named`) ya da sayısal av boyuyla (`size`) yazıyorsa kesin tehlike ve ayrı metin.
      message: (p, f) =>
        str(p, "explicit") === "named"
          ? `Kaynak, ${str(p, "prey")} türünü ${str(p, "hunter")} tarafından yenebilecek balıklar arasında adıyla sayıyor. Bu iki türü aynı akvaryumda tutmayın.${sourceNote(p)}`
          : str(p, "explicit") === "size"
            ? `${str(p, "hunter")} küçük balıkları yiyebilir; kaynağa göre ${f.length(num(p, "maxPrey"))} ve altındaki balıklar risk altında, ${str(p, "prey")} yetişkin boyuyla bu sınırın içinde. Bu iki türü aynı akvaryumda tutmayın.${sourceNote(p)}`
            : `${str(p, "hunter")} ağzına sığan küçük balıkları yiyebilir; ${str(p, "prey")} yetişkin boyuyla bu risk içinde. Birlikte tutulurlarsa ${str(p, "prey")} yenebilir; bu eşleşmeden kaçınmak daha güvenlidir.${sourceNote(p)}`,
    },
    finNip: {
      title: (p) => `${str(p, "target")}: yüzgeç ısırma riski`,
      message: (p) =>
        `${str(p, "nipper")} yüzgeç ısırabilir; ${str(p, "target")} gibi uzun ya da yavaş yüzgeçli balıklarla birlikte tutulması önerilmez.${sourceNote(p)}`,
    },
    conspecificMales: {
      title: (p) => `${str(p, "name")}: erkekler kavga eder`,
      // Motor 1.21.0 (karar 0046): kullanıcı iki ve üstü bireyi erkek diye girdiyse (`males`).
      message: (p, f) =>
        p.males !== undefined
          ? `Kaynağa göre bu türün erkekleri birbiriyle kavga eder; kayıtlı ${f.number(num(p, "count"))} bireyden ${f.number(num(p, "males"))} tanesi erkek olarak girildi. Erkekleri ayırın.${sourceNote(p)}`
          : `Kaynağa göre bu türün erkekleri birbiriyle kavga eder; kayıtlı ${f.number(num(p, "count"))} bireyden birden fazlası erkekse ayırın.${sourceNote(p)}`,
    },
    conspecificAll: {
      title: (p) => `${str(p, "name")}: tek tutulmalı`,
      message: (p) => `Kaynağa göre bu tür kendi türünden bireylere karşı saldırgandır ve genellikle tek tutulmalıdır.${sourceNote(p)}`,
    },
    /** Motor 1.19.0 (karar 0044): kaynağın "tek ya da uyumlu çift" dediği türde tam iki birey (sarı). */
    conspecificPair: {
      title: (p) => `${str(p, "name")}: yalnız uyumlu bir çift birlikte yaşar`,
      message: (p) =>
        `Kaynağa göre bu tür kendi türüne saldırgandır; tek ya da uyumlu bir çift olarak tutulabilir. Kayıtlı 2 birey ancak uyumlu, eşleşmiş bir çiftse birlikte yaşayabilir; rastgele bir araya getirilen iki birey kavga edebilir.${sourceNote(p)}`,
    },
    /** Motor 1.21.0 (karar 0046): kaynağın kabul ettiği büyük grubun (`groupFrom`) altındaki grup (sarı). */
    conspecificSmallGroup: {
      title: (p) => `${str(p, "name")}: küçük grupta kavga eder`,
      message: (p, f) =>
        `Kaynağa göre bu tür kendi türüne saldırgandır; ${flag(p, "pairAccepted") ? "tek, uyumlu bir çift ya da " : "tek ya da "}en az ${f.number(num(p, "groupFrom"))} bireylik bir grup olarak tutulabilir. Kayıtlı ${f.number(num(p, "count"))} birey bunların arasında kalıyor; küçük gruplarda kavga sık görülür.${sourceNote(p)}`,
    },
    shrimpEaten: {
      title: fixed("Karidesler yenebilir"),
      message: (p) =>
        `Kaynaklara göre ${nameList(list(p, "eaters"))} karides yer; ${nameList(list(p, "shrimp"))} ve özellikle yavruları risk altındadır. Kaynak: ${list(p, "sources").join(", ")}.`,
    },
    snailEaten: {
      title: fixed("Salyangozlar yenebilir"),
      message: (p) => {
        const conditions = list(p, "noteConditions");
        const notes = list(p, "noteNames").map((name, index) => ` ${name}: ${sentence(conditions[index])}`).join("");
        return `Kaynaklara göre ${nameList(list(p, "eaters"))} salyangoz yer; ${nameList(list(p, "snails"))} risk altında olabilir.${notes} Kaynak: ${list(p, "sources").join(", ")}.`;
      },
    },
    /** 1.19.0 (karar 0044): `conflict` değişkeni varsa kaynaklar çelişiyor (tek balık, kaynağın notu ve adı); yoksa kayıt bulunamadı. */
    shrimpUnverified: {
      title: (p) => (flag(p, "conflict") ? `${list(p, "fish")[0]}: karides uyumunda kaynaklar çelişiyor` : "Karides uyumu doğrulanmadı"),
      message: (p) =>
        flag(p, "conflict")
          ? `Kaynaklar ${list(p, "fish")[0]} ile karideslerin uyumu konusunda çelişiyor; güvenli birlikte yaşam doğrulanamadı. OATA, karideslerin ağzına sığabilecekleri balıklarla tutulmamasını önerir; ${nameList(list(p, "shrimp"))} yavruları ve yeni kabuk değiştirmiş karidesler özellikle risk altındadır.${sourceNote(p)}`
          : `${nameList(list(p, "fish"))} için "karidesle güvenli" bilgisi kaynaklarda bulunamadı. OATA, karideslerin ağzına sığabilecekleri balıklarla tutulmamasını önerir; ${nameList(list(p, "shrimp"))} yavruları ve yeni kabuk değiştirmiş karidesler özellikle risk altındadır.`,
    },
    husbandryCaution: {
      title: (p) => `${str(p, "name")}: özel bakım gereksinimi`,
      message: (p) => str(p, "text"),
    },
    tankLengthNote: {
      title: (p) => `${str(p, "name")}: tank uzunluğu verisi sınırlı`,
      message: (p) => str(p, "text"),
    },
    groupLow: {
      title: (p) => `${str(p, "name")}: grup sayısı düşük`,
      message: (p, f) => `Kayıtlı adet ${f.number(num(p, "count"))}; katalog önerisi en az ${f.number(num(p, "min"))}.`,
    },
    /** Motor 1.21.0 (karar 0046): türlerin (karides ve salyangoz hariç) gereken en az hacimlerinin toplamı net hacmin iki katını aşıyor. */
    spaceTotal: {
      title: fixed("Türlerin toplam alan ihtiyacı yüksek"),
      message: (p, f) =>
        `Kaynaklara göre ${nameList(list(p, "species"))} için kayıtlı adetlerle gereken en az hacimlerin toplamı ${f.volume(num(p, "total"))}; akvaryumun net hacmi ${f.volume(num(p, "aquariumVolume"))}, bu toplamın yarısından da az. Her tür tek başına sığsa da birlikte kalabalık olur. Tür ya da birey sayısını azaltmayı ya da daha büyük bir akvaryumu düşünün.`,
    },
    spaceLimited: {
      title: (p) => `${str(p, "name")}: alan sınırda`,
      message: (p, f) => `${spaceReference(p, f)}${secondarySpaceNote(p)}`,
    },
    spaceNarrow: {
      title: (p) => `${str(p, "name")}: akvaryum bu tür için dar`,
      message: (p, f) =>
        `${spaceReference(p, f)} Akvaryumun genişliği (${f.length(num(p, "width"))}), katalogdaki ${f.length(num(p, "size"))} yetişkin boyun iki katından az. AquaMind bu öneriyi İsviçre Hayvan Koruma Yönetmeliği'nin ölçü kuralından (genişlik 2× vücut boyu) uyarlar; yönetmelik kuyruk yüzgeci hariç boyu, AquaMind çoğu türde toplam boyu kullanır. Genişliği en az ${f.length(num(p, "minWidth"))} olan bir akvaryum daha uygundur.${secondarySpaceNote(p)}`,
    },
    /** Motor 1.18.0 (karar 0043): net hacim, kayıtlı adet için gereken en az hacmin yarısından küçük (kesin tehlike). */
    spaceTooSmall: {
      title: (p) => `${str(p, "name")}: akvaryum çok küçük`,
      message: (p, f) =>
        `${flag(p, "secondary") ? "Birkaç hobi kaynağına göre" : "Kaynağa göre"} ${str(p, "name")} için kayıtlı ${f.number(num(p, "count"))} bireyle en az ${f.volume(num(p, "volume"))} gerekir; akvaryumun net hacmi ${f.volume(num(p, "aquariumVolume"))}, gerekenin yarısından da az.${flag(p, "lengthShort") ? ` ${flag(p, "lengthSecondary") ? "Birkaç hobi kaynağı" : "Kaynak"} en az ${f.length(num(p, "length"))} uzunluk da istiyor; akvaryumun uzunluğu ${f.length(num(p, "tankLength"))}.` : ""}${flag(p, "secondary") ? ` Bu tür için daha büyük bir akvaryum gerekir.${secondarySpaceNote(p)}` : " Bu tür bu akvaryumda tutulmamalı."}`,
    },
    /** 1.19.0 (karar 0044): başlık `spaceTooSmall` ile ayrıldı; hüküm etkisi (en çok "dikkat") değişmedi. */
    spaceSevere: {
      title: (p) => `${str(p, "name")}: akvaryumun uzunluğu ya da derinliği yetersiz`,
      message: (p, f) =>
        `${spaceReference(p, f)} Akvaryum ayrıca İsviçre Hayvan Koruma Yönetmeliği'nin ölçü kuralındaki uzunluk (3×) ve su derinliği (1× vücut boyu) sınırlarından uyarlanan AquaMind sınırının altında. Yönetmelik kuyruk yüzgeci hariç boyu kullanır; AquaMind daha sıkı davranıp katalogdaki ${f.length(num(p, "size"))} yetişkin boyu (çoğu türde toplam boy) kullanır: uzunluk en az ${f.length(num(p, "minLength"))}, su derinliği en az ${f.length(num(p, "minDepth"))}.${secondarySpaceNote(p)}`,
    },
  } satisfies Record<string, { title: Text; message: Text }>,
  /**
   * "Değerlendirilemeyenler" kartı (motor 1.18.0, karar 0043): sağlık sayfasında hükmün altında, motorun `unevaluated` listesinden. Her madde tek
   * cümledir; kodlar motorun `UnevaluatedCode` türüyle aynıdır (src/lib/__tests__/health-unevaluated.test.ts).
   */
  unevaluatedTitle: "Değerlendirilemeyenler",
  unevaluatedIntro: "Bu sonuç aşağıdakileri kapsamıyor; değerlendirme yalnız bildiklerimize dayanıyor.",
  /** Canlısız akvaryumda puan gösterilmez; kart yalnız hesaba katılmayan kayıtları söyler (kontrol turu). */
  unevaluatedIntroNoLivestock: "Aşağıdaki kayıtlar hesaba katılmadı.",
  unevaluated: {
    unknownAnimal: (p, f) => `${str(p, "name")} (${f.number(num(p, "count"))} adet) katalogda yok; ihtiyaçları ve uyumu hesaba katılmadı.`,
    unverifiedAnimal: (p, f) => `${str(p, "name")} (${f.number(num(p, "count"))} adet) için katalog kaydı henüz doğrulanmadı; ihtiyaçları ve uyumu hesaba katılmadı.`,
    /** 1.19.0 (karar 0044): `conflict` varsa kaynaklar çelişiyor. */
    behaviorUnknown: (p) =>
      flag(p, "conflict")
        ? `Kaynaklar ${str(p, "name")} türünün başka canlılarla uyumu konusunda çelişiyor; uyumu doğrulanamadı.`
        : `Kaynaklar ${str(p, "name")} türünün başka canlılarla uyumunu yazmıyor.`,
    unknownEquipment: (p) =>
      `${str(p, "name") ? `${str(p, "name")} (${deviceKind(str(p, "category"))})` : `Adı girilmemiş bir ${deviceKind(str(p, "category"))}`} katalogda yok; ${deviceCalculation(str(p, "category"))} hesabına katılmadı.`,
    equipmentNoCapacity: (p) =>
      `${str(p, "name") || `Adı girilmemiş ${deviceKind(str(p, "category"))}`}: hesap için gereken kapasite bilgisi eksik; ${deviceCalculation(str(p, "category"))} hesabına katılmadı.${str(p, "note") ? ` ${sentence(str(p, "note"))}` : ""}`,
    noReading: fixed("Su ölçümü yok; sıcaklık, pH, amonyak, nitrit ve nitrat değerlendirilmedi."),
  } satisfies Record<string, Text>,
};

/** Motor metinlerinin biçimi; başka bir dilin motor metinleri bu tipi karşılamalıdır. */
export type EngineMessages = typeof trEngine;
