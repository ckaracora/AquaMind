import type { EquipmentProfile } from "./catalog-equipment";

const verifiedAt = "2026-08-17";

const seraSource = "https://www.sera.de/fileadmin/user_upload/manuals/sourcefiles/30601_30602_30603_30604_30605_sera_fil_bioactive_2015-10_INT.pdf";
const seraFilters: EquipmentProfile[] = [
  { id:"sera-fil-bioactive-130", category:"filter", brand:"Sera", model:"fil bioactive 130", specifications:"Dış filtre · 300 L/saat · 11 W", ratedFlowLph:300, powerW:11, recommendedMaxL:130 },
  { id:"sera-fil-bioactive-130-uv", category:"filter", brand:"Sera", model:"fil bioactive 130 + UV", specifications:"UV'li dış filtre · 300 L/saat · 16 W · 5 W UV-C", ratedFlowLph:300, powerW:16, integratedUvcW:5, recommendedMaxL:130 },
  { id:"sera-fil-bioactive-250", category:"filter", brand:"Sera", model:"fil bioactive 250", specifications:"Dış filtre · 750 L/saat · 22 W", ratedFlowLph:750, powerW:22, recommendedMaxL:250 },
  { id:"sera-fil-bioactive-250-uv", category:"filter", brand:"Sera", model:"fil bioactive 250 + UV", specifications:"UV'li dış filtre · 750 L/saat · 32 W · 5 W UV-C", ratedFlowLph:750, powerW:32, integratedUvcW:5, recommendedMaxL:250 },
  { id:"sera-fil-bioactive-400-uv", category:"filter", brand:"Sera", model:"fil bioactive 400 + UV", specifications:"UV'li dış filtre · 1100 L/saat · 36 W · 5 W UV-C", ratedFlowLph:1100, powerW:36, integratedUvcW:5, recommendedMaxL:400 },
].map((item): EquipmentProfile => ({ ...item, category:"filter", sourceUrl:seraSource, verifiedAt }));
seraFilters.push(
  {id:"sera-x-edge-300",category:"filter",brand:"Sera",model:"X-Edge 300",specifications:"Ayarlanabilir köşe filtre · 300 L/saat · 4,2 W · birkaç küçük balık ya da karidesle 50 litreye kadar · yalnız iki küçük balık ya da karidesle 100 litreye kadar",ratedFlowLph:300,powerW:4.2,recommendedMaxL:50,adjustableFlow:true,sourceUrl:"https://www.sera.de/us/product/freshwater-aquarium/sera-x-edge-corner-filter/",verifiedAt:"2026-10-30"},
  {id:"sera-x-edge-450",category:"filter",brand:"Sera",model:"X-Edge 450",specifications:"Ayarlanabilir köşe filtre · 450 L/saat · 5 W · birkaç küçük balık ya da karidesle 80 litreye kadar · yalnız iki küçük balık ya da karidesle 200 litreye kadar",ratedFlowLph:450,powerW:5,recommendedMaxL:80,adjustableFlow:true,sourceUrl:"https://www.sera.de/us/product/freshwater-aquarium/sera-x-edge-corner-filter/",verifiedAt:"2026-10-30"},
  {id:"sera-x-edge-700",category:"filter",brand:"Sera",model:"X-Edge 700",specifications:"Ayarlanabilir köşe filtre · 700 L/saat · 8,5 W · birkaç küçük balık ya da karidesle 100 litreye kadar · yalnız iki küçük balık ya da karidesle 300 litreye kadar",ratedFlowLph:700,powerW:8.5,recommendedMaxL:100,adjustableFlow:true,sourceUrl:"https://www.sera.de/us/product/freshwater-aquarium/sera-x-edge-corner-filter/",verifiedAt:"2026-10-30"},
  {id:"sera-fil-60",category:"filter",brand:"Sera",model:"fil 60",specifications:"Modüler iç filtre · 380 L/saat · 7 W · 60 litreye kadar",ratedFlowLph:380,powerW:7,recommendedMaxL:60,sourceUrl:"https://www.sera.de/fileadmin/user_upload/manuals/sourcefiles/80030_80031_80032_80033_-INT-_sera-fil-60-120_12-2017.pdf",verifiedAt:"2026-08-18"},
  {id:"sera-fil-120",category:"filter",brand:"Sera",model:"fil 120",specifications:"Modüler iç filtre · 700 L/saat · 10 W · 120 litreye kadar",ratedFlowLph:700,powerW:10,recommendedMaxL:120,sourceUrl:"https://www.sera.de/fileadmin/user_upload/manuals/sourcefiles/80030_80031_80032_80033_-INT-_sera-fil-60-120_12-2017.pdf",verifiedAt:"2026-08-18"},
  ...([25,50,75,100,150,200,300] as const).map(powerW=>({id:`sera-heater-thermostat-${powerW}`,category:"heater" as const,brand:"Sera",model:`Aquarium Heater Thermostat ${powerW} W`,specifications:`Kuvars camlı ayarlı ısıtıcı · ${powerW} W`,powerW,sourceUrl:"https://www.sera.de/en/product/freshwater-aquarium/sera-aquarium-heater-thermostats/",verifiedAt:"2026-08-18"})),
  ...([100,150,200,300] as const).map(powerW=>({id:`sera-delta-dh${powerW}`,category:"heater" as const,brand:"Sera",model:`Delta Heater DH${powerW}`,specifications:`18–32 °C ayarlı, aşırı ısınma korumalı ince ısıtıcı · ${powerW} W`,powerW,sourceUrl:"https://www.sera.de/en/product/freshwater-aquarium/sera-delta-heater/",verifiedAt:"2026-08-18"})),
  {id:"sera-air-110-plus",category:"air_pump",brand:"Sera",model:"air 110 plus",specifications:"Tek çıkışlı hava motoru · 110 L/saat · 3 W · 100 litreye kadar",ratedFlowLph:110,powerW:3,recommendedMaxL:100,sourceUrl:"https://www.sera.de/en/service/info/fresh-air-in-the-aquarium-air-pumps/",verifiedAt:"2026-08-18"},
  {id:"sera-air-275-r-plus",category:"air_pump",brand:"Sera",model:"air 275 R plus",specifications:"Ayarlanabilir çift çıkışlı hava motoru · 275 L/saat · 4 W · 300 litreye kadar",ratedFlowLph:275,powerW:4,recommendedMaxL:300,adjustableFlow:true,sourceUrl:"https://www.sera.de/en/service/info/fresh-air-in-the-aquarium-air-pumps/",verifiedAt:"2026-08-18"},
  {id:"sera-air-550-r-plus",category:"air_pump",brand:"Sera",model:"air 550 R plus",specifications:"Ayarlanabilir dört çıkışlı hava motoru · 550 L/saat · 8 W · 300 litre üzeri",ratedFlowLph:550,powerW:8,recommendedMinL:300,adjustableFlow:true,sourceUrl:"https://www.sera.de/en/service/info/fresh-air-in-the-aquarium-air-pumps/",verifiedAt:"2026-08-18"},
);

const dennerleSource = "https://dennerle.com/en/products/corner-filter";
const dennerleFilters: EquipmentProfile[] = [
  { id:"dennerle-corner-40", category:"filter", brand:"Dennerle", model:"Corner Filter 40", specifications:"Ayarlanabilir köşe filtre · 150 L/saat · 2 W", ratedFlowLph:150, powerW:2, recommendedMaxL:40, adjustableFlow:true },
  { id:"dennerle-corner-60", category:"filter", brand:"Dennerle", model:"Corner Filter 60", specifications:"Ayarlanabilir köşe filtre · 150 L/saat · 2 W", ratedFlowLph:150, powerW:2, recommendedMaxL:60, adjustableFlow:true },
  { id:"dennerle-corner-100", category:"filter", brand:"Dennerle", model:"Corner Filter 100", specifications:"Ayarlanabilir köşe filtre · 390 L/saat · 5,1 W", ratedFlowLph:390, powerW:5.1, recommendedMaxL:100, adjustableFlow:true },
].map((item): EquipmentProfile => ({ ...item, category:"filter", sourceUrl:dennerleSource, verifiedAt }));

const dennerleConstantSource = "https://dennerle.com/en/products/nano-heater-constant";
const dennerleHeaters: EquipmentProfile[] = [35,50,75].map(powerW => ({
  id:`dennerle-nano-heater-constant-${powerW}`, category:"heater", brand:"Dennerle", model:`Nano Heater Constant ${powerW} W`,
  specifications:`Sabit 25 °C elektronik nano ısıtıcı · ${powerW} W`, powerW, sourceUrl:dennerleConstantSource, verifiedAt,
}));
dennerleHeaters.push({ id:"dennerle-nano-heater-compact-150", category:"heater", brand:"Dennerle", model:"Nano Heater Compact 150 W", specifications:"20–33 °C ayarlanabilir elektronik ısıtıcı · 150 W", powerW:150, recommendedMinL:10, recommendedMaxL:230, sourceUrl:"https://dennerle.com/en/products/nano-heater-compact", verifiedAt });

const dennerleExpandedEquipment: EquipmentProfile[] = [
  {id:"dennerle-scapers-flow",category:"filter",brand:"Dennerle",model:"Scaper's Flow",specifications:"Sırt tipi dış filtre · 450 L/saat · 60 cm basma yüksekliği",ratedFlowLph:450,adjustableFlow:true,sourceUrl:"https://dennerle.com/en/products/scapers-flow",verifiedAt:"2026-08-18"},
  ...([[40,18],[70,36],[110,60],[140,78]] as const).map(([lengthCm,powerW])=>({id:`dennerle-trocal-led-${lengthCm}`,category:"lighting" as const,brand:"Dennerle",model:`Trocal LED ${lengthCm} cm`,specifications:`Bitkili akvaryum LED aydınlatma · ${lengthCm} cm · ${powerW} W`,powerW,sourceUrl:"https://dennerle.com/en/products/trocal-led",verifiedAt:"2026-08-18"})),
  {id:"dennerle-trocal-style-two-6",category:"lighting",brand:"Dennerle",model:"Trocal Style Two 6 W",specifications:"6500 K nano LED · 800 lm · 6 W",powerW:6,sourceUrl:"https://dennerle.com/en/products/trocal-style-two",verifiedAt:"2026-08-18"},
  {id:"dennerle-trocal-style-two-8",category:"lighting",brand:"Dennerle",model:"Trocal Style Two 8 W",specifications:"6500 K nano LED · 1280 lm · 8 W",powerW:8,sourceUrl:"https://dennerle.com/en/products/trocal-style-two",verifiedAt:"2026-08-18"},
  ...([
    ["20",4.8,864,20,30],
    ["30",7.2,1296,26,36],
    ["40",9.6,1728,34.5,44.5],
    ["60",16.8,3024,56,66],
    ["80",21.6,3888,74,84],
  ] as const).map(([model,powerW,lumens,minLength,maxLength])=>({
    id:`dennerle-daytime-onex-${model}-black`,category:"lighting" as const,brand:"Dennerle",model:`daytime onex${model} black`,
    specifications:`7000 K LED · ${powerW} W · ${lumens} lm · ${minLength}–${maxLength} cm akvaryum`,
    powerW,recommendedTankLengthCm:[minLength,maxLength] as [number,number],
    sourceUrl:"https://dennerle.com/en/products/daytime-onex-black",verifiedAt:"2026-08-27",
  })),
  {id:"dennerle-trocal-flat-35",category:"lighting",brand:"Dennerle",model:"Trocal Flat 35",specifications:"6500 K nano akvaryum LED aydınlatması · 40–45 cm akvaryumlar için",recommendedTankLengthCm:[40,45],sourceUrl:"https://dennerle.com/en/products/trocal-flat",verifiedAt:"2026-08-27"},
  ...([20,50,80] as const).map(powerW=>({
    id:`dennerle-trocal-led-power-supply-${powerW}`,category:"other" as const,brand:"Dennerle",model:`Trocal LED Güç Kaynağı ${powerW} W`,
    specifications:`Trocal LED sistemi için ${powerW} W yedek güç kaynağı`,
    powerW,sourceUrl:"https://dennerle.com/en/products/trocal-led-netzteil",verifiedAt:"2026-08-27",
  })),
  {id:"dennerle-carbo-bio-start-60",category:"co2",brand:"Dennerle",model:"Carbo Bio Start 60",specifications:"Biyolojik CO₂ tam set · en az 40 gün · 60 litreye kadar",recommendedMaxL:60,sourceUrl:"https://dennerle.com/en/products/carbo-bio-start",verifiedAt:"2026-08-18"},
  {id:"dennerle-carbo-bio-start-80",category:"co2",brand:"Dennerle",model:"Carbo Bio Start 80",specifications:"Biyolojik CO₂ tam set · 2 × en az 40 gün · 80 litreye kadar",recommendedMaxL:80,sourceUrl:"https://dennerle.com/en/products/carbo-bio-start",verifiedAt:"2026-08-18"},
  {id:"dennerle-carbo-start-e200",category:"co2",brand:"Dennerle",model:"Carbo Start E200",specifications:"Tek kullanımlık tüplü hassas CO₂ tam seti · 200 litreye kadar",recommendedMaxL:200,sourceUrl:"https://dennerle.com/en/products/carbo-start-e200",verifiedAt:"2026-08-18"},
  {id:"dennerle-carbo-start-e200-special",category:"co2",brand:"Dennerle",model:"Carbo Start E200 Special Edition",specifications:"Solenoid valfli tek kullanımlık tüp CO₂ tam seti · 200 litreye kadar",recommendedMaxL:200,sourceUrl:"https://dennerle.com/en/products/carbo-start-e200",verifiedAt:"2026-08-18"},
  {id:"dennerle-carbo-start-m200",category:"co2",brand:"Dennerle",model:"Carbo Start M200",specifications:"Yeniden doldurulabilir tüplü hassas CO₂ tam seti · 200 litreye kadar",recommendedMaxL:200,sourceUrl:"https://dennerle.com/en/products/carbo-start-m200",verifiedAt:"2026-08-18"},
  {id:"dennerle-carbo-start-flex200",category:"co2",brand:"Dennerle",model:"Carbo Start Flex200",specifications:"Tek ve yeniden doldurulabilir tüple uyumlu CO₂ teknik seti · 200 litreye kadar",recommendedMaxL:200,sourceUrl:"https://dennerle.com/en/products/carbo-start-flex200",verifiedAt:"2026-08-18"},
  {id:"dennerle-carbo-night-m400",category:"co2",brand:"Dennerle",model:"Carbo Night M400",specifications:"Gece kapatma solenoidli, yeniden doldurulabilir tüplü CO₂ tam seti · 400 litreye kadar",recommendedMaxL:400,sourceUrl:"https://dennerle.com/en/products/carbo-night-m400",verifiedAt:"2026-08-18"},
  {id:"dennerle-carbo-night-m600",category:"co2",brand:"Dennerle",model:"Carbo Night M600",specifications:"Gece kapatma solenoidli, yeniden doldurulabilir tüplü CO₂ tam seti · 600 litreye kadar",recommendedMaxL:600,sourceUrl:"https://dennerle.com/en/products/carbo-night-m600",verifiedAt:"2026-08-18"},
];

const dennerleCurrentCo2Equipment: EquipmentProfile[] = [
  {id:"dennerle-carbo-bio-style-120",category:"co2",brand:"Dennerle",model:"Carbo Bio Style 120",specifications:"Yeniden doldurulabilir paslanmaz reaksiyon kabına sahip biyolojik CO₂ tam seti · 120 litreye kadar · en az 40 gün",recommendedMaxL:120,sourceUrl:"https://dennerle.com/en/products/carbo-bio-style-120",verifiedAt:"2026-08-27"},
  {id:"dennerle-carbo-soda-m200",category:"co2",brand:"Dennerle",model:"Carbo Soda M200",specifications:"Standart vidalı soda CO₂ tüpüyle çalışan tam set · 200 litreye kadar",recommendedMaxL:200,sourceUrl:"https://dennerle.com/en/products/carbo-soda-m200",verifiedAt:"2026-08-27"},
  ...([
    ["E400","Tek kullanımlık CO₂ tüpüyle uyumlu"],
    ["E400 Special Edition","Solenoid valfli, tek kullanımlık CO₂ tüpüyle uyumlu"],
    ["Flex400","Tek ve yeniden doldurulabilir CO₂ tüpleriyle uyumlu"],
    ["Flex400 Special Edition","Solenoid valfli, tek ve yeniden doldurulabilir CO₂ tüpleriyle uyumlu"],
    ["M400","Yeniden doldurulabilir CO₂ tüpüyle uyumlu"],
    ["M400 Special Edition","Solenoid valfli, yeniden doldurulabilir CO₂ tüpüyle uyumlu"],
  ] as const).map(([model,detail])=>({
    id:`dennerle-carbo-power-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"co2" as const,brand:"Dennerle",model:`Carbo Power ${model}`,
    // 2026-11-15 tarih yenileme 2: Flex400 sayfası "CO2 technology set" ve tüplerin sete dahil olmadığını yazıyor ("neither included").
    specifications:model.startsWith("Flex")?`${detail} hassas CO₂ teknik seti (tüp dahil değil) · 400 litreye kadar`:`${detail} hassas CO₂ tam seti · 400 litreye kadar`,recommendedMaxL:400,
    sourceUrl:`https://dennerle.com/en/products/carbo-power-${model.startsWith("E")?"e400":model.startsWith("Flex")?"flex400":"m400"}`,verifiedAt:"2026-08-27",
  })),
  {id:"dennerle-carbo-night-flex400",category:"co2",brand:"Dennerle",model:"Carbo Night Flex400",specifications:"Entegre gece kapatma solenoidi bulunan, tek ve yeniden doldurulabilir tüplerle uyumlu CO₂ teknik seti (tüp dahil değil) · 400 litreye kadar",recommendedMaxL:400,sourceUrl:"https://dennerle.com/en/products/carbo-night-flex400",verifiedAt:"2026-08-27"},
  {id:"dennerle-carbo-start-flex200-special",category:"co2",brand:"Dennerle",model:"Carbo Start Flex200 Special Edition",specifications:"Solenoid valfli, tek ve yeniden doldurulabilir tüplerle uyumlu CO₂ teknik seti (tüp dahil değil) · 200 litreye kadar",recommendedMaxL:200,sourceUrl:"https://dennerle.com/en/products/carbo-start-flex200",verifiedAt:"2026-08-27"},
  {id:"dennerle-carbo-regulator-start",category:"co2",brand:"Dennerle",model:"Carbo Start Basınç Düşürücü",specifications:"İnce filtreli, aşırı basınç emniyetli ve otomatik basınç dengelemeli hassas basınç düşürücü",sourceUrl:"https://dennerle.com/en/products/druckminderer-start",verifiedAt:"2026-08-27"},
  {id:"dennerle-carbo-regulator-power",category:"co2",brand:"Dennerle",model:"Carbo Power Basınç Düşürücü",specifications:"Tüp ve çalışma basıncı manometreli, iğne valfli hassas basınç düşürücü",sourceUrl:"https://dennerle.com/en/products/druckminderer-power",verifiedAt:"2026-08-27"},
  {id:"dennerle-carbo-regulator-night",category:"co2",brand:"Dennerle",model:"CO₂ Basınç Düşürücü Night",specifications:"Elektrik kesildiğinde kapanan entegre 9 V solenoid valfli basınç düşürücü",sourceUrl:"https://dennerle.com/en/products/druckminderer-night",verifiedAt:"2026-08-27"},
  ...([500,1200] as const).map(grams=>({id:`dennerle-carbo-cylinder-e-${grams}`,category:"co2" as const,brand:"Dennerle",model:`Carbo Cylinder E ${grams} g`,specifications:`${grams} g tek kullanımlık basınçlı CO₂ tüpü`,sourceUrl:"https://dennerle.com/en/products/carbo-cylinder-e",verifiedAt:"2026-08-27"})),
  ...([500,2000] as const).map(grams=>({id:`dennerle-co2-refillable-cylinder-${grams}`,category:"co2" as const,brand:"Dennerle",model:`CO₂ Yeniden Doldurulabilir Tüp ${grams} g`,specifications:`${grams} g yeniden doldurulabilir basınçlı CO₂ tüpü`,sourceUrl:"https://dennerle.com/en/products/co2-mehrwegflasche",verifiedAt:"2026-08-27"})),
  {id:"dennerle-co2-solenoid-valve",category:"co2",brand:"Dennerle",model:"CO₂ Solenoid Valf",specifications:"CO₂ beslemesini zamanlayıcı veya pH kontrol cihazı üzerinden açıp kapatan solenoid valf",sourceUrl:"https://dennerle.com/en/products/co2-magnetventil",verifiedAt:"2026-08-27"},
  ...(["S","M","L"] as const).map(size=>({id:`dennerle-co2-diffuser-ultra-${size.toLowerCase()}`,category:"co2" as const,brand:"Dennerle",model:`CO₂ Diffuser Ultra ${size}`,specifications:`Ultraince kabarcık üreten seramik diskli CO₂ difüzörü · ${size} boy`,sourceUrl:"https://dennerle.com/en/products/co2-diffusor-ultra",verifiedAt:"2026-08-27"})),
  ...([
    ["Micro-Flipper",60],
    ["Mini-Flipper",200],
    ["Flipper",300],
    ["Maxi-Flipper",600],
  ] as const).map(([model,maxL])=>({id:`dennerle-co2-${model.toLowerCase()}`,category:"co2" as const,brand:"Dennerle",model:`CO₂ ${model}`,specifications:`Pasif CO₂ çözündürme cihazı · ${maxL} litreye kadar`,recommendedMaxL:maxL,sourceUrl:"https://dennerle.com/en/products/co2-flipper",verifiedAt:"2026-08-27"})),
  {id:"dennerle-co2-nano-flipper",category:"co2",brand:"Dennerle",model:"CO₂ Nano-Flipper",specifications:"Nano akvaryumlar için pasif CO₂ çözündürme cihazı",sourceUrl:"https://dennerle.com/en/products/co2-nano-flipper",verifiedAt:"2026-08-27"},
  {id:"dennerle-co2-bubble-counter-exact",category:"co2",brand:"Dennerle",model:"CO₂ Blasenzähler Exact",specifications:"CO₂ besleme hızını görsel olarak izlemek için hassas kabarcık sayacı",sourceUrl:"https://dennerle.com/en/products/co2-blasenzaehler",verifiedAt:"2026-08-27"},
  {id:"dennerle-co2-check-valve",category:"co2",brand:"Dennerle",model:"CO₂ Geri Akış Önleyici",specifications:"Akvaryum suyunun CO₂ sistemine geri akmasını önleyen valf",sourceUrl:"https://dennerle.com/en/products/co2-ruecklaufsicherung",verifiedAt:"2026-08-27"},
  // Eski adresler (`/co2-schlauch-2m`, `/co2-schlauch-5m`) 2026-11-11'de yeni adreslere (`/co2-hose-2m`, `/co2-hose-5m`) yönleniyordu; iki yeni
  // sayfa da okundu (docs/CATALOG_LOG.md, 2026-11-11 Chrome oturumu ve kardeş kayıtlar bölümleri).
  ...([2,5] as const).map(meters=>({id:`dennerle-co2-hose-${meters}m`,category:"co2" as const,brand:"Dennerle",model:`CO₂ Hortumu ${meters} m`,specifications:`Basınca dayanıklı CO₂ hortumu · ${meters} m`,sourceUrl:`https://dennerle.com/en/products/co2-hose-${meters}m`,verifiedAt:"2026-11-11"})),
  {id:"dennerle-carbo-bio-depot-60-80",category:"co2",brand:"Dennerle",model:"Carbo Bio Depot 60/80",specifications:"Carbo Bio Start 60/80 için biyolojik CO₂ yedek dolumu",sourceUrl:"https://dennerle.com/en/products/carbo-bio-depot-60-80",verifiedAt:"2026-08-27"},
  {id:"dennerle-carbo-bio-depot-120",category:"co2",brand:"Dennerle",model:"Carbo Bio Depot 120",specifications:"Carbo Bio Style 120 için biyolojik CO₂ yedek dolumu",sourceUrl:"https://dennerle.com/en/products/carbo-bio-depot-120",verifiedAt:"2026-08-27"},
];

const dennerleCurrentOtherEquipment: EquipmentProfile[] = [
  {id:"dennerle-osmose-professional-190",category:"other",brand:"Dennerle",model:"Osmose Professional 190",specifications:"İnce ve aktif karbon ön filtreli, 3/4 inç musluk bağlantılı ters ozmoz sistemi",sourceUrl:"https://dennerle.com/en/products/osmose-professional-190",verifiedAt:"2026-08-27"},
  {id:"dennerle-nano-thermometer",category:"other",brand:"Dennerle",model:"Nano Thermometer",specifications:"Vantuzlu, yüksek hassasiyetli ve kolay okunan nano akvaryum termometresi",sourceUrl:"https://dennerle.com/en/products/nano-thermometer",verifiedAt:"2026-08-27"},
  {id:"dennerle-plant-scissor-spring",category:"other",brand:"Dennerle",model:"Plant Scissor Spring",specifications:"Paslanmaz çelik, yaylı hassas bitki budama makası",sourceUrl:"https://dennerle.com/en/products/plant-scissor-spring",verifiedAt:"2026-08-27"},
  {id:"dennerle-nano-feeding-tongs",category:"other",brand:"Dennerle",model:"Nano Feeding Tongs",specifications:"Yem yapraklarını akvaryum içinde sabitlemek ve kalıntıları çıkarmak için maşa",sourceUrl:"https://dennerle.com/en/products/nano-futterzange",verifiedAt:"2026-08-27"},
  ...(["Small","Large"] as const).map(size=>({id:`dennerle-fish-net-${size.toLowerCase()}`,category:"other" as const,brand:"Dennerle",model:`Fish Net ${size}`,specifications:`${size==="Small"?"Küçük":"Büyük"} boy akvaryum kepçesi`,sourceUrl:"https://dennerle.com/en/products/fish-net",verifiedAt:"2026-08-27"})),
  {id:"dennerle-shake-and-flow",category:"other",brand:"Dennerle",model:"Shake and Flow",specifications:"Eloksallı alüminyum pompa başlıklı, 1,70 m hortumlu su değişim sifonu",sourceUrl:"https://dennerle.com/en/products/shake-and-flow",verifiedAt:"2026-08-27"},
  {id:"dennerle-alginator",category:"other",brand:"Dennerle",model:"Alginator",specifications:"Yuvarlatılmış camlarda kullanılabilen, 2,5 kg tutuş güçlü neodimyum mıknatıslı cam temizleyici",sourceUrl:"https://dennerle.com/en/products/alginator",verifiedAt:"2026-08-27"},
  {id:"dennerle-gravel-cleaner",category:"other",brand:"Dennerle",model:"Mulmsauger",specifications:"50 cm emiş borulu ve 180 cm hortumlu taban temizleme sifonu",sourceUrl:"https://dennerle.com/en/products/mulmsauger",verifiedAt:"2026-08-27"},
  {id:"dennerle-cleanator",category:"other",brand:"Dennerle",model:"Cleanator",specifications:"Paslanmaz çelik yün ve sünger yüzeyli çift taraflı akvaryum cam temizleyicisi",sourceUrl:"https://dennerle.com/en/products/cleanator",verifiedAt:"2026-08-27"},
  {id:"dennerle-nano-gravel-cleaner",category:"other",brand:"Dennerle",model:"Nano Mulmsauger",specifications:"Valf pompalı, hortum tutuculu ve debi ayarlı nano taban temizleme sifonu",sourceUrl:"https://dennerle.com/en/products/nano-mulmsauger",verifiedAt:"2026-08-27"},
  {id:"dennerle-snail-catcher",category:"other",brand:"Dennerle",model:"Snail Catcher",specifications:"Yaklaşık 6 mm'ye kadar küçük salyangozları camdan mekanik olarak toplayan araç",sourceUrl:"https://dennerle.com/en/products/snail-catcher",verifiedAt:"2026-08-27"},
  {id:"dennerle-scapers-tools-set",category:"other",brand:"Dennerle",model:"Scaper's Tools Set",specifications:"Paslanmaz çelik aquascaping makası ve cımbızlarından oluşan bakım seti",sourceUrl:"https://dennerle.com/en/products/scapers-tools-set",verifiedAt:"2026-08-27"},
  ...(["Straight","Curved"] as const).map(shape=>({id:`dennerle-plant-tweezer-${shape.toLowerCase()}`,category:"other" as const,brand:"Dennerle",model:`Plant Tweezer ${shape}`,specifications:`${shape==="Straight"?"Düz":"Eğri"} uçlu paslanmaz çelik bitki cımbızı`,sourceUrl:"https://dennerle.com/en/products/plant-tweezer",verifiedAt:"2026-08-27"})),
  {id:"dennerle-plant-scissor-curved",category:"other",brand:"Dennerle",model:"Plant Scissor Curved",specifications:"Zor ulaşılan bölgeler için eğri uçlu paslanmaz çelik bitki makası",sourceUrl:"https://dennerle.com/en/products/plant-scissor-curved",verifiedAt:"2026-08-27"},
  {id:"dennerle-aquarium-care-set",category:"other",brand:"Dennerle",model:"Aquarium Care Set",specifications:"Paslanmaz çelik bitki makası ve cımbızı içeren akvaryum bakım seti",sourceUrl:"https://dennerle.com/en/products/aquarium-care-set",verifiedAt:"2026-08-27"},
  ...(["small","large"] as const).map(size=>({id:`dennerle-shrimp-net-${size}`,category:"other" as const,brand:"Dennerle",model:`Shrimp Net ${size==="small"?"Small":"Large"}`,specifications:`24–62 cm uzayabilen, beyaz ve siyah seçenekli ${size==="small"?"küçük":"büyük"} karides kepçesi`,sourceUrl:`https://dennerle.com/en/products/shrimp-netz-${size==="small"?"klein":"gross"}`,verifiedAt:"2026-08-27"})),
  {id:"dennerle-corner-filter-module-40-60",category:"other",brand:"Dennerle",model:"Corner Filter Module 40/60",specifications:"Corner Filter 40/60 için ek filtre modülü",sourceUrl:"https://dennerle.com/en/products/corner-filter-modul",verifiedAt:"2026-08-27"},
  {id:"dennerle-corner-filter-extension-40-60",category:"other",brand:"Dennerle",model:"Corner Filter Extension 40/60",specifications:"Corner Filter 40/60 için uzatma modülü",sourceUrl:"https://dennerle.com/en/products/corner-filter-extension-40-60",verifiedAt:"2026-08-27"},
  {id:"dennerle-corner-filter-baby-protect-40-60",category:"other",brand:"Dennerle",model:"Corner Filter Baby Protect 40/60",specifications:"Corner Filter 40/60 için yavru ve karides emiş koruyucusu",sourceUrl:"https://dennerle.com/en/products/corner-filter-baby-protect-40-60",verifiedAt:"2026-08-27"},
  {id:"dennerle-corner-filter-baby-protect-100",category:"other",brand:"Dennerle",model:"Corner Filter Baby Protect 100",specifications:"Corner Filter 100 için yavru ve karides emiş koruyucusu",sourceUrl:"https://dennerle.com/en/products/corner-filter-baby-protect-100",verifiedAt:"2026-08-27"},
  {id:"dennerle-corner-filter-accessory-set-40-60",category:"other",brand:"Dennerle",model:"Corner Filter Accessory Set 40/60",specifications:"Corner Filter 40/60 için resmî aksesuar seti",sourceUrl:"https://dennerle.com/en/products/zubehorset-corner-filter-40-60",verifiedAt:"2026-08-27"},
];

const ferplastFilterSource = "https://www.ferplast.com/products/bluextreme-700";
const ferplastFilters: EquipmentProfile[] = [
  [700,700,12,150], [1100,1100,16,300], [1500,1500,32,500],
].map(([model,ratedFlowLph,powerW,recommendedMaxL]) => ({
  id:`ferplast-bluextreme-${model}`, category:"filter", brand:"Ferplast", model:`Bluextreme ${model}`,
  specifications:`Dış filtre · ${ratedFlowLph} L/saat · ${powerW} W`, ratedFlowLph, powerW, recommendedMaxL,
  adjustableFlow:true, sourceUrl:ferplastFilterSource, verifiedAt:model === 1500 ? "2026-11-11" : verifiedAt,
}));
ferplastFilters.push(
  ...([[250,800,12],[350,1100,16],[450,1300,22]] as const).map(([model,flow,power])=>({id:`ferplast-professional-2-${model}`,category:"filter" as const,brand:"Ferplast",model:`Professional 2.0 ${model}`,specifications:`Dört aşamalı dış filtre · ${flow} L/saat · en çok ${power} W · entegre CO₂ difüzörü`,ratedFlowLph:flow,powerW:power,recommendedMaxL:model,sourceUrl:"https://www.ferplast.com/products/filter-professional-2-0-250-eu",verifiedAt})),
  {id:"ferplast-prime-10",category:"filter",brand:"Ferplast",model:"Prime 10",specifications:"Dış filtre · 580 L/saat · 9 W · 80–150 L",ratedFlowLph:580,powerW:9,recommendedMinL:80,recommendedMaxL:150,sourceUrl:"https://www.ferplast.com/products/prime-10-eu",verifiedAt},
  {id:"ferplast-prime-20",category:"filter",brand:"Ferplast",model:"Prime 20",specifications:"Dış filtre · 1000 L/saat · 21 W · 100–250 L",ratedFlowLph:1000,powerW:21,recommendedMinL:100,recommendedMaxL:250,sourceUrl:"https://www.ferplast.com/products/prime-10-eu",verifiedAt},
  {id:"ferplast-prime-30",category:"filter",brand:"Ferplast",model:"Prime 30",specifications:"Dış filtre · 1320 L/saat · 25 W · 200–450 L",ratedFlowLph:1320,powerW:25,recommendedMinL:200,recommendedMaxL:450,sourceUrl:"https://www.ferplast.com/products/prime-10-eu",verifiedAt},
  {id:"ferplast-bravo-200",category:"filter",brand:"Ferplast",model:"Bravo 200",specifications:"Askı filtre · 750 L/saat · 8 W · 60–120 L",ratedFlowLph:750,powerW:8,recommendedMinL:60,recommendedMaxL:120,adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/bravo-200-eu",verifiedAt},
  {id:"ferplast-bravo-300",category:"filter",brand:"Ferplast",model:"Bravo 300",specifications:"Askı filtre · 1050 L/saat · 8 W · 100–200 L",ratedFlowLph:1050,powerW:8,recommendedMinL:100,recommendedMaxL:200,adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/bravo-200-eu",verifiedAt},
  {id:"ferplast-blumodular-1",category:"filter",brand:"Ferplast",model:"Blumodular 1",specifications:"Modüler iç filtre · 900 L/saat · 12 W",ratedFlowLph:900,powerW:12,adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/blumodular-1",verifiedAt},
  {id:"ferplast-blumodular-2",category:"filter",brand:"Ferplast",model:"Blumodular 2",specifications:"İki modüllü iç filtre · 900 L/saat · 12 W",ratedFlowLph:900,powerW:12,adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/blumodular-1",verifiedAt},
  {id:"ferplast-blumodular-3",category:"filter",brand:"Ferplast",model:"Blumodular 3",specifications:"Üç modüllü iç filtre · 1200 L/saat",ratedFlowLph:1200,adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/blumodular-1",verifiedAt},
  {id:"ferplast-bluwave-01",category:"filter",brand:"Ferplast",model:"Bluwave 01",specifications:"İç filtre · 500 L/saat · 70 litreye kadar",ratedFlowLph:500,recommendedMaxL:70,sourceUrl:"https://www.ferplast.com/collections/all/bluwave",verifiedAt},
  {id:"ferplast-bluwave-01-bioflo",category:"filter",brand:"Ferplast",model:"Bluwave 01 Bioflo",specifications:"Aerobik iç filtre · 500 L/saat",ratedFlowLph:500,sourceUrl:"https://www.ferplast.com/collections/all/bluwave",verifiedAt},
  {id:"ferplast-bluwave-03",category:"filter",brand:"Ferplast",model:"Bluwave 03",specifications:"Üç aşamalı iç filtre · 500 L/saat · 4,5 W · 150 litreye kadar",ratedFlowLph:500,powerW:4.5,recommendedMaxL:150,sourceUrl:"https://www.ferplast.com/products/bluwave-03",verifiedAt},
  {id:"ferplast-bluwave-05",category:"filter",brand:"Ferplast",model:"Bluwave 05",specifications:"Üç aşamalı iç filtre · 500 L/saat · 4,5 W · 150 litreye kadar",ratedFlowLph:500,powerW:4.5,recommendedMaxL:150,sourceUrl:"https://www.ferplast.com/products/bluwave-05",verifiedAt},
  {id:"ferplast-bluwave-07",category:"filter",brand:"Ferplast",model:"Bluwave 07",specifications:"Üç aşamalı iç filtre · 900 L/saat · 13 W · 300 litreye kadar",ratedFlowLph:900,powerW:13,recommendedMaxL:300,sourceUrl:"https://www.ferplast.com/products/bluwave-07",verifiedAt},
  {id:"ferplast-pico-filter",category:"filter",brand:"Ferplast",model:"Pico Filter",specifications:"Ayarlanabilir mini iç filtre · 350 L/saat · 6,5 W · 30 litreye kadar",ratedFlowLph:350,powerW:6.5,recommendedMaxL:30,adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/pico-filter-eu",verifiedAt:"2026-11-11"},
  {id:"ferplast-pico-pro",category:"filter",brand:"Ferplast",model:"Pico Pro",specifications:"Üç aşamalı iç filtre · 300 L/saat · 4,5 W · 45 litreye kadar",ratedFlowLph:300,powerW:4.5,recommendedMaxL:45,adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/pico-pro-eu",verifiedAt},
  ...([[50,170,4,20,50],[90,450,5,40,90],[150,650,10,80,150],[200,800,11,120,200],[300,900,12,200,500]] as const).map(([model,flow,power,minL,maxL])=>({id:`ferplast-crystal-${model}`,category:"filter" as const,brand:"Ferplast",model:`Crystal ${model}`,specifications:`İki aşamalı iç filtre · ${flow} L/saat · ${power} W`,ratedFlowLph:flow,powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:"https://www.ferplast.com/products/crystal-50-eu",verifiedAt:model === 200 ? "2026-11-11" : verifiedAt})),
);

const ferplastHeaterSource = "https://www.ferplast.com/products/bluclima-8299";
const ferplastHeaters: EquipmentProfile[] = [50,75,100,150,200,300].map(powerW => ({
  id:`ferplast-bluclima-${powerW}`, category:"heater", brand:"Ferplast", model:`Bluclima ${powerW}`,
  specifications:`Ayarlanabilir dalgıç ısıtıcı · ${powerW} W`, powerW, sourceUrl:ferplastHeaterSource, verifiedAt,
}));
ferplastHeaters.push(
  ...([[25,10,25],[50,20,50],[100,50,100],[150,90,150],[200,100,200],[300,200,300]] as const).map(([power,minL,maxL])=>({id:`ferplast-theo-${power}`,category:"heater" as const,brand:"Ferplast",model:`Theo ${power} W`,specifications:`PTC korumalı ayarlanabilir dalgıç ısıtıcı · ${power} W · ${minL}–${maxL} L`,powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:"https://www.ferplast.com/products/theo-25-eu",verifiedAt})),
  {id:"ferplast-eth-200-12",category:"heater",brand:"Ferplast",model:"ETH 200 — 12 mm",specifications:"Dış filtre hattı ısıtıcısı · 200 W · 12 mm · 100–200 L",powerW:200,recommendedMinL:100,recommendedMaxL:200,sourceUrl:"https://www.ferplast.com/products/eth-200-12-mm-eu",verifiedAt},
  {id:"ferplast-eth-200-16",category:"heater",brand:"Ferplast",model:"ETH 200 — 16 mm",specifications:"Dış filtre hattı ısıtıcısı · 200 W · 16 mm · 100–200 L",powerW:200,recommendedMinL:100,recommendedMaxL:200,sourceUrl:"https://www.ferplast.com/products/eth-200-12-mm-eu",verifiedAt},
  {id:"ferplast-eth-300-16",category:"heater",brand:"Ferplast",model:"ETH 300 — 16 mm",specifications:"Dış filtre hattı ısıtıcısı · 300 W · 16 mm · 200–300 L",powerW:300,recommendedMinL:200,recommendedMaxL:300,sourceUrl:"https://www.ferplast.com/products/eth-200-12-mm-eu",verifiedAt},
  {id:"ferplast-fixheat-25",category:"heater",brand:"Ferplast",model:"Fixheat 25 W",specifications:"26 °C sabit sıcaklıklı kompakt ısıtıcı · 25 W · 30 litreye kadar",powerW:25,recommendedMaxL:30,sourceUrl:"https://www.ferplast.com/products/fixheat-25-eu",verifiedAt},
  ...([[15,25,40],[25,40,65],[50,60,125],[75,120,200],[100,160,250]] as const).map(([power,minL,maxL])=>({id:`ferplast-hydrokable-${power}`,category:"heater" as const,brand:"Ferplast",model:`Hydrokable ${power} W`,specifications:`Taban ısıtma kablosu · ${power} W · ${minL}–${maxL} L`,powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:"https://www.ferplast.com/products/hydrokable-15-eu",verifiedAt})),
);

const ferplastCurrentEquipment: EquipmentProfile[] = [
  {id:"ferplast-hydroset",category:"other",brand:"Ferplast",model:"HYDROSET",specifications:"Akvaryum ve teraryumlar için yüksek hassasiyetli elektronik termostat",sourceUrl:"https://www.ferplast.com/products/hydroset-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-module-blumodular",category:"other",brand:"Ferplast",model:"MODULE BLUMODULAR",specifications:"Blumodular iç filtreler için ek filtre modülü",sourceUrl:"https://www.ferplast.com/products/module-blumodular",verifiedAt:"2026-08-27"},
  {id:"ferplast-chef-pro",category:"other",brand:"Ferplast",model:"CHEF PRO",specifications:"Pul ve granül yemler için günde üç öğüne kadar programlanabilen pilli otomatik yemleyici",sourceUrl:"https://www.ferplast.com/products/chef-pro",verifiedAt:"2026-08-27"},
  {id:"ferplast-ekomixo",category:"other",brand:"Ferplast",model:"EKOMIXO",specifications:"Yaklaşık 90 ml hazneli, 10 porsiyon ayarlı pilli otomatik yemleyici",sourceUrl:"https://www.ferplast.com/products/ekomixo",verifiedAt:"2026-08-27"},
  {id:"ferplast-mixo",category:"other",brand:"Ferplast",model:"MIXO",specifications:"Yaklaşık 90 ml hazneli, 10 porsiyon ayarlı dijital otomatik yemleyici",sourceUrl:"https://www.ferplast.com/products/mixo",verifiedAt:"2026-08-27"},
  {id:"ferplast-smart-wave",category:"other",brand:"Ferplast",model:"SMART WAVE",specifications:"Uyumlu sirkülasyon pompaları için iki akış ve iki yemleme programlı kontrol cihazı",sourceUrl:"https://www.ferplast.com/products/smart-wave-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-smart-level",category:"other",brand:"Ferplast",model:"SMART LEVEL",specifications:"Tatlı ve deniz akvaryumu ile sump sistemleri için elektronik su seviyesi kontrol cihazı",sourceUrl:"https://www.ferplast.com/products/smart-level-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-flo",category:"other",brand:"Ferplast",model:"FLO",specifications:"Pompa veya filtre çıkışına takılan döner su yönlendirici",sourceUrl:"https://www.ferplast.com/products/flo-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-bioflo",category:"other",brand:"Ferplast",model:"BIOFLO",specifications:"Mevcut filtre akışıyla çalışan, bağımsız pompası olmayan pasif aerobik döner filtre · 200 litreye kadar",recommendedMaxL:200,sourceUrl:"https://www.ferplast.com/products/bioflo-medium",verifiedAt:"2026-08-27"},
  {id:"ferplast-bubble-show",category:"other",brand:"Ferplast",model:"BUBBLE SHOW",specifications:"Akvaryum içinde oksijenlenmeye ve dekoratif kabarcık akışına yardımcı aeratör",sourceUrl:"https://www.ferplast.com/products/bubble-show-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-kit-volcano-show",category:"other",brand:"Ferplast",model:"KIT BOX VOLCANO SHOW",specifications:"Volkan dekoru, düşük voltajlı LED Show ve Bubble Show aeratörlü set",sourceUrl:"https://www.ferplast.com/products/kit-box-vulcano-show-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-kit-crystal-show",category:"other",brand:"Ferplast",model:"KIT BOX CRYSTAL SHOW",specifications:"Kristal dekoru, düşük voltajlı LED Show ve Bubble Show aeratörlü set",sourceUrl:"https://www.ferplast.com/products/kit-box-crystal-show-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-kit-stump-show",category:"other",brand:"Ferplast",model:"KIT BOX STUMP SHOW",specifications:"Kütük dekoru, düşük voltajlı LED Show ve Bubble Show aeratörlü set",sourceUrl:"https://www.ferplast.com/products/kit-box-stump-show-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-slim-skim-nano",category:"other",brand:"Ferplast",model:"SLIM SKIM NANO",specifications:"Nano ve mini resif akvaryumları için iç protein skimmer · 140 litreye kadar",recommendedMaxL:140,sourceUrl:"https://www.ferplast.com/products/slim-skim-nano-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-pico-skim",category:"other",brand:"Ferplast",model:"PICO SKIM",specifications:"Yüzeydeki yağ tabakasını ve yüzen kalıntıları toplayan dalgıç skimmer · 30 litreye kadar",recommendedMaxL:30,sourceUrl:"https://www.ferplast.com/products/pico-skim-eu",verifiedAt:"2026-08-27"},
  {id:"ferplast-pico-evomag",category:"other",brand:"Ferplast",model:"PICO EVOMAG 650",specifications:"Küre mafsallı, akış yönü ve debisi ayarlanabilen sirkülasyon pompası",sourceUrl:"https://www.ferplast.com/products/pico-evomag-650-eu",verifiedAt:"2026-08-27"},
  ...([[50,50,2,120],[100,100,3,150],[200,200,4,150],[400,400,5,200]] as const).map(([model,ratedFlowLph,powerW,pressureMbar])=>({
    id:`ferplast-airfizz-${model}`,category:"air_pump" as const,brand:"Ferplast",model:`AIRFIZZ ${model}`,
    specifications:`Ayarlanabilir sessiz hava motoru · ${model<=100?`${ratedFlowLph} L/saat, tek çıkış`:`${ratedFlowLph/2} L/saat × 2 çıkış (toplam ${ratedFlowLph} L/saat)`} · ${powerW} W · ${pressureMbar} mbar`,
    ratedFlowLph,powerW,adjustableFlow:true,
    sourceUrl:"https://www.ferplast.com/products/airfizz-50",verifiedAt:"2026-08-29",
  })),
  ...([250,400,600,750,1000,1150] as const).map(model=>({
    id:`ferplast-pico-pump-${model}`,category:"other" as const,brand:"Ferplast",model:`PICO ${model}`,
    specifications:"Tatlı/deniz akvaryumu ve aquaterraryumlar için ayarlanabilir dalgıç santrifüj pompa",
    adjustableFlow:true,sourceUrl:model===600?"https://www.ferplast.com/products/pico-600-eu":model<600?"https://www.ferplast.com/products/pico-250-eu":"https://www.ferplast.com/products/pico-750-eu",verifiedAt:"2026-08-27",
  })),
  {id:"ferplast-pico-600-115",category:"other",brand:"Ferplast",model:"PICO 600.115",specifications:"Tatlı/deniz akvaryumu ve aquaterraryumlar için ayarlanabilir dalgıç santrifüj pompa · 600 L/saat · 115 cm basma yüksekliği · 7 W",adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/pico-600-115-eu",verifiedAt:"2026-08-27"},
  ...([900,1200] as const).map(model=>({
    id:`ferplast-blupower-${model}`,category:"other" as const,brand:"Ferplast",model:`BLUPOWER ${model}`,
    specifications:"Tatlı ve deniz akvaryumları için ayarlanabilir dalgıç santrifüj pompa",
    adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/blupower-9215",verifiedAt:"2026-08-27",
  })),
  ...([700,1200,2800] as const).map(model=>({
    id:`ferplast-seltz-l-${model}`,category:"other" as const,brand:"Ferplast",model:`SELTZ L ${model}`,
    specifications:"Biyolojik ve ıslak-kuru filtrelerle su dolaşımı için ayarlanabilir çok amaçlı pompa",
    adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/seltz-l-700-eu",verifiedAt:"2026-08-27",
  })),
  ...([2000,3000,4000] as const).map(model=>({
    id:`ferplast-seltz-d-dc-${model}`,category:"other" as const,brand:"Ferplast",model:`SELTZ D DC ${model}`,
    specifications:"Elektronik kontrolcülü, su içinde veya hat üzerinde kullanılabilen çok amaçlı DC pompa",
    adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/seltz-d-2000-dc-eu",verifiedAt:"2026-08-27",
  })),
  ...([6000,9000,12000] as const).map(model=>({
    id:`ferplast-seltz-d-ac-${model}`,category:"other" as const,brand:"Ferplast",model:`SELTZ D AC ${model}`,
    specifications:"Altı kademeli elektronik kontrolcülü, kuru çalışma korumalı çok amaçlı AC pompa",
    adjustableFlow:true,sourceUrl:"https://www.ferplast.com/products/seltz-d-6000-ac-eu",verifiedAt:"2026-08-27",
  })),
  ...([900,1600,2200] as const).map(model=>({
    id:`ferplast-koralia-nano-${model}`,category:"other" as const,brand:"Ferplast",model:`KORALIA NANO ${model}`,
    specifications:"Tatlı veya deniz akvaryumları için mıknatıslı sirkülasyon/dalga pompası",
    sourceUrl:"https://www.ferplast.com/products/koralia-nano-900-eu",verifiedAt:"2026-08-27",
  })),
  ...([3200,4400,5600] as const).map(model=>({
    id:`ferplast-koralia-evo-${model}`,category:"other" as const,brand:"Ferplast",model:`KORALIA EVO ${model}`,
    specifications:"Tatlı veya deniz akvaryumları için kontrolcü uyumlu sirkülasyon/dalga pompası",
    sourceUrl:"https://www.ferplast.com/products/koralia-evo-3200-eu",verifiedAt:"2026-08-27",
  })),
  ...([5000,7000,9000] as const).map(model=>({
    id:`ferplast-koralia-g3-${model}`,category:"other" as const,brand:"Ferplast",model:`KORALIA G3 ${model}`,
    specifications:"Resif ve tatlı su akvaryumları için çift mıknatıs destekli sirkülasyon/dalga pompası",
    sourceUrl:"https://www.ferplast.com/products/koralia-g3-5000-eu",verifiedAt:"2026-08-27",
  })),
  ...(["S","M"] as const).map(model=>({
    id:`ferplast-koralia-wifi-${model.toLowerCase()}`,category:"other" as const,brand:"Ferplast",model:`KORALIA WI-FI ${model}`,
    specifications:"Uygulama ve Wi-Fi kontrollü tatlı/deniz akvaryumu sirkülasyon pompası",
    sourceUrl:"https://www.ferplast.com/products/koralia-wi-fi-s-eu",verifiedAt:"2026-08-27",
  })),
  ...([250,550] as const).map(model=>({
    id:`ferplast-bluskimmer-${model}`,category:"other" as const,brand:"Ferplast",model:`BLUSKIMMER ${model}`,
    specifications:`Dahili pompalı deniz akvaryumu protein skimmeri · ${model} litreye kadar`,recommendedMaxL:model,
    sourceUrl:"https://www.ferplast.com/products/bluskimmer-250-eu",verifiedAt:"2026-08-27",
  })),
  ...([600,800,1000] as const).flatMap(model=>([
    {id:`ferplast-e-skim-dc-${model}`,category:"other" as const,brand:"Ferplast",model:`E-SKIM DC ${model}`,specifications:"Elektronik kontrollü pompalı protein skimmer",sourceUrl:"https://www.ferplast.com/products/e-skim-600-dc-eu",verifiedAt:"2026-08-27"},
    {id:`ferplast-seltz-d-skim-dc-${model}`,category:"other" as const,brand:"Ferplast",model:`SELTZ D SKIM DC ${model}`,specifications:"Skimmerler için elektronik kontrollü iğne çarklı pompa",sourceUrl:"https://www.ferplast.com/products/seltz-d-600-skim-dc-eu",verifiedAt:"2026-08-27"},
  ])),
];

const boyuSource = "https://www.boyuaquarium.com/En_Pr_d_gci_39_id_39.html";
// Boyu'nun resmî ürün sayfaları; teknik tablolar sayfadaki model görsellerinde (2026-10-07'de okundu).
const boyuOfficial = {
  ef:"https://www.boyuaquarium.com/En_Pr_d_gci_27_id_75.html",
  efu:"https://www.boyuaquarium.com/En_Pr_d_gci_27_id_76.html",
  fef:"https://www.boyuaquarium.com/En_Pr_d_gci_27_id_74.html",
  dgn:"https://www.boyuaquarium.com/En_Pr_d_gci_27_id_72.html",
  dgnCanister:"https://www.boyuaquarium.com/En_Pr_d_gci_27_id_151.html",
  sp:"https://www.boyuaquarium.com/En_Pr_d_gci_27_id_64.html",
  wf:"https://www.boyuaquarium.com/En_Pr_d_gci_27_id_78.html",
  acq:"https://www.boyuaquarium.com/En_Pr_d_gci_56_id_105.html",
};
const boyuOfficialVerifiedAt = "2026-10-07";
const boyuFilters: EquipmentProfile[] = ["EF-25","EF-35","EF-45"].map(model => ({
  id:`boyu-${model.toLowerCase()}`, category:"filter", brand:"Boyu", model,
  specifications:"Çok kademeli dış filtre · model teknik bilgisi doğrulama bekliyor",
  sourceUrl:"https://boyu.com.mx/producto/filtros-canister-boyu-serie-ef-sin-uv/", verifiedAt,
}));
boyuFilters.push(...["EFU-8000A","EFU-10000A","EFU-15000A"].map(model => ({
  id:`boyu-${model.toLowerCase()}`, category:"filter" as const, brand:"Boyu", model,
  specifications:"UV-C sistemli yüksek kapasiteli dış filtre · model teknik bilgisi doğrulama bekliyor",
  sourceUrl:boyuSource, verifiedAt,
})));
boyuFilters.push(
  {id:"boyu-ef-05",category:"filter",brand:"Boyu",model:"EF-05",specifications:"Mini dış filtre · 150 L/saat · 5,5 W",ratedFlowLph:150,powerW:5.5,recommendedMinL:30,recommendedMaxL:60,sourceUrl:"https://atakanpetshop.com/boyu-ef-05-mini-dis-filtre-5-5w-150l-h",verifiedAt},
  {id:"boyu-wf-200",category:"filter",brand:"Boyu",model:"WF-200",specifications:"Ayarlanabilir iç filtre · 370 L/saat · 5 W",ratedFlowLph:370,powerW:5,recommendedMaxL:74,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/boyu-wf-200-ic-filtre-5w-370lh",verifiedAt},
  {id:"boyu-wf-2035",category:"filter",brand:"Boyu",model:"WF-2035",specifications:"Skimmerli askı filtre · 300 L/saat · 4,6 W",ratedFlowLph:300,powerW:4.6,sourceUrl:"https://bettamarketim.com.tr/boyu-wf-2035-selale-filtre-4-6w-300l-s-su-ustu-skimmerli-filtre-emis-singerli-kartuslu-sistem-sessiz",verifiedAt},
  {id:"boyu-wf-2045",category:"filter",brand:"Boyu",model:"WF-2045",specifications:"Askı filtre · 6,5 W · debi mağaza sayfasında çelişkili (500 ve 300 L/saat)",powerW:6.5,recommendedMinL:50,recommendedMaxL:100,sourceUrl:"https://atakanpetshop.com/boyu-wf-2045-selale-filtre-65w-500ls-wf-2045",verifiedAt},
  {id:"boyu-wf-600",category:"filter",brand:"Boyu",model:"WF-600",specifications:"Ayarlanabilir iç filtre · 650 L/saat · 9,5 W",ratedFlowLph:650,powerW:9.5,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/boyu-wf-600-ic-filtre-95w-650ls-wf-600",verifiedAt},
  {id:"boyu-dgn-460a",category:"filter",brand:"Boyu",model:"DGN-460A",specifications:"DC ayarlanabilir dış filtre · 300–1610 L/saat · 30 W",ratedFlowLph:1610,powerW:30,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/boyu-dgn-460a-dis-filtre-30w-1610ls-dgn-460a",verifiedAt:"2026-11-09"},
  {id:"boyu-wf-400",category:"filter",brand:"Boyu",model:"WF-400",specifications:"İç filtre · 400 L/saat · 7 W",ratedFlowLph:400,powerW:7,sourceUrl:"https://atakanpetshop.com/boyu-wf-400-ic-filtre-7w-400lh",verifiedAt:"2026-10-30"},
  {id:"boyu-wf-2055",category:"filter",brand:"Boyu",model:"WF-2055",specifications:"Askı şelale filtre · 720 L/saat · 8,6 W",ratedFlowLph:720,powerW:8.6,sourceUrl:"https://www.boyuaquarium.com/En_Pr_d_gci_27_id_82.html",verifiedAt:"2026-10-30"},
  {id:"boyu-dgn-410a",category:"filter",brand:"Boyu",model:"DGN-410A",specifications:"Dış filtre · 1610 L/saat · 30 W",ratedFlowLph:1610,powerW:30,sourceUrl:"https://atakanpetshop.com/boyu-dgn-410a-dis-filtre-30w-1610ls-dgn-410a",verifiedAt:"2026-10-30"},
  ...["SF-100","SF-101","SF-102","SF-103","SF-104"].map(model=>({id:`boyu-${model.toLowerCase()}`,category:"filter" as const,brand:"Boyu",model,specifications:"Hava motoruyla çalışan ağırlıklı biyolojik sünger üretim filtresi",requiresAirPump:true,sourceUrl:"https://atakanpetshop.com/boyu-sf-103-uretim-filtresi-sf-103",verifiedAt})),
  ...["SF-02","SF-03"].map(model=>({id:`boyu-${model.toLowerCase()}`,category:"filter" as const,brand:"Boyu",model,specifications:"Hava motoruyla çalışan biyolojik sünger üretim filtresi",requiresAirPump:true,sourceUrl:"https://atakanpetshop.com/boyu",verifiedAt})),
);
boyuFilters.push(
  ...["DGN-410","DGN-460","DGN-520"].map(model=>({id:`boyu-${model.toLowerCase()}`,category:"filter" as const,brand:"Boyu",model,specifications:"24 V DC ayarlanabilir dış filtre · 300–1610 L/saat · 4–30 W · 3 W UV-C · 0,5–3 m basma yüksekliği",ratedFlowLph:1610,powerW:30,adjustableFlow:true,integratedUvcW:3,sourceUrl:boyuOfficial.dgn,verifiedAt:boyuOfficialVerifiedAt})),
  {id:"boyu-dgn-520a",category:"filter",brand:"Boyu",model:"DGN-520A",specifications:"Ayarlanabilir dış filtre · 1610 L/saat · 30 W",ratedFlowLph:1610,powerW:30,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/boyu-dgn-520a-dis-filtre-30w-1610ls-dgn-520a",verifiedAt:"2026-08-18"},
  {id:"boyu-dgn-80",category:"filter",brand:"Boyu",model:"DGN-80",specifications:"Çok katmanlı kutu dış filtre · 800 L/saat · 35 W",ratedFlowLph:800,powerW:35,sourceUrl:boyuOfficial.dgnCanister,verifiedAt:boyuOfficialVerifiedAt},
  {id:"boyu-dgn-80a",category:"filter",brand:"Boyu",model:"DGN-80A",specifications:"UV-C'li çok katmanlı kutu dış filtre · 800 L/saat · 35 W + 7 W UV-C",ratedFlowLph:800,powerW:35,integratedUvcW:7,sourceUrl:boyuOfficial.dgnCanister,verifiedAt:boyuOfficialVerifiedAt},
  {id:"boyu-dgn-120",category:"filter",brand:"Boyu",model:"DGN-120",specifications:"DGN serisi dört katmanlı UV donanımlı kutu dış filtre · 1200 L/saat · 55 W",ratedFlowLph:1200,powerW:55,sourceUrl:boyuOfficial.dgnCanister,verifiedAt:boyuOfficialVerifiedAt},
  {id:"boyu-dgn-120a",category:"filter",brand:"Boyu",model:"DGN-120A",specifications:"UV-C'li çok katmanlı kutu dış filtre · 1200 L/saat · 55 W + 13 W UV-C",ratedFlowLph:1200,powerW:55,integratedUvcW:13,sourceUrl:boyuOfficial.dgnCanister,verifiedAt:boyuOfficialVerifiedAt},
  // EF-10/15/20: Boyu'nun resmî tablosu. ABD'de JBJ etiketiyle satılan aynı adlı filtrelerin kılavuzu farklı değer (602/700/799 L/saat, 95/190/285 L) yayımlıyor; o kılavuz Boyu ürünü için kaynak sayılmaz.
  ...[
    {model:"EF-10",flow:300,power:11,min:100,max:300},
    {model:"EF-15",flow:350,power:13,min:150,max:350},
    {model:"EF-20",flow:400,power:15,min:200,max:400},
  ].map(({model,flow,power,min,max})=>({id:`boyu-${model.toLowerCase()}`,category:"filter" as const,brand:"Boyu",model,specifications:`Çok kademeli dış filtre · ${flow} L/saat · ${power} W · ${min}–${max} litre`,ratedFlowLph:flow,powerW:power,recommendedMinL:min,recommendedMaxL:max,sourceUrl:boyuOfficial.ef,verifiedAt:boyuOfficialVerifiedAt})),
  ...[
    {model:"EFU-10",flow:300,power:16,min:100,max:300},
    {model:"EFU-15",flow:350,power:18,min:150,max:350},
    {model:"EFU-20",flow:400,power:20,min:200,max:400},
    {model:"EFU-25",flow:750,power:32,min:250,max:450},
    {model:"EFU-35",flow:950,power:34,min:350,max:550},
    {model:"EFU-45",flow:1100,power:36,min:450,max:650},
  ].map(({model,flow,power,min,max})=>({id:`boyu-${model.toLowerCase()}`,category:"filter" as const,brand:"Boyu",model,specifications:`UV-C sistemli dış filtre · ${flow} L/saat · ${power} W · 5 W UV-C · ${min}–${max} litre`,ratedFlowLph:flow,powerW:power,recommendedMinL:min,recommendedMaxL:max,integratedUvcW:5,sourceUrl:boyuOfficial.efu,verifiedAt:model === "EFU-45" ? "2026-11-09" : boyuOfficialVerifiedAt})),
  // FEF: üretici akvaryum hacmi yayımlamıyor; ikincil kaynakların hacimleri birbirini tutmadığı için yalnız debi kullanılır.
  ...["FEF-230","FEF-230A"].map(model=>({id:`boyu-${model.toLowerCase()}`,category:"filter" as const,brand:"Boyu",model,specifications:"Dış filtre · 800 L/saat · 15 W · 1,2 m azami basma yüksekliği",ratedFlowLph:800,powerW:15,sourceUrl:boyuOfficial.fef,verifiedAt:boyuOfficialVerifiedAt})),
  ...["FEF-280","FEF-280A"].map(model=>({id:`boyu-${model.toLowerCase()}`,category:"filter" as const,brand:"Boyu",model,specifications:"Dış filtre · 1000 L/saat · 18 W · 1,2 m azami basma yüksekliği",ratedFlowLph:1000,powerW:18,sourceUrl:boyuOfficial.fef,verifiedAt:boyuOfficialVerifiedAt})),
  ...["SP-601E","SP-602E","SP-603E","SP-604E","SP-601F","SP-602F","SP-800F","SP-1800B"].map(model=>({id:`boyu-${model.toLowerCase()}`,category:"filter" as const,brand:"Boyu",model,specifications:"Dalgıç iç filtre · debi doğrulanamadı",capacityDataNote:"Boyu bu modeli güncel sitesinde yayımlamıyor. Tek kaynak, aynı listede SP-2500B için üreticiden farklı debi veren bir İspanyol bayi fiyat listesi; ikinci bir güvenilir kaynak bulunamadı. Debi doğrulanamadığı için otomatik hesapta kullanılmaz.",sourceUrl:"https://www.sanisvet.es/photos/PECES-SURTROPIC.pdf",verifiedAt:boyuOfficialVerifiedAt})),
  {id:"boyu-sp-1000c",category:"filter",brand:"Boyu",model:"SP-1000C",specifications:"SP serisi dalgıç iç filtre · 300 L/saat · 8 W · 0,5 m azami basma yüksekliği",ratedFlowLph:300,powerW:8,sourceUrl:boyuOfficial.sp,verifiedAt:boyuOfficialVerifiedAt},
  {id:"boyu-sp-1300c",category:"filter",brand:"Boyu",model:"SP-1300C",specifications:"SP serisi dalgıç iç filtre · 400 L/saat · 9 W · 0,5 m azami basma yüksekliği",ratedFlowLph:400,powerW:9,sourceUrl:"https://www.boyuaquarium.com/En_Pr_d_gci_27_id_64.html",verifiedAt:"2026-09-06"},
  {id:"boyu-sp-2300b",category:"filter",brand:"Boyu",model:"SP-2300B",specifications:"SP serisi dalgıç iç filtre · 300 L/saat · 8 W · 0,5 m azami basma yüksekliği · İspanyol bir distribütörün Boyu kataloğu 1200 L/saat ve 28 W yazıyor; üreticinin güncel değeri kullanılır",ratedFlowLph:300,powerW:8,sourceUrl:boyuOfficial.sp,verifiedAt:boyuOfficialVerifiedAt},
  // SP-2500B: üretici akvaryum hacmi yayımlamıyor; distribütör kataloğundaki 350–500 L tek kaynak olduğu için kullanılmaz.
  {id:"boyu-sp-2500b",category:"filter",brand:"Boyu",model:"SP-2500B",specifications:"SP serisi dalgıç iç filtre · 1400 L/saat · 34 W · 2,0 m azami basma yüksekliği",ratedFlowLph:1400,powerW:34,sourceUrl:boyuOfficial.sp,verifiedAt:boyuOfficialVerifiedAt},
  {id:"boyu-wf-2015",category:"filter",brand:"Boyu",model:"WF-2015",specifications:"Askı şelale filtre · 150 L/saat · 6 W",ratedFlowLph:150,powerW:6,adjustableFlow:true,sourceUrl:boyuOfficial.wf,verifiedAt:boyuOfficialVerifiedAt},
  {id:"boyu-wf-2025",category:"filter",brand:"Boyu",model:"WF-2025",specifications:"Askı şelale filtre · 300 L/saat · 11 W",ratedFlowLph:300,powerW:11,adjustableFlow:true,sourceUrl:boyuOfficial.wf,verifiedAt:boyuOfficialVerifiedAt},
);
const boyuAirAndCo2:EquipmentProfile[]=[
  {id:"boyu-acq-009",category:"air_pump",brand:"Boyu",model:"ACQ-009",specifications:"Elektromanyetik hava kompresörü · 160 L/dakika · 105 W · 0,03 MPa",ratedFlowLph:9600,powerW:105,sourceUrl:boyuOfficial.acq,verifiedAt:boyuOfficialVerifiedAt},
  {id:"boyu-electromagnetic-110",category:"air_pump",brand:"Boyu",model:"Electro Magnetic 110 L/min",specifications:"ACQ-008 elektromanyetik hava kompresörü · 110 L/dakika · 100 W",ratedFlowLph:6600,powerW:100,sourceUrl:"https://atakanpetshop.com/boyu-electro-magnetic-hava-kompresoru-100w-110l-min",verifiedAt:"2026-11-09"},
  {id:"boyu-cjy-1000",category:"air_pump",brand:"Boyu",model:"CJY-1000",specifications:"Tek çıkışlı hava motoru · 1 L/dakika · 1,7 W",ratedFlowLph:60,powerW:1.7,sourceUrl:"https://www.akvaryumexpress.com/cjy-1000-boyu-tek-cikisli-hava-motoru-1l-min-17-w",verifiedAt:"2026-10-30"},
  {id:"boyu-cjy-1500",category:"air_pump",brand:"Boyu",model:"CJY-1500",specifications:"Tek çıkışlı hava motoru · 1,5 L/dakika · 2,2 W",ratedFlowLph:90,powerW:2.2,sourceUrl:"https://www.akvaryumexpress.com/cjy-1500-boyu-tek-cikisli-hava-motoru-15l-min-22-w",verifiedAt:"2026-08-25"},
  {id:"boyu-ses-10",category:"air_pump",brand:"Boyu",model:"SES-10",specifications:"Üretim tipi hava kompresörü · 10 L/dakika (600 L/saat) · 10 W · 0,02 MPa",ratedFlowLph:600,powerW:10,sourceUrl:"https://www.akvaryumexpress.com/ses-10-boyu-hava-kompresoru-10w",verifiedAt:"2026-08-26"},
  {id:"boyu-ses-20",category:"air_pump",brand:"Boyu",model:"SES-20",specifications:"Üretim tipi hava motoru · 20 L/dakika · güç mağaza sayfasında çelişkili (başlık 15 W, teknik tablo 25 W)",ratedFlowLph:1200,sourceUrl:"https://www.akvaryumexpress.com/ses-20-boyu-hava-motoru-20l-min-15w",verifiedAt:"2026-10-30"},
  {id:"boyu-ses-30",category:"air_pump",brand:"Boyu",model:"SES-30",specifications:"Üretim tipi hava motoru · 30 L/dakika · 25 W",ratedFlowLph:1800,powerW:25,sourceUrl:"https://www.akvaryumexpress.com/ses-30-boyu-hava-motoru-30l-min-25w",verifiedAt:"2026-10-30"},
  {id:"boyu-ses-60",category:"air_pump",brand:"Boyu",model:"SES-60",specifications:"Üretim tipi hava motoru · 60 L/dakika · 35 W",ratedFlowLph:3600,powerW:35,sourceUrl:"https://www.akvaryumexpress.com/ses-60-boyu-hava-motoru-60l-min-35w",verifiedAt:"2026-10-30"},
  {id:"boyu-xfp-1000",category:"other",brand:"Boyu",model:"XFP-1000",specifications:"Sump/devirdaim pompası · 1000 L/saat · 15 W · 1,45 m basma yüksekliği · 12 mm çıkış",ratedFlowLph:1000,powerW:15,sourceUrl:"https://www.akvaryumexpress.com/xfp-1000-boyu-sump-motoru-15w-1000l-h",verifiedAt:"2026-08-25"},
  {id:"boyu-xfp-1500",category:"other",brand:"Boyu",model:"XFP-1500",specifications:"Sump/devirdaim pompası · 1500 L/saat · 23 W",ratedFlowLph:1500,powerW:23,sourceUrl:"https://www.akvaryumexpress.com/boyu/sayfa/4",verifiedAt:"2026-08-25"},
  ...["CO-100","CO-150","CO-170"].map(model=>({id:`boyu-${model.toLowerCase()}`,category:"co2" as const,brand:"Boyu",model,specifications:"Bitkili akvaryum için cam CO₂ difüzörü",sourceUrl:"https://atakanpetshop.com/boyu",verifiedAt})),
];
boyuAirAndCo2.push(
  ...([50,100,150,200,250,300] as const).map(powerW=>({id:`boyu-ht-6${powerW}`,category:"heater" as const,brand:"Boyu",model:`HT-6${powerW}`,specifications:`Termostatlı dalgıç ısıtıcı · ${powerW} W`,powerW,sourceUrl:"https://www.boyuaquarium.com/En_Pr_d_gci_57_id_162.html",verifiedAt:"2026-10-30"})),
  ...([50,100,150,200,250,300] as const).map(powerW=>({id:`boyu-dr-${powerW}`,category:"heater" as const,brand:"Boyu",model:`DR-${powerW}`,specifications:`Ayarlanabilir cam akvaryum ısıtıcısı · ${powerW} W`,powerW,sourceUrl:"https://www.boyuaquarium.com/En_Pr_d_gci_57_id_163.html",verifiedAt:"2026-10-30"})),
  ...([100,150,200,250,300] as const).map(powerW=>({id:`boyu-tr-${powerW}a`,category:"heater" as const,brand:"Boyu",model:`TR-${powerW}A`,specifications:`Titanyum akvaryum ısıtıcısı · ${powerW} W`,powerW,sourceUrl:"https://www.boyuaquarium.com/En_Pr_d_gci_57_id_109.html",verifiedAt:"2026-10-30"})),
  ...([100,150,200,250,300] as const).map(powerW=>({id:`boyu-gr-${powerW}`,category:"heater" as const,brand:"Boyu",model:`GR-${powerW}`,specifications:`Termostatlı akvaryum ısıtıcısı · ${powerW} W`,powerW,sourceUrl:"https://www.boyuaquarium.com/En_Pr_d_gci_57_id_108.html",verifiedAt:"2026-10-30"})),
);
const boyuEfVerified:Record<string,Partial<EquipmentProfile>>={
  "EF-25":{specifications:"Çok kademeli dış filtre · 750 L/saat · 22 W · 250–450 litre",ratedFlowLph:750,powerW:22,recommendedMinL:250,recommendedMaxL:450,sourceUrl:boyuOfficial.ef,verifiedAt:boyuOfficialVerifiedAt},
  "EF-35":{specifications:"Çok kademeli dış filtre · 950 L/saat · 24 W · 350–550 litre",ratedFlowLph:950,powerW:24,recommendedMinL:350,recommendedMaxL:550,sourceUrl:boyuOfficial.ef,verifiedAt:boyuOfficialVerifiedAt},
  "EF-45":{specifications:"Çok kademeli dış filtre · 1100 L/saat · 26 W · 450–650 litre",ratedFlowLph:1100,powerW:26,recommendedMinL:450,recommendedMaxL:650,sourceUrl:boyuOfficial.ef,verifiedAt:boyuOfficialVerifiedAt},
  // Havuz filtrelerinin A sürümleri: Boyu'nun bahçe filtresi sayfası bu modelleri adıyla listeliyor ama teknik tabloda yalnız A olmayan EFU-8000/10000/15000 değerlerini veriyor.
  ...Object.fromEntries(["EFU-8000A","EFU-10000A","EFU-15000A"].map(model=>[model,{
    specifications:"Pompası ayrıca kullanılan UV-C'li basınçlı havuz filtresi · A sürümünün teknik değerleri doğrulanamadı",
    capacityDataNote:"Üretici A sürümünün değerlerini yayımlamıyor; ikincil kaynaklardaki havuz hacimleri birbiriyle çelişiyor (ör. EFU-10000A için 1000–5000 L ve 6000–10000 L). Otomatik hesapta kullanılmaz.",
    sourceUrl:boyuSource,verifiedAt:boyuOfficialVerifiedAt,
  }])),
};
for(const item of boyuFilters){Object.assign(item,boyuEfVerified[item.model]??{});}

const xinyouSource = "https://www.csl-fish.com.my/XINYOU";
const xinyouFilters: EquipmentProfile[] = [
  ["XY-168",30], ["XY-2835",40], ["XY-180",50], ["XY-2836",80], ["XY-2810",100],
  ["XY-2901",120], ["XY-280",100], ["XY-380",200], ["XY-2811",220], ["XY-2902",220],
  ["XY-2812",250], ["XY-2813",380],
].map(([model,maxL]) => ({
  id:`xinyou-${String(model).toLowerCase()}`, category:"filter", brand:"Xinyou", model:String(model),
  specifications:`Hava ile çalışan biyolojik sünger filtre · ${maxL} litreye kadar`, recommendedMaxL:Number(maxL), requiresAirPump:true,
  sourceUrl:xinyouSource, verifiedAt,
}));
xinyouFilters.push({
  id:"xinyou-xy-2010",
  category:"filter",
  brand:"Xinyou",
  model:"XY-2010",
  specifications:"İki katlı, filtre malzemeli köşe üretim filtresi · motorsuzdur ve hava motoruyla çalışır · 7,5 × 10,5 × 27,5 cm",
  requiresAirPump:true,
  sourceUrl:"https://www.akvaryumexpress.com/xy-2010-plastik-kose-ic-filtre-ici-dolu",
  verifiedAt:"2026-08-25",
});

const adaFilterSource = "https://www.adana.co.jp/jp/contents/products/na_filter/detail01.html";
const adaFilters: EquipmentProfile[] = [
  // 2026-11-10 veri testi (docs/DATA_SOURCES.md, şebeke değeri): ES-600/900/1200/2400'de kaynak 50 ve 60 Hz için ayrı değer veriyor;
  // Türkiye şebekesinin 50 Hz değeri alındı (5,5 / 11 / 16 / 27 L/dakika; 13 / 13 / 26 / 40 W). ES-150 Ver.2 ve ES-300 Ver.2'nin
  // 12 V DC pompası tek değer veriyor ("50/60Hz(共用)"); frekans etiketi yok.
  ["ES-150 Ver.2",210,3,30,45,""], ["ES-300 Ver.2",360,6,45,60,""], ["ES-600",330,13,60,60,50],
  ["ES-900",660,13,90,90,50], ["ES-1200",960,26,120,120,50], ["ES-2400",1620,40,150,180,50],
].map(([model,flow,power,minLength,maxLength,hz]) => ({
  id:`ada-super-jet-${String(model).toLowerCase().replace(/[^a-z0-9]+/g,"-")}`, category:"filter", brand:"ADA",
  model:`Super Jet Filter ${model}`, specifications:`Paslanmaz çelik dış filtre · ${flow} L/saat · ${power} W${hz ? ` (${hz} Hz)` : ""}`,
  ratedFlowLph:Number(flow), powerW:Number(power), recommendedTankLengthCm:[Number(minLength),Number(maxLength)] as [number,number],
  // verifiedAt: veri testinde üretici sayfası 2026-11-09'da açılarak okundu.
  sourceUrl:adaFilterSource, verifiedAt:"2026-11-09",
}));

const adaCo2Source = "https://www.adana.co.jp/en/contents/products/na_co2/detail04.html";
const adaCo2: EquipmentProfile[] = [
  { id:"ada-co2-advanced-forest", category:"co2", brand:"ADA", model:"CO₂ Advanced System – Forest", specifications:"60 cm ve daha küçük akvaryumlar için kartuşlu tam CO₂ seti" },
  { id:"ada-co2-system-74-ya-v2", category:"co2", brand:"ADA", model:"CO₂ System 74-YA/Ver.2", specifications:"Küçük kartuş tipi CO₂ regülatörü" },
  { id:"ada-co2-system-74-sa", category:"co2", brand:"ADA", model:"CO₂ System 74-SA", specifications:"0–0,35 MPa ayarlanabilir yüksek sınıf kartuş regülatörü" },
  { id:"ada-co2-system-74-da", category:"co2", brand:"ADA", model:"CO₂ System 74-DA", specifications:"Sabit 0,3 MPa çıkışlı kartuş CO₂ sistemi" },
].map((item): EquipmentProfile => ({ ...item, category:"co2", sourceUrl:adaCo2Source, verifiedAt }));

const adaCurrentVerifiedAt = "2026-08-27";
const adaLightingSource = "https://www.adana.co.jp/en/contents/products/na_lighting/detail04.html";
const adaSolarRgbSource = "https://www.adana.co.jp/en/contents/products/na_lighting/detail05.html";
const adaPollenGlassSource = "https://www.adana.co.jp/en/contents/products/na_co2/detail01.html";
const adaCounterSource = "https://www.adana.co.jp/en/contents/products/na_co2/detail02.html";
const adaJointGlassSource = "https://www.adana.co.jp/en/contents/products/na_co2/detail03.html";
const adaLargeCo2Source = "https://www.adana.co.jp/en/contents/products/na_co2/detail05.html";
const adaControlSource = "https://www.adana.co.jp/en/contents/products/na_co2/detail06.html";
const adaVuppaSource = "https://www.adana.co.jp/en/contents/products/na_filter/detail02.html";
const adaScissorsSource = "https://www.adana.co.jp/en/contents/products/na_layout/detail01.html";
const adaPinsettesSource = "https://www.adana.co.jp/en/contents/products/na_layout/detail02.html";
const adaMaintenanceSource = "https://www.adana.co.jp/en/contents/products/na_layout/detail03.html";

const adaCurrentEquipment: EquipmentProfile[] = [
  {id:"ada-na-light-300",category:"lighting",brand:"ADA",model:"NA LIGHT 300",specifications:"Üç kademeli ayarlanabilir RGB LED · 20 W ±%10 tüketim · yaklaşık 24.000 lx · 9.000–12.000 K · 30 cm akvaryum",powerW:20,recommendedTankLengthCm:[30,30],sourceUrl:adaLightingSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-na-light-450",category:"lighting",brand:"ADA",model:"NA LIGHT 450",specifications:"Üç kademeli ayarlanabilir RGB LED · 30 W ±%10 tüketim · yaklaşık 25.000 lx · 9.000–12.000 K · 45 cm akvaryum",powerW:30,recommendedTankLengthCm:[45,45],sourceUrl:adaLightingSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-na-light-pro-600",category:"lighting",brand:"ADA",model:"NA LIGHT PRO 600",specifications:"Uygulama kontrollü RGB LED · 0–66 W tüketim · 0–40.000 lx · yaklaşık 8.000–11.000 K · 60 cm akvaryum",powerW:66,recommendedTankLengthCm:[60,60],sourceUrl:adaLightingSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-solar-rgb-ii",category:"lighting",brand:"ADA",model:"SOLAR RGB II",specifications:"Uygulama kontrollü 170 RGB LED · 135 W ±%10 tüketim · yaklaşık 31.000 lx · 9.000–12.000 K · tek ünite 90 cm genişliğe kadar",powerW:135,sourceUrl:adaSolarRgbSource,verifiedAt:adaCurrentVerifiedAt},

  {id:"ada-co2-forest-bottle",category:"co2",brand:"ADA",model:"CO₂ Forest Bottle",specifications:"CO₂ System 74 serisi için yedek küçük basınçlı CO₂ kartuşu",sourceUrl:adaCo2Source,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-clear-stand-system-74",category:"co2",brand:"ADA",model:"Clear Stand for CO₂ System 74",specifications:"6 mm veya daha ince çerçevesiz akvaryum camına takılan şeffaf kartuş standı",sourceUrl:adaCo2Source,verifiedAt:adaCurrentVerifiedAt},

  {id:"ada-pollen-glass-co2",category:"co2",brand:"ADA",model:"Pollen Glass for CO₂",specifications:"60 cm akvaryumlar için temel cam CO₂ difüzörü",recommendedTankLengthCm:[60,60],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-type-2",category:"co2",brand:"ADA",model:"Pollen Glass TYPE-2",specifications:"Yükseltilmiş difüzyon yüzeyli, temel modelle aynı performansta cam CO₂ difüzörü",sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-type-3",category:"co2",brand:"ADA",model:"Pollen Glass TYPE-3",specifications:"Dikey hortum bağlantılı cam CO₂ difüzörü",sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-mini",category:"co2",brand:"ADA",model:"Pollen Glass Mini",specifications:"5 mm'den ince camlı küçük akvaryumlar için askılı cam CO₂ difüzörü",sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-large-20-co2",category:"co2",brand:"ADA",model:"Pollen Glass Large 20Ø for CO₂",specifications:"60 cm yoğun bitkili akvaryumlar için geniş yüzeyli cam CO₂ difüzörü",recommendedTankLengthCm:[60,60],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-large-30-co2",category:"co2",brand:"ADA",model:"Pollen Glass Large 30Ø for CO₂",specifications:"75–90 cm akvaryumlar için geniş yüzeyli cam CO₂ difüzörü",recommendedTankLengthCm:[75,90],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-beetle-30-co2",category:"co2",brand:"ADA",model:"Pollen Glass Beetle 30Ø for CO₂",specifications:"90 cm akvaryumlar için köşeye takılan cam CO₂ difüzörü",recommendedTankLengthCm:[90,90],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-beetle-40-co2",category:"co2",brand:"ADA",model:"Pollen Glass Beetle 40Ø for CO₂",specifications:"90–120 cm akvaryumlar için köşeye takılan cam CO₂ difüzörü",recommendedTankLengthCm:[90,120],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-beetle-50-co2",category:"co2",brand:"ADA",model:"Pollen Glass Beetle 50Ø for CO₂",specifications:"120–180 cm akvaryumlar için köşeye takılan cam CO₂ difüzörü",recommendedTankLengthCm:[120,180],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},

  {id:"ada-pollen-glass-air",category:"other",brand:"ADA",model:"Pollen Glass for AIR",specifications:"60 cm akvaryumlarda hava motoruyla kullanılan cam hava difüzörü",requiresAirPump:true,recommendedTankLengthCm:[60,60],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-large-20-air",category:"other",brand:"ADA",model:"Pollen Glass Large 20Ø for AIR",specifications:"60 cm akvaryumlarda hava motoruyla kullanılan geniş yüzeyli cam hava difüzörü",requiresAirPump:true,recommendedTankLengthCm:[60,60],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-large-30-air",category:"other",brand:"ADA",model:"Pollen Glass Large 30Ø for AIR",specifications:"75–90 cm akvaryumlarda hava motoruyla kullanılan geniş yüzeyli cam hava difüzörü",requiresAirPump:true,recommendedTankLengthCm:[75,90],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-beetle-30-air",category:"other",brand:"ADA",model:"Pollen Glass Beetle 30Ø for AIR",specifications:"90 cm akvaryumlarda hava motoruyla kullanılan köşe tipi cam hava difüzörü",requiresAirPump:true,recommendedTankLengthCm:[90,90],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-beetle-40-air",category:"other",brand:"ADA",model:"Pollen Glass Beetle 40Ø for AIR",specifications:"90–120 cm akvaryumlarda hava motoruyla kullanılan köşe tipi cam hava difüzörü",requiresAirPump:true,recommendedTankLengthCm:[90,120],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-pollen-glass-beetle-50-air",category:"other",brand:"ADA",model:"Pollen Glass Beetle 50Ø for AIR",specifications:"120–180 cm akvaryumlarda hava motoruyla kullanılan köşe tipi cam hava difüzörü",requiresAirPump:true,recommendedTankLengthCm:[120,180],sourceUrl:adaPollenGlassSource,verifiedAt:adaCurrentVerifiedAt},

  {id:"ada-co2-glass-counter",category:"co2",brand:"ADA",model:"CO₂ Glass Counter",specifications:"CO₂ besleme miktarını kabarcık sayısıyla izleyen cam sayaç",sourceUrl:adaCounterSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-co2-twist-counter",category:"co2",brand:"ADA",model:"CO₂ Twist Counter",specifications:"Pollen Glass Large ve Beetle için 15 × 170 mm spiral kabarcık sayacı",sourceUrl:adaCounterSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-co2-beetle-counter",category:"co2",brand:"ADA",model:"CO₂ Beetle Counter",specifications:"Büyük akvaryumlarda yüksek CO₂ beslemesini izleyen spiral cam kabarcık sayacı",sourceUrl:adaCounterSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-count-diffuser",category:"co2",brand:"ADA",model:"Count Diffuser",specifications:"45–60 cm akvaryumlar için kabarcık sayacı entegre cam CO₂ difüzörü",recommendedTankLengthCm:[45,60],sourceUrl:adaCounterSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-co2-check-valve",category:"co2",brand:"ADA",model:"CO₂ Check Valve",specifications:"Suyun CO₂ regülatörüne geri akmasını önleyen, yaklaşık yılda bir yenilenen valf",sourceUrl:adaCounterSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-cabochon-ruby",category:"co2",brand:"ADA",model:"Cabochon Ruby",specifications:"Doğal mineral bilyeli dayanıklı ve dekoratif cam geri akış önleyici",sourceUrl:adaCounterSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-co2-mini-counter",category:"co2",brand:"ADA",model:"CO₂ Mini Counter",specifications:"45 cm ve daha küçük akvaryumlar için kompakt cam kabarcık sayacı",sourceUrl:"https://www.adana.co.jp/jp/contents/products/na_co2/detail02.html",verifiedAt:adaCurrentVerifiedAt},

  ...(["JG-001","JG-002","JG-003","JG-004","JG-007","JG-008"] as const).map((model):EquipmentProfile=>({
    id:`ada-joint-glass-${model.toLowerCase()}`,category:"co2",brand:"ADA",model:`Joint Glass ${model}`,
    specifications:`Akvaryum kenarında silikon hortumun bükülmesini önleyen cam bağlantı parçası · ${model}`,
    sourceUrl:adaJointGlassSource,verifiedAt:adaCurrentVerifiedAt,
  })),
  {id:"ada-co2-tower",category:"co2",brand:"ADA",model:"CO₂ Tower",specifications:"18 küçük kartuşa eşdeğer kapasiteli, 50 cm uzunluğunda yeniden doldurulabilir CO₂ tüpü ve paslanmaz koruyucu gövde",sourceUrl:adaLargeCo2Source,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-co2-attache-regulator",category:"co2",brand:"ADA",model:"CO₂ Attache Regulator",specifications:"Yeniden doldurulabilir tüpler için sabit 0,30 MPa çıkışlı regülatör",sourceUrl:adaLargeCo2Source,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-co2-speed-regulator",category:"co2",brand:"ADA",model:"CO₂ Speed Regulator",specifications:"Yeniden doldurulabilir tüpler için 0–0,35 MPa ayarlanabilir çıkışlı dağıtım uyumlu regülatör",sourceUrl:adaLargeCo2Source,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-co2-adapter",category:"co2",brand:"ADA",model:"CO₂ Adapter",specifications:"System 74-YA/Ver.2 ve 74-SA regülatörlerini yeniden doldurulabilir tüpe bağlayan adaptör",sourceUrl:adaLargeCo2Source,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-na-control-timer-ii",category:"co2",brand:"ADA",model:"NA Control Timer II",specifications:"Aydınlatma, CO₂ solenoidi ve havalandırmayı zamanlayan kontrol ünitesi · iki Solar RGB veya bir Solar I/Grand Solar ile uyumlu",sourceUrl:adaControlSource,verifiedAt:adaCurrentVerifiedAt},
  {id:"ada-el-valve",category:"co2",brand:"ADA",model:"EL Valve",specifications:"ADA regülatörleri için AC100 V 50/60 Hz elektromanyetik CO₂ kapatma valfi",sourceUrl:adaControlSource,verifiedAt:adaCurrentVerifiedAt},

  {id:"ada-vuppa-ii",category:"other",brand:"ADA",model:"VUPPA-II",specifications:"Şamandıra kontrollü paslanmaz su yüzeyi emici · 5 V / 1 A USB besleme · debi yayımlanmamıştır; bağımsız ana filtre kapasitesi sayılmaz",sourceUrl:adaVuppaSource,verifiedAt:adaCurrentVerifiedAt},

  ...([
    ["Pro-Scissors Spring Straight",160],["Pro-Scissors Spring Curve",160],
    ["Pro-Scissors Short Straight",170],["Pro-Scissors Short Curve",170],
    ["Pro-Scissors Wave",200],["Pro-Scissors S Straight",255],["Pro-Scissors S Curve",255],
    ["Pro-Scissors M",305],["Pro-Scissors L",355],["Pro-Scissors Nude",320],
  ] as const).map(([model,lengthMm]):EquipmentProfile=>({
    id:`ada-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"other",brand:"ADA",model,
    // "Paslanmaz" kaynakta yok: ADA'nın İngilizce ve Japonca sayfası malzeme yazmıyor (2026-11-10 veri testi).
    specifications:`Profesyonel akvaryum bitkisi budama makası · ${lengthMm} mm`,
    sourceUrl:adaScissorsSource,verifiedAt:"2026-11-10",
  })),
  ...([
    ["Pinsettes Series S",160],["Pinsettes Series M",210],["Pinsettes Series L",270],["Pinsettes Series XL",300],
    ["Pro-Pinsettes Grip S",210],["Pro-Pinsettes Grip M",260],["Pro-Pinsettes Grip L",310],
  ] as const).map(([model,lengthMm]):EquipmentProfile=>({
    id:`ada-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"other",brand:"ADA",model,
    specifications:`Profesyonel akvaryum bitkisi dikim cımbızı · ${lengthMm} mm`,
    sourceUrl:adaPinsettesSource,verifiedAt:adaCurrentVerifiedAt,
  })),
  ...([
    ["Soil Scraper 30","Taban ile cam arasındaki mavi-yeşil alg ve kalıntıları sifonlayarak temizleyen kazıyıcı"],
    ["Pro-Brush Hard","Kaya ve köklerdeki dirençli algler için metal kıllı sert bakım fırçası"],
    ["Pro-Brush","Kaya ve diğer dekorlardaki algleri temizleyen aşındırıcı bakım fırçası"],
    ["Bottom Release","Taban gübresini derine yerleştirmek için 375 mm özel uygulama aracı"],
    ["Pro Razor Mini","Küçük ve dar akvaryum alanları için 260 mm cam alg kazıyıcı"],
    ["Pro Razor","Akvaryum camındaki algleri temizleyen 400 mm profesyonel kazıyıcı"],
    ["Pro Razor Extender","Pro Razor sapını uzatan 410 mm ek parça"],
    ["Sand Flattener","Taban yüzeyini düzeltmek için çift uçlu 270 mm araç"],
    ["Pro Picker","Kaya ve köklerin dar bölgelerindeki algleri kazıyan 175 mm araç"],
  ] as const).map(([model,specifications]):EquipmentProfile=>({
    id:`ada-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"other",brand:"ADA",model,specifications,
    sourceUrl:adaMaintenanceSource,verifiedAt:adaCurrentVerifiedAt,
  })),
];

const jenecaSource = "https://www.aleas.cn/product/20/";
// 2026-10-09 kaynak yenilemesi: değerler Jeneca/ALEAS ürün sayfalarındaki metin ve görsel tablolardan (docs/CATALOG_LOG.md).
const jenecaRecheckVerifiedAt = "2026-10-09";
const jenecaFilters: EquipmentProfile[] = ["IPF-010","IPF-020","XP-01B","XP-01C","XP-33","XP-36","GD-16","GD-17","GD-18","GD-19","YL-1","YL-3","YL-5","YL-7"].map(model => ({
  id:`jeneca-${model.toLowerCase()}`, category:"filter", brand:"Jeneca", model,
  specifications:"Akvaryum filtresi · model teknik bilgisi doğrulama bekliyor", sourceUrl:jenecaSource, verifiedAt,
}));
for(const item of jenecaFilters.filter(item=>["YL-1","YL-3","YL-5","YL-7"].includes(item.model))){item.specifications="Ayarlanabilir fanus tipi şelale filtre · 300 L/saat · 4 W";item.ratedFlowLph=300;item.powerW=4;item.adjustableFlow=true;item.sourceUrl=item.model==="YL-1"?"https://atakanpetshop.com/jeneca-yl-1-fanus-tipi-selale-filtre-4w-300lh-6948344912532":"https://atakanpetshop.com/jeneca-yl-7-fanus-tipi-selale-filtre-4w-300lh-6948344912563";}
const jenecaVerified:Record<string,Partial<EquipmentProfile>>={
  "IPF-010":{specifications:"İç filtre · 500 L/saat · 8 W · 0,8 m azami basma yüksekliği",ratedFlowLph:500,powerW:8,sourceUrl:"https://www.aleas.cn/product/638.html",verifiedAt:jenecaRecheckVerifiedAt},
  "IPF-020":{specifications:"İç filtre · üretici teknik tablosu yayımlamamış",capacityDataNote:"Jeneca/ALEAS ürün sayfası IPF-020 modelini gösteriyor ama teknik tablo içermiyor; eski debi, güç ve hacim değerlerinin tek kaynağı bir Polonya mağazasıydı. Debi doğrulanamadığı için otomatik hesapta kullanılmaz.",sourceUrl:"https://www.aleas.cn/product/652.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-01B":{specifications:"Düşük su seviyesi filtresi · 850 L/saat · 7,5 W",ratedFlowLph:850,powerW:7.5,sourceUrl:"https://www.aleas.cn/product/698.html"},
  "XP-01C":{specifications:"Düşük su seviyesi filtresi · 1000 L/saat · 8 W",ratedFlowLph:1000,powerW:8,sourceUrl:"https://www.aleas.cn/product/698.html"},
  "XP-33":{specifications:"Ayarlanabilir skimmerli askı filtre · 1000 L/saat · 10 W",ratedFlowLph:1000,powerW:10,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/653.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-36":{specifications:"Ayarlanabilir skimmerli askı filtre · 1200 L/saat · 15 W",ratedFlowLph:1200,powerW:15,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/653.html",verifiedAt:jenecaRecheckVerifiedAt},
  "GD-16":{specifications:"Akrilik üst/askı filtre · 300 L/saat · 5 W",ratedFlowLph:300,powerW:5,sourceUrl:"https://www.aleas.cn/product/670.html",verifiedAt:jenecaRecheckVerifiedAt},
  "GD-17":{specifications:"Akrilik üst/askı filtre · 300 L/saat · 5 W",ratedFlowLph:300,powerW:5,sourceUrl:"https://www.aleas.cn/product/671.html",verifiedAt:jenecaRecheckVerifiedAt},
  "GD-18":{specifications:"Akrilik üst/askı filtre · 300 L/saat · 5 W",ratedFlowLph:300,powerW:5,sourceUrl:"https://www.aleas.cn/product/672.html",verifiedAt:jenecaRecheckVerifiedAt},
  "GD-19":{specifications:"Akrilik üst/askı filtre · 300 L/saat · 5 W",ratedFlowLph:300,powerW:5,sourceUrl:"https://www.aleas.cn/product/673.html",verifiedAt:jenecaRecheckVerifiedAt},
};
for(const item of jenecaFilters){Object.assign(item,jenecaVerified[item.model]??{});}

// Jeneca/ALEAS'ın güncel üretici kataloğunda bulunan ek seriler. Üreticinin
// parametre tablosu boş olan modellerde debi ve güç değeri özellikle yazılmaz.
const jenecaOfficialSource="https://www.aleas.cn/product/20/";
const jenecaCurrentFilters:EquipmentProfile[]=[
  ...["LT-300","LT-400","LT-500","LT-600"].map(model=>({id:`jeneca-${model.toLowerCase()}`,category:"filter" as const,brand:"Jeneca",model,specifications:"Ayarlanabilir askı filtre",adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/688.html",verifiedAt})),
  ...["XP-02","XP-03","XP-05","XP-06","XP-06L","XP-605","XP-606","XP-07","XP-08","XP-09","XP-09D","XP-11","XP-11D","XP-13","XP-13D","XP-15","XP-17"].map(model=>({id:`jeneca-${model.toLowerCase()}`,category:"filter" as const,brand:"Jeneca",model,specifications:"Şelale çıkışlı askı filtre",adjustableFlow:true,sourceUrl:model==="XP-07"||model==="XP-08"?"https://www.aleas.cn/product/731.html":jenecaOfficialSource,verifiedAt})),
  {id:"jeneca-xp-33-pro",category:"filter",brand:"Jeneca",model:"XP-33 Pro",specifications:"Yüzey emişli ayarlanabilir askı filtre",adjustableFlow:true,sourceUrl:jenecaOfficialSource,verifiedAt},
  {id:"jeneca-xp-36-pro",category:"filter",brand:"Jeneca",model:"XP-36 Pro",specifications:"Yüzey emişli ayarlanabilir askı filtre",adjustableFlow:true,sourceUrl:jenecaOfficialSource,verifiedAt},
  ...["XP-33 Ultra","XP-36 Ultra","XP-33D","XP-36D","XP-006 Ultra","XP-007 Ultra"].map(model=>({id:`jeneca-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"filter" as const,brand:"Jeneca",model,specifications:"Üretici kataloğundaki dış/askı filtrasyon sistemi",sourceUrl:jenecaOfficialSource,verifiedAt})),
  ...["TGD-15","TGD-16","TGD-17","TGD-18","TGD-19","XGD-15","XGD-16","XGD-17","XGD-18","XGD-19"].map(model=>({id:`jeneca-${model.toLowerCase()}`,category:"filter" as const,brand:"Jeneca",model,specifications:"Çok işlevli üst filtre",sourceUrl:jenecaOfficialSource,verifiedAt})),
  ...["GD-402","GD-403","GD-502","GD-503","GD-602","GD-603"].map(model=>({id:`jeneca-${model.toLowerCase()}`,category:"filter" as const,brand:"Jeneca",model,specifications:"Ayarlanabilir çok katmanlı damlama üst filtresi",adjustableFlow:true,sourceUrl:jenecaOfficialSource,verifiedAt})),
];
const jenecaXpVerified:Record<string,Partial<EquipmentProfile>>={
  "LT-300":{specifications:"Yüzey emişli, geri yıkamalı askı filtre · üretici tablosunda bu modelin değeri yok",capacityDataNote:"Jeneca/ALEAS LT serisi sayfası LT-300'ü adıyla listeliyor ama teknik tabloda yalnız LT-400, LT-500 ve LT-600 var; eski değerlerin tek kaynağı yabancı bir satıcıydı. Debi doğrulanamadığı için otomatik hesapta kullanılmaz.",sourceUrl:"https://www.aleas.cn/product/688.html",verifiedAt:jenecaRecheckVerifiedAt},
  "LT-400":{specifications:"Yüzey emişli, geri yıkamalı askı filtre · 300 L/saat · 5 W",ratedFlowLph:300,powerW:5,sourceUrl:"https://www.aleas.cn/product/688.html",verifiedAt:jenecaRecheckVerifiedAt},
  "LT-500":{specifications:"Yüzey emişli, geri yıkamalı askı filtre · 500 L/saat · 7 W",ratedFlowLph:500,powerW:7,sourceUrl:"https://www.aleas.cn/product/688.html",verifiedAt:jenecaRecheckVerifiedAt},
  "LT-600":{specifications:"Yüzey emişli, geri yıkamalı askı filtre · 500 L/saat · 7 W",ratedFlowLph:500,powerW:7,sourceUrl:"https://www.aleas.cn/product/688.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-05":{specifications:"Şelale çıkışlı askı filtre · 180 L/saat · 3 W",ratedFlowLph:180,powerW:3,sourceUrl:"https://www.aleas.cn/product/729.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-02":{specifications:"Yüzey emişli ayarlanabilir mini askı filtre · 150 L/saat · 2,2 W",ratedFlowLph:150,powerW:2.2,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/733.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-03":{specifications:"Ayarlanabilir askı filtre · 160 L/saat · 2,5 W",ratedFlowLph:160,powerW:2.5,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/473.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-06":{specifications:"Şelale çıkışlı askı filtre · 250 L/saat · 3,5 W",ratedFlowLph:250,powerW:3.5,sourceUrl:"https://www.aleas.cn/product/733.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-06L":{specifications:"Mini askı filtre · 250 L/saat · 3,5 W",ratedFlowLph:250,powerW:3.5,sourceUrl:"https://www.aleas.cn/product/733.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-07":{specifications:"Yüzey emişli ayarlanabilir askı filtre · 500 L/saat · 4,5 W",ratedFlowLph:500,powerW:4.5,sourceUrl:"https://www.aleas.cn/product/731.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-08":{specifications:"Yüzey emişli ayarlanabilir askı filtre · 680 L/saat · 6,5 W",ratedFlowLph:680,powerW:6.5,sourceUrl:"https://www.aleas.cn/product/731.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-09":{specifications:"Şelale çıkışlı askı filtre · 200 L/saat · 3,5 W",ratedFlowLph:200,powerW:3.5,sourceUrl:"https://www.aleas.cn/product/729.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-09D":{specifications:"LED uyarılı ayarlanabilir askı filtre · 200 L/saat · 3,5 W",ratedFlowLph:200,powerW:3.5,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/471.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-11":{specifications:"Yüzey emişli ayarlanabilir askı filtre · 260 L/saat · 4,2 W",ratedFlowLph:260,powerW:4.2,sourceUrl:"https://www.aleas.cn/product/730.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-11D":{specifications:"LED uyarılı ayarlanabilir askı filtre · 260 L/saat · 4,2 W",ratedFlowLph:260,powerW:4.2,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/471.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-13":{specifications:"Yüzey emişli ayarlanabilir askı filtre · 290 L/saat · 4,8 W",ratedFlowLph:290,powerW:4.8,sourceUrl:"https://www.aleas.cn/product/730.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-13D":{specifications:"LED uyarılı ayarlanabilir askı filtre · 290 L/saat · 4,8 W",ratedFlowLph:290,powerW:4.8,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/471.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-15":{specifications:"Ayarlanabilir askı filtre · debi doğrulanamadı",capacityDataNote:"Model, Jeneca/ALEAS üretici kataloğunun güncel 182 ürün sayfasında bulunamadı; eski değerlerin tek kaynağı yabancı bir satıcıydı. Debi doğrulanamadığı için otomatik hesapta kullanılmaz.",sourceUrl:"https://kingfarshop.com/EN/product-detail/71193208856",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-17":{specifications:"Ayarlanabilir askı filtre · debi doğrulanamadı",capacityDataNote:"Model, Jeneca/ALEAS üretici kataloğunun güncel 182 ürün sayfasında bulunamadı; eski değerlerin tek kaynağı yabancı bir satıcıydı. Debi doğrulanamadığı için otomatik hesapta kullanılmaz.",sourceUrl:"https://es.scribd.com/document/654385520/X-MENOR-ENERO-2023-2024",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-606":{specifications:"Yüzey emişli ince gövdeli askı filtre · 300 L/saat · 4 W",ratedFlowLph:300,powerW:4,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/732.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-605":{specifications:"Yüzey emişli ince gövdeli askı filtre · 250 L/saat · 3,5 W",ratedFlowLph:250,powerW:3.5,adjustableFlow:true,sourceUrl:"https://gb.aleas.cn/product/684.html",verifiedAt:"2026-09-04"},
  "XP-006 Ultra":{specifications:"Kuru/ıslak çok aşamalı yüzey emişli askı filtre · 300 L/saat · 3,5 W",ratedFlowLph:300,powerW:3.5,sourceUrl:"https://www.aleas.cn/product/714.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-007 Ultra":{specifications:"Kuru/ıslak çok aşamalı yüzey emişli askı filtre · 500 L/saat · 5,5 W",ratedFlowLph:500,powerW:5.5,sourceUrl:"https://www.aleas.cn/product/714.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-33 Ultra":{specifications:"Yüzey emişli, kuru/ıslak ayrımlı ayarlanabilir askı filtre · 1200 L/saat · 10 W",ratedFlowLph:1200,powerW:10,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/717.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-36 Ultra":{specifications:"Yüzey emişli, kuru/ıslak ayrımlı ayarlanabilir askı filtre · 1500 L/saat · 15 W",ratedFlowLph:1500,powerW:15,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/717.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-33D":{specifications:"Kuru/ıslak ayrımlı, yüzey emişli ayarlanabilir askı filtre · 1200 L/saat · 10 W",ratedFlowLph:1200,powerW:10,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/717.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-36D":{specifications:"Kuru/ıslak ayrımlı, yüzey emişli ayarlanabilir askı filtre · 1500 L/saat · 15 W",ratedFlowLph:1500,powerW:15,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/717.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-33 Pro":{specifications:"Kuru/ıslak ayrımlı ayarlanabilir askı filtre · 1000 L/saat · 10 W",ratedFlowLph:1000,powerW:10,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/687.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XP-36 Pro":{specifications:"Kuru/ıslak ayrımlı ayarlanabilir askı filtre · 1200 L/saat · 15 W",ratedFlowLph:1200,powerW:15,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/686.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XGD-15":{specifications:"Kuru/ıslak üst filtre · 400 L/saat · 6 W",ratedFlowLph:400,powerW:6,sourceUrl:"https://www.aleas.cn/product/681.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XGD-16":{specifications:"Kuru/ıslak üst filtre · 400 L/saat · 6 W",ratedFlowLph:400,powerW:6,sourceUrl:"https://www.aleas.cn/product/682.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XGD-17":{specifications:"Kuru/ıslak üst filtre · 400 L/saat · 6 W",ratedFlowLph:400,powerW:6,sourceUrl:"https://www.aleas.cn/product/683.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XGD-18":{specifications:"Kuru/ıslak üst filtre · 400 L/saat · 6 W",ratedFlowLph:400,powerW:6,sourceUrl:"https://www.aleas.cn/product/684.html",verifiedAt:jenecaRecheckVerifiedAt},
  "XGD-19":{specifications:"Kuru/ıslak üst filtre · 400 L/saat · 6 W",ratedFlowLph:400,powerW:6,sourceUrl:"https://www.aleas.cn/product/685.html",verifiedAt:jenecaRecheckVerifiedAt},
  // Üreticinin model tablosu her varyantı ayrı satırda yayımlar. Eski ikincil
  // kaynakla çelişen GD-403 ve GD-503 sayıları kesin değer olarak kullanılmaz.
  "GD-402":{specifications:"İki katmanlı ayarlanabilir damlama üst filtresi · 500 L/saat · 8 W",ratedFlowLph:500,powerW:8,adjustableFlow:true,sourceUrl:"https://gb.aleas.cn/product/630.html",verifiedAt:"2026-09-04"},
  "GD-403":{specifications:"Üç katmanlı ayarlanabilir damlama üst filtresi · teknik kaynaklar çelişkili",adjustableFlow:true,capacityDataNote:"Jeneca/ALEAS üretici tablosu ve bağımsız model sayfası 500 L/saat ve 8 W; başka güncel satıcılar 800 L/saat ve 10 W yayımlıyor. 25 Eylül 2026 denetiminde etiket veya sürüm ayrımı yine doğrulanamadı. Çelişki çözülene kadar otomatik filtrasyon hesabına katılmaz.",sourceUrl:"https://gb.aleas.cn/product/630.html",additionalSourceUrls:["https://seasunaquarium.com/shop/index.php?flypage=flypage.tpl&option=com_virtuemart&page=shop.product_details&product_id=1679&vmcchk=1","https://yellowtail.shop/product/jeneca-gd-403-aquarium-top-filter-2-feet-tank/"],verifiedAt:"2026-09-25"},
  "GD-502":{specifications:"İki katmanlı ayarlanabilir damlama üst filtresi · 1000 L/saat · 15 W",ratedFlowLph:1000,powerW:15,adjustableFlow:true,sourceUrl:"https://gb.aleas.cn/product/630.html",verifiedAt:"2026-09-04"},
  "GD-503":{specifications:"Üç katmanlı ayarlanabilir damlama üst filtresi · teknik kaynaklar çelişkili",adjustableFlow:true,capacityDataNote:"Jeneca/ALEAS üretici tablosu ve bağımsız model sayfası 1000 L/saat ve 15 W; başka güncel satıcılar 1500 L/saat ve 20 W yayımlıyor. 25 Eylül 2026 denetiminde etiket veya sürüm ayrımı yine doğrulanamadı. Çelişki çözülene kadar otomatik filtrasyon hesabına katılmaz.",sourceUrl:"https://gb.aleas.cn/product/630.html",additionalSourceUrls:["https://seasunaquarium.com/shop/index.php?Itemid=4&flypage=flypage.tpl&option=com_virtuemart&page=shop.product_details&pop=0&product_id=1678","https://greenfinaqua.com/products/jeneca-aquarium-top-filters-gd-series"],verifiedAt:"2026-09-25"},
  "GD-602":{specifications:"İki katmanlı ayarlanabilir damlama üst filtresi · 1800 L/saat · 25 W",ratedFlowLph:1800,powerW:25,adjustableFlow:true,sourceUrl:"https://gb.aleas.cn/product/630.html",verifiedAt:"2026-09-04"},
  "GD-603":{specifications:"Üç katmanlı ayarlanabilir damlama üst filtresi · 1800 L/saat · 25 W",ratedFlowLph:1800,powerW:25,adjustableFlow:true,sourceUrl:"https://gb.aleas.cn/product/630.html",additionalSourceUrls:["https://seasunaquarium.com/shop/index.php?category_id=96&flypage=flypage.tpl&option=com_virtuemart&page=shop.product_details&product_id=1685&vmcchk=1"],verifiedAt:"2026-09-04"},
};
for(const item of jenecaCurrentFilters){Object.assign(item,jenecaXpVerified[item.model]??{});}
for(const item of jenecaCurrentFilters.filter(item=>["TGD-15","TGD-16","TGD-17","TGD-18","TGD-19"].includes(item.model))){
  item.specifications=`${item.specifications} · 400 L/saat · 6 W · yükseltilebilir damlama kutusu`;
  item.ratedFlowLph=400;
  item.powerW=6;
  // 2026-11-10 veri testi: ürün sayfasının TGD serisi resmi pompada "Flow Adjustment Knob" (debi ayar düğmesi) gösteriyor.
  item.adjustableFlow=true;
  item.sourceUrl="https://www.aleas.cn/product/712.html";
  item.verifiedAt="2026-11-10";
}
const jenecaAirPumps:EquipmentProfile[]=["AP-970","AP-980","AP-960","AP-548","AP-648","AP-9801","AP-9802","AP-9804","DC-001","DC-003"].map(model=>({
  id:`jeneca-${model.toLowerCase()}`,category:"air_pump",brand:"Jeneca",model,
  specifications:model.startsWith("DC-")?"DC hava motoru":"Sessiz hava motoru",
  sourceUrl:model.startsWith("AP-980")?"https://www.aleas.cn/product/711.html":jenecaOfficialSource,verifiedAt,
}));
jenecaAirPumps.push(
  ...([["AP-01",180,2.4,1],["AP-02",420,3.2,1],["AP-03",360,4.4,2]] as const).map(([model,flow,power,outlets])=>({id:`jeneca-${model.toLowerCase()}`,category:"air_pump" as const,brand:"Jeneca",model,specifications:`Yüksek çıkışlı hava motoru · ${outlets} çıkış · ${flow} L/saat · ${String(power).replace(".",",")} W`,ratedFlowLph:flow,powerW:power,sourceUrl:"https://www.aleas.cn/product/412.html",verifiedAt:jenecaRecheckVerifiedAt})),
  ...([["AP-910",96,2.8,1],["AP-920",420,4,2]] as const).map(([model,flow,power,outlets])=>({id:`jeneca-${model.toLowerCase()}`,category:"air_pump" as const,brand:"Jeneca",model,specifications:`Sessiz hava motoru · ${outlets} çıkış · ${flow} L/saat · ${String(power).replace(".",",")} W`,ratedFlowLph:flow,powerW:power,sourceUrl:"https://www.aleas.cn/product/449.html",verifiedAt:"2026-08-25"})),
  ...([["AP-1688",96,1.5,1],["AP-2688A",192,3,2]] as const).map(([model,flow,power,outlets])=>({id:`jeneca-${model.toLowerCase()}`,category:"air_pump" as const,brand:"Jeneca",model,specifications:`Ayarlanabilir sessiz hava motoru · ${outlets} çıkış · ${flow} L/saat · ${String(power).replace(".",",")} W`,ratedFlowLph:flow,powerW:power,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/461.html",verifiedAt:"2026-08-25"})),
  ...([["AP-8801",126,1.5,1],["AP-8803",174,2,1],["AP-8804",396,3.5,2]] as const).map(([model,flow,power,outlets])=>({id:`jeneca-${model.toLowerCase()}`,category:"air_pump" as const,brand:"Jeneca",model,specifications:`Yağsız hava motoru · ${outlets} çıkış · ${flow} L/saat · ${String(power).replace(".",",")} W`,ratedFlowLph:flow,powerW:power,sourceUrl:"https://www.aleas.cn/product/655.html",verifiedAt:jenecaRecheckVerifiedAt})),
);
jenecaAirPumps.push({id:"jeneca-as615b",category:"other",brand:"Jeneca",model:"AS615B Dip Süpürgesi",specifications:"USB kablolu veya 2 pil ile çalışan dip süpürgesi · kumu temizleyip süzülen suyu akvaryuma geri verir · 52 cm derinliğe kadar",sourceUrl:"https://atakanpetshop.com/jeneca-pilli-ve-elektrikli-dip-supurgesi",verifiedAt:"2026-08-25"});
const jenecaAirVerified:Record<string,Partial<EquipmentProfile>>={
  "AP-548":{specifications:"Sessiz tek çıkışlı hava motoru · 3,5 L/dak · 3 W · 0,022 MPa",ratedFlowLph:210,powerW:3,sourceUrl:"https://www.aleas.cn/product/718.html",verifiedAt:jenecaRecheckVerifiedAt},
  "AP-648":{specifications:"Sessiz çift çıkışlı hava motoru · 2 × 4 L/dak · 5 W · 0,022 MPa",ratedFlowLph:480,powerW:5,sourceUrl:"https://www.aleas.cn/product/718.html",verifiedAt:jenecaRecheckVerifiedAt},
  "AP-960":{specifications:"Sessiz tek çıkışlı hava motoru · 1,65 L/dak · 2,8 W · 0,012 MPa",ratedFlowLph:99,powerW:2.8,sourceUrl:"https://www.aleas.cn/product/726.html",verifiedAt:jenecaRecheckVerifiedAt},
  "AP-970":{specifications:"Sessiz tek çıkışlı hava motoru · 3,5 L/dak · 3,5 W",ratedFlowLph:210,powerW:3.5,sourceUrl:"https://www.aleas.cn/product/449.html"},
  "AP-980":{specifications:"Sessiz çift çıkışlı hava motoru · toplam 7 L/dak · 4 W",ratedFlowLph:420,powerW:4,sourceUrl:"https://www.aleas.cn/product/449.html"},
  "AP-9801":{specifications:"Ayarlanabilir sessiz tek çıkışlı hava motoru · 2,5 L/dak · 3 W · 0,02 MPa",ratedFlowLph:150,powerW:3,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/711.html",verifiedAt:jenecaRecheckVerifiedAt},
  "AP-9802":{specifications:"Ayarlanabilir sessiz çift çıkışlı hava motoru · 2 × 2,5 L/dak · 3 W · 0,02 MPa",ratedFlowLph:300,powerW:3,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/711.html",verifiedAt:jenecaRecheckVerifiedAt},
  "AP-9804":{specifications:"Ayarlanabilir sessiz çift çıkışlı hava motoru · 2 × 3 L/dak · 4 W · 0,022 MPa",ratedFlowLph:360,powerW:4,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/711.html",verifiedAt:jenecaRecheckVerifiedAt},
  "DC-001":{specifications:"Şarjlı tek çıkışlı DC hava motoru · 1,3 L/dakika (78 L/saat) · 0,018 MPa · DC 3,7 V",ratedFlowLph:78,sourceUrl:"https://gb.aleas.cn/product/648.html",verifiedAt:"2026-09-04"},
  "DC-003":{specifications:"Şarjlı çift çıkışlı DC hava motoru · 2 × 1,5 L/dakika (180 L/saat toplam) · 0,018 MPa · sürekli ve 10 saniyelik aralıklı çalışma",ratedFlowLph:180,sourceUrl:"https://www.aleas.cn/product/702.html",verifiedAt:"2026-09-04"},
};
for(const item of jenecaAirPumps){Object.assign(item,jenecaAirVerified[item.model]??{});}
const jenecaBx20Source="https://www.aleas.cn/product/703.html";
const jenecaHeaters:EquipmentProfile[]=[
  {id:"jeneca-bx-20-25w",category:"heater",brand:"Jeneca",model:"BX-20 25 W",specifications:"304 paslanmaz çelik otomatik termostatlı ısıtıcı · 25 W · 20–32 °C · üretici hacim aralığı yayımlamamış",powerW:25,sourceUrl:jenecaBx20Source,verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-bx-20-50w",category:"heater",brand:"Jeneca",model:"BX-20 50 W",specifications:"304 paslanmaz çelik otomatik termostatlı ısıtıcı · 50 W · 20–32 °C · üretici hacim aralığı yayımlamamış",powerW:50,sourceUrl:jenecaBx20Source,verifiedAt:jenecaRecheckVerifiedAt},
  ...[100,200,300,500].map(powerW=>({id:`jeneca-bx-20-${powerW}w`,category:"heater" as const,brand:"Jeneca",model:`BX-20 ${powerW} W`,specifications:`304 paslanmaz çelik otomatik termostatlı ısıtıcı · ${powerW} W · 20–32 °C · üretici hacim aralığı yayımlamamış`,powerW,sourceUrl:jenecaBx20Source,verifiedAt:jenecaRecheckVerifiedAt})),
];

// Üreticinin güncel çevrim içi kataloğunda bulunan Jeneca serileri. Sayısal
// parametre tablosu yayımlanmayan ürünler katalogda bulunur, ancak sağlık
// analizinde varsayımsal debi/güç kullanılmaz.
const jenecaOfficialCatalogSource="https://www.aleas.cn/product/20/";
const jenecaOfficialAdditional:EquipmentProfile[]=[
  {id:"jeneca-cda-200l",category:"filter",brand:"Jeneca",model:"CDA-200L",specifications:"Çok işlevli iç filtre · 280 L/saat · 3,5 W",ratedFlowLph:280,powerW:3.5,sourceUrl:"https://www.aleas.cn/product/700.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-cda-300l",category:"filter",brand:"Jeneca",model:"CDA-300L",specifications:"Çok işlevli iç filtre · 370 L/saat · 5,5 W",ratedFlowLph:370,powerW:5.5,sourceUrl:"https://www.aleas.cn/product/700.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-cda-500l",category:"filter",brand:"Jeneca",model:"CDA-500L",specifications:"Çok işlevli iç filtre · 500 L/saat · 7 W",ratedFlowLph:500,powerW:7,sourceUrl:"https://www.aleas.cn/product/700.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-cda-1000l",category:"filter",brand:"Jeneca",model:"CDA-1000L",specifications:"Çok işlevli iç filtre · 1000 L/saat · 15 W",ratedFlowLph:1000,powerW:15,sourceUrl:"https://www.aleas.cn/product/700.html",verifiedAt:jenecaRecheckVerifiedAt},
  // 2026-11-15 tarih yenileme 2 (docs/CATALOG_LOG.md): üreticinin model sayfalarının tablosu okundu (CDA 690.html, PB 734.html); önceki metin
  // "üretici teknik tablosu yayımlanmamış" ve kaynak katalog sayfası /product/20/ idi. Değerler: [model, W, en çok L/saat, en çok m basma yüksekliği].
  ...([["CDA-200",3.5,280,"0,48"],["CDA-300",5.5,370,"0,7"],["CDA-500",7,500,"0,9"],["CDA-1000",15,1000,"1,4"],["CDA-1500",23,1500,"1,8"],["CDA-2500",40,2500,"2,3"],
    ["PB-260A",3.5,250,"0,45"],["PB-360A",8,500,"0,8"],["PB-460A",15,1000,"1"],["PB-560A",25,1800,"1,3"]] as const).map(([model,powerW,ratedFlowLph,headM])=>({
    id:`jeneca-${model.toLowerCase()}`,category:"other" as const,brand:"Jeneca",model,
    specifications:model.startsWith("PB-")
      ?`İç sirkülasyon pompası · ${String(powerW).replace(".",",")} W · en çok ${ratedFlowLph} L/saat · en çok ${headM} m basma yüksekliği · tatlı ve tuzlu su`
      :`Dalgıç/devirdaim su pompası · ${String(powerW).replace(".",",")} W · en çok ${ratedFlowLph} L/saat · en çok ${headM} m basma yüksekliği`,
    powerW,ratedFlowLph,
    sourceUrl:model.startsWith("PB-")?"https://www.aleas.cn/product/734.html":"https://www.aleas.cn/product/690.html",verifiedAt,
  })),
  ...["GLS-21","GLS-21D","GLS-22","GLS-22D","GLS-31","GLS-31D","GLS-32","GLS-32D"].map(model=>({
    id:`jeneca-${model.toLowerCase()}`,category:"other" as const,brand:"Jeneca",model,
    specifications:"Ultra ince filtre emiş süzgeci/aksesuarı",sourceUrl:jenecaOfficialCatalogSource,verifiedAt,
  })),
  ...[60,80,100,120,150,180].map(length=>({
    id:`jeneca-t8-ts${length}`,category:"lighting" as const,brand:"Jeneca",model:`T8-TS${length}`,
    specifications:`RGB ayarlanabilir akvaryum aydınlatması · ${length} cm seri`,sourceUrl:jenecaOfficialCatalogSource,verifiedAt,
  })),
  ...[20,30,40,50,60,80,100,120].flatMap(length=>([
    {id:`jeneca-sc-${length}-standard`,category:"lighting" as const,brand:"Jeneca",model:`SC-${length} Standard`,specifications:`Beyaz / mavi-beyaz / renk geçişli akvaryum aydınlatması · ${length} cm seri`,sourceUrl:"https://www.aleas.cn/product/704.html",verifiedAt},
    {id:`jeneca-sc-${length}-rgb`,category:"lighting" as const,brand:"Jeneca",model:`SC-${length} RGB`,specifications:`RGB akvaryum aydınlatması · ${length} cm seri`,sourceUrl:jenecaOfficialCatalogSource,verifiedAt},
  ])),
  ...["D-1","D-1S","D-2","D-15","D-16"].map(model=>({
    id:`jeneca-${model.toLowerCase()}`,category:"lighting" as const,brand:"Jeneca",model,
    specifications:"Enerji tasarruflu akvaryum LED aydınlatması",sourceUrl:jenecaOfficialCatalogSource,verifiedAt,
  })),
];

// Jeneca/ALEAS'in resmî çevrim içi kataloğundaki kalan güncel cihaz ve
// aksesuar aileleri. Üreticinin teknik tablo yayımlamadığı modeller görünür
// kalır; ancak otomatik kapasite analizine varsayımsal değer gönderilmez.
const jenecaOfficialExternalSource="https://www.aleas.cn/product/46/";
const jenecaOfficialInternalSource="https://www.aleas.cn/product/43/";
const jenecaOfficialAirSource="https://www.aleas.cn/product/41/";
const jenecaOfficialWaterPumpSource="https://www.aleas.cn/product/59/";
const jenecaOfficialTopFilterSource="https://www.aleas.cn/product/31/";
const jenecaOfficialSubmersibleSource="https://www.aleas.cn/product/26/";
const jenecaOfficialLightSource="https://www.aleas.cn/product/45/";
const jenecaOfficialAccessorySource="https://www.aleas.cn/product/48/";
const jenecaOfficialHeaterSource="https://www.aleas.cn/product/49/";
const jenecaOfficialAirStoneSource="https://www.aleas.cn/product/42/";

const jenecaMissingCapacityProfile=(model:string,category:"filter"|"air_pump"|"heater",specifications:string,sourceUrl:string):EquipmentProfile=>({
  id:`jeneca-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}`,
  category,brand:"Jeneca",model,
  specifications:`${specifications} · kapasite için gerekli sayısal teknik tablo yayımlanmamış`,
  capacityDataNote:category==="filter"
    ?"Jeneca/ALEAS üretici kataloğu modelin varlığını doğruluyor; ancak debi, güç veya önerilen hacim yayımlanmadığı için otomatik filtrasyon hesabına katılmaz."
    :category==="air_pump"
      ?"Jeneca/ALEAS üretici kataloğu modelin varlığını doğruluyor; ancak hava debisi ve güç yayımlanmadığı için otomatik hava kapasitesi hesabına katılmaz."
      :"Jeneca/ALEAS üretici kataloğu modelin varlığını doğruluyor; ancak güç veya önerilen hacim yayımlanmadığı için otomatik ısıtıcı kapasitesi hesabına katılmaz.",
  sourceUrl,verifiedAt,
});

const jenecaOfficialExpandedFilters:EquipmentProfile[]=[
  {id:"jeneca-xp-03b",category:"filter",brand:"Jeneca",model:"XP-03B",specifications:"Ayarlanabilir yüzey emişli askı filtre · 160 L/saat · 2,5 W",ratedFlowLph:160,powerW:2.5,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/473.html",verifiedAt},
  ...([
    ["IPF-408",200,2],["IPF-448",450,6],["IPF-728",720,10],["IPF-1008",1020,14],["IPF-1508",1500,22],
  ] as const).map(([model,ratedFlowLph,powerW]):EquipmentProfile=>({id:`jeneca-${model.toLowerCase()}`,category:"filter",brand:"Jeneca",model,specifications:`Mekanik, biyolojik ve kimyasal filtrelemeli iç filtre · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph,powerW,sourceUrl:"https://www.aleas.cn/product/486.html",verifiedAt})),
  {id:"jeneca-xp-18",category:"filter",brand:"Jeneca",model:"XP-18",specifications:"Yüzey emişli ayarlanabilir askı filtre · 240 L/saat · 4,2 W · 48 litreye kadar",ratedFlowLph:240,powerW:4.2,recommendedMaxL:48,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/474.html",additionalSourceUrls:["https://www.thisshop.com/item/detail?itemId=4001820291704"],verifiedAt:"2026-09-04"},
  {id:"jeneca-xp-19",category:"filter",brand:"Jeneca",model:"XP-19",specifications:"Yüzey emişli ayarlanabilir askı filtre · 270 L/saat · 4,8 W · 54 litreye kadar",ratedFlowLph:270,powerW:4.8,recommendedMaxL:54,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/474.html",additionalSourceUrls:["https://www.thisshop.com/item/detail?itemId=4001820291704"],verifiedAt:"2026-09-04"},
  {id:"jeneca-xp-31",category:"filter",brand:"Jeneca",model:"XP-31",specifications:"Yüzey emişli ayarlanabilir askı filtre · 240 L/saat · 4,2 W",ratedFlowLph:240,powerW:4.2,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/474.html",verifiedAt:"2026-09-04"},
  {id:"jeneca-xp-32",category:"filter",brand:"Jeneca",model:"XP-32",specifications:"Yüzey emişli ayarlanabilir askı filtre · 270 L/saat · 4,8 W",ratedFlowLph:270,powerW:4.8,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/474.html",verifiedAt:"2026-09-04"},
  {id:"jeneca-ae-1000",category:"filter",brand:"Jeneca",model:"AE-1000",specifications:"Kendinden emişli ayarlanabilir dış filtre · 850 L/saat · 9,3 W · 80 litreye kadar",ratedFlowLph:850,powerW:9.3,recommendedMaxL:80,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/478.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ae-1300",category:"filter",brand:"Jeneca",model:"AE-1300",specifications:"Kendinden emişli ayarlanabilir dış filtre · 950 L/saat · 9,3 W · 90 litreye kadar",ratedFlowLph:950,powerW:9.3,recommendedMaxL:90,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/478.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ae-800",category:"filter",brand:"Jeneca",model:"AE-800",specifications:"Kendinden emişli ayarlanabilir dış filtre · 750 L/saat · 9,3 W · 70 litreye kadar",ratedFlowLph:750,powerW:9.3,recommendedMaxL:70,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/478.html",verifiedAt:jenecaRecheckVerifiedAt},
  ...([
    ["AE-800UV",750,20,5,70],["AE-1000UV",850,20.8,7,80],["AE-1300UV",950,20.8,7,90],["AE-1500UV",1300,25.5,9,110],["AE-1800UV",1500,29.3,9,140],
  ] as const).map(([model,ratedFlowLph,powerW,uvPower,recommendedMaxL]):EquipmentProfile=>({id:`jeneca-${model.toLowerCase()}`,category:"filter",brand:"Jeneca",model,specifications:`Kendinden emişli ayarlanabilir UV dış filtre · ${ratedFlowLph} L/saat · ${String(powerW).replace(".",",")} W · UV lambası ${uvPower} W · ${recommendedMaxL} litreye kadar`,ratedFlowLph,powerW,recommendedMaxL,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/478.html",verifiedAt:jenecaRecheckVerifiedAt})),
  ...([[
    "GLB-600",150,3.5],["GLB-800",180,5.5],["GLB-1000",220,7.5],
  ] as const).map(([model,ratedFlowLph,powerW]):EquipmentProfile=>({id:`jeneca-${model.toLowerCase()}`,category:"filter",brand:"Jeneca",model,specifications:`Çok malzemeli kartuşlu, ayarlanabilir iç filtre · ${ratedFlowLph} L/saat · ${String(powerW).replace(".",",")} W`,ratedFlowLph,powerW,sourceUrl:"https://www.aleas.cn/product/484.html",verifiedAt:jenecaRecheckVerifiedAt})),
  {id:"jeneca-ipf-060",category:"filter",brand:"Jeneca",model:"IPF-060",specifications:"Oksijenlendirmeli iç filtre · 500 L/saat · 10 W",ratedFlowLph:500,powerW:10,sourceUrl:"https://www.aleas.cn/product/481.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-080",category:"filter",brand:"Jeneca",model:"IPF-080",specifications:"Çift çıkışlı iç filtre · 800 L/saat · 18 W",ratedFlowLph:800,powerW:18,sourceUrl:"https://www.aleas.cn/product/481.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-180",category:"filter",brand:"Jeneca",model:"IPF-180",specifications:"Çift çıkışlı iki hazneli iç filtre · 1200 L/saat · 25 W",ratedFlowLph:1200,powerW:25,sourceUrl:"https://www.aleas.cn/product/481.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-280",category:"filter",brand:"Jeneca",model:"IPF-280",specifications:"Üç hazneli iç filtre · 1800 L/saat · 30 W",ratedFlowLph:1800,powerW:30,sourceUrl:"https://www.aleas.cn/product/481.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-380",category:"filter",brand:"Jeneca",model:"IPF-380",specifications:"Dört hazneli iç filtre · 2500 L/saat · 40 W",ratedFlowLph:2500,powerW:40,sourceUrl:"https://www.aleas.cn/product/481.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-228",category:"filter",brand:"Jeneca",model:"IPF-228",specifications:"Yağmurlama borulu kompakt iç filtre · 220 L/saat · 4 W · 0,6 m · üretici teknik tablosu PF-228 ön ekini kullanıyor",ratedFlowLph:220,powerW:4,sourceUrl:"https://www.aleas.cn/product/483.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-628",category:"filter",brand:"Jeneca",model:"IPF-628",specifications:"Yağmurlama borulu iç filtre · 450 L/saat · 7 W · 0,95 m · üretici teknik tablosu PF-628 ön ekini kullanıyor",ratedFlowLph:450,powerW:7,sourceUrl:"https://www.aleas.cn/product/483.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-260",category:"filter",brand:"Jeneca",model:"IPF-260",specifications:"Üç aşamalı iç filtre · 400 L/saat · 5 W",ratedFlowLph:400,powerW:5,sourceUrl:"https://www.aleas.cn/product/482.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-360",category:"filter",brand:"Jeneca",model:"IPF-360",specifications:"Üç işlevli iç filtre · 600 L/saat · 8 W",ratedFlowLph:600,powerW:8,sourceUrl:"https://www.aleas.cn/product/482.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-460",category:"filter",brand:"Jeneca",model:"IPF-460",specifications:"Üç işlevli iç filtre · 800 L/saat · 15 W",ratedFlowLph:800,powerW:15,sourceUrl:"https://www.aleas.cn/product/482.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-480",category:"filter",brand:"Jeneca",model:"IPF-480",specifications:"Üç işlevli iç filtre · 1000 L/saat · 20 W",ratedFlowLph:1000,powerW:20,sourceUrl:"https://www.aleas.cn/product/482.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ipf-560",category:"filter",brand:"Jeneca",model:"IPF-560",specifications:"Üç işlevli iç filtre · 1500 L/saat · 25 W",ratedFlowLph:1500,powerW:25,sourceUrl:"https://www.aleas.cn/product/482.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-xp-01a",category:"filter",brand:"Jeneca",model:"XP-01A",specifications:"Düşük su seviyeli kaplumbağa tankı iç filtresi · 90 L/saat · 2,5 W",ratedFlowLph:90,powerW:2.5,sourceUrl:"https://www.aleas.cn/product/697.html",verifiedAt:"2026-09-04"},
  {id:"jeneca-ym-01",category:"filter",brand:"Jeneca",model:"YM-01",specifications:"Harici bir su pompasına bağlanan pasif yüzey yağ filmi emici · kendi motoru ve bağımsız debisi yok · ana filtrenin yerine geçmez",passiveComponent:true,auxiliaryFiltration:true,capacityDataNote:"YM-01 pompasız bir yüzey emiş aksesuarıdır; bağımsız filtre debisi bulunmaz ve ana filtrasyon kapasitesine eklenmez.",sourceUrl:"https://www.aleas.cn/product/518.html",additionalSourceUrls:["https://www.jd.com/hprm/6728f65ec76d345aa3b4.html?electedExtAttrSet=878%2C&extAttrValue=expand_name%2C%4042888%3A%3A878&sort_type=sort_default"],verifiedAt:"2026-09-04"},
  {id:"jeneca-ym-03",category:"filter",brand:"Jeneca",model:"YM-03",specifications:"Motorlu yüzey yağ filmi emici · ana biyolojik filtrenin yerine geçmez · üretici debi ve güç yayımlamamış",auxiliaryFiltration:true,capacityDataNote:"Jeneca/ALEAS ürün sayfası YM-03 için yalnız ölçü veriyor; eski debi, güç ve hacim değerlerinin tek kaynağı yabancı bir satıcıydı. Yardımcı bir yüzey emici olduğu için ana filtrasyon hesabına zaten katılmaz.",sourceUrl:"https://www.aleas.cn/product/518.html",verifiedAt:jenecaRecheckVerifiedAt},
  ...([[
    "GL-3",250,3], ["GL-5",300,3.5], ["GL-7",350,4],
  ] as const).map(([model,ratedFlowLph,powerW]):EquipmentProfile=>({id:`jeneca-${model.toLowerCase()}`,category:"filter",brand:"Jeneca",model,specifications:`Arkadan asılan çok bölmeli iç filtre pompası · ${ratedFlowLph} L/saat · ${String(powerW).replace(".",",")} W`,ratedFlowLph,powerW,sourceUrl:"https://www.aleas.cn/product/485.html",verifiedAt:"2026-09-04"})),
  {id:"jeneca-ipf-338",category:"filter",brand:"Jeneca",model:"IPF-338",specifications:"Yağmurlama borulu iç filtre · 300 L/saat · 5 W · üretici ürün kimliği IPF-338 olmasına rağmen teknik tablo satırında PF-338 ön eki kullanılıyor",ratedFlowLph:300,powerW:5,sourceUrl:"https://www.aleas.cn/product/483.html",additionalSourceUrls:["https://www.oceanoshop.com/filtros-interiores-para-acuarios/2077-filtro-interior-300lh-5w-ipf-338.html","https://www.rsdiscus.com.br/equipamentos/jeneca-filtro-interno-ipf-338-300-l-h-110-v-p"],verifiedAt:"2026-09-04"},
  ...([[
    "GD-400",500,7],["GD-500",500,7],["GD-600",1100,17],
  ] as const).map(([model,ratedFlowLph,powerW]):EquipmentProfile=>({id:`jeneca-${model.toLowerCase()}`,category:"filter",brand:"Jeneca",model,specifications:`Ayarlanabilir çerçeveli üst filtre · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph,powerW,sourceUrl:"https://www.aleas.cn/product/531.html",verifiedAt:jenecaRecheckVerifiedAt})),
  {id:"jeneca-gd-320",category:"filter",brand:"Jeneca",model:"GD-320",specifications:"Ayarlanabilir çerçeveli üst filtre · teknik kaynaklar güç ve debi konusunda çelişkili",adjustableFlow:true,capacityDataNote:"Jeneca/ALEAS üretici kataloğu ve güncel satış kayıtları 4 W yayımlıyor ancak debi vermiyor; bağımsız ürün sayfası D-320 yazımıyla 459 L/saat ve 6 W yayımlıyor. 25 Eylül 2026 denetiminde model etiketi ve güç çelişkisi çözülemedi; otomatik filtrasyon hesabına katılmaz.",sourceUrl:jenecaOfficialTopFilterSource,additionalSourceUrls:["https://www.jd.com/xinghao/9855d3030e59b0d6a562.html","https://cacung.vn/loc-mang-cho-be-ca-loai-dep-jeneca-gd-320-gd-400-gd-600-nhua-abs-ong-cung-chinh-hang"],verifiedAt:"2026-09-25"},
];

const jenecaOfficialUvFilters:EquipmentProfile[]=[
  ...([
    ["XP-U1",200,3.5],["XP-U3",260,4.2],["XP-U5",200,3.5],["XP-U6",260,4.2],
  ] as const).map(([model,ratedFlowLph,powerW]):EquipmentProfile=>({id:`jeneca-${model.toLowerCase()}`,category:"uv",brand:"Jeneca",model,specifications:`Yüzey emişli, ayarlanabilir çok katmanlı dış UV filtre · ${ratedFlowLph} L/saat · ${String(powerW).replace(".",",")} W`,ratedFlowLph,powerW,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/472.html",verifiedAt})),
  {id:"jeneca-uv-02",category:"uv",brand:"Jeneca",model:"UV-02",specifications:"Dış UV filtre ünitesi · 3,5 W · üretici debi yayımlamamış",powerW:3.5,sourceUrl:"https://www.aleas.cn/product/472.html",verifiedAt},
];

const jenecaOfficialExpandedAirPumps:EquipmentProfile[]=[
  {id:"jeneca-ap-601",category:"air_pump",brand:"Jeneca",model:"AP-601",specifications:"Sessiz tek çıkışlı hava motoru · 1,6 L/dakika (96 L/saat) · 1,5 W · 0,01 MPa",ratedFlowLph:96,powerW:1.5,sourceUrl:"https://www.aleas.cn/product/459.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ap-602",category:"air_pump",brand:"Jeneca",model:"AP-602",specifications:"Sessiz çift çıkışlı hava motoru · 2 × 1,6 L/dakika (192 L/saat toplam) · 3 W · 0,01 MPa",ratedFlowLph:192,powerW:3,sourceUrl:"https://www.aleas.cn/product/669.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ap-8806",category:"air_pump",brand:"Jeneca",model:"AP-8806",specifications:"Ayarlanabilir çift çıkışlı hava motoru · 2 × 4,3 L/dakika (516 L/saat toplam) · 4,1 W · 0,022 MPa",ratedFlowLph:516,powerW:4.1,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/657.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ap-10000",category:"air_pump",brand:"Jeneca",model:"AP-10000",specifications:"Ayarlanabilir çift çıkışlı hava motoru · 2 × 3,3 L/dakika (396 L/saat toplam) · 3,3 W · 0,013 MPa",ratedFlowLph:396,powerW:3.3,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/416.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ap-12000",category:"air_pump",brand:"Jeneca",model:"AP-12000",specifications:"Ayarlanabilir çift çıkışlı hava motoru · 2 × 3 L/dakika (360 L/saat toplam) · 4 W · 0,016 MPa",ratedFlowLph:360,powerW:4,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/416.html",verifiedAt:"2026-11-09"},
  {id:"jeneca-ap-15000",category:"air_pump",brand:"Jeneca",model:"AP-15000",specifications:"Ayarlanabilir hava motoru · 6 L/dakika (360 L/saat) · 6 W · 0,02 MPa",ratedFlowLph:360,powerW:6,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/411.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ap-22000",category:"air_pump",brand:"Jeneca",model:"AP-22000",specifications:"Ayarlanabilir çift çıkışlı hava motoru · 2 × 4 L/dakika (480 L/saat toplam) · 8 W · 0,023 MPa · üretici tablosu 8 W, bir satıcı 12 W yazıyor",ratedFlowLph:480,powerW:8,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/411.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ap-30000",category:"air_pump",brand:"Jeneca",model:"AP-30000",specifications:"Ayarlanabilir yüksek çıkışlı hava motoru · 10 L/dakika (600 L/saat) · 10 W · 0,025 MPa",ratedFlowLph:600,powerW:10,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/411.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ap-40000",category:"air_pump",brand:"Jeneca",model:"AP-40000",specifications:"Ayarlanabilir hava motoru · 20 L/dakika (1200 L/saat) · 12 W · 0,025 MPa",ratedFlowLph:1200,powerW:12,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/411.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-db-58",category:"air_pump",brand:"Jeneca",model:"DB-58",specifications:"Ayarlanabilir yüksek çıkışlı yağsız hava motoru · 55 L/dakika (3300 L/saat) · 25 W · 0,045 MPa",ratedFlowLph:3300,powerW:25,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/414.html",additionalSourceUrls:["https://thaiaquariumcenter.tarad.com/products_detail/view/7875835","https://www.acuarioacuaworld.com/aireadores/164-compresor-potente-db-58-55l-.html"],verifiedAt:"2026-08-30"},
  {id:"jeneca-db-21",category:"air_pump",brand:"Jeneca",model:"DB-21",specifications:"Ayarlanabilir düşük sesli hava motoru · 18 L/dakika (1080 L/saat) · 10 W · ≥0,025 MPa",ratedFlowLph:1080,powerW:10,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/701.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-db-31",category:"air_pump",brand:"Jeneca",model:"DB-31",specifications:"Düşük sesli hava motoru · 30 L/dakika (1800 L/saat) · 16 W · ≥0,030 MPa",ratedFlowLph:1800,powerW:16,sourceUrl:"https://www.aleas.cn/product/701.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-db-51",category:"air_pump",brand:"Jeneca",model:"DB-51",specifications:"Profesyonel hava motoru · 51 L/dakika (3060 L/saat) · 25 W · ≥0,030 MPa",ratedFlowLph:3060,powerW:25,sourceUrl:"https://www.aleas.cn/product/701.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-db-81",category:"air_pump",brand:"Jeneca",model:"DB-81",specifications:"Profesyonel hava motoru · 80 L/dakika (4800 L/saat) · 42 W · ≥0,030 MPa",ratedFlowLph:4800,powerW:42,sourceUrl:"https://www.aleas.cn/product/701.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-ap-06",category:"air_pump",brand:"Jeneca",model:"AP-06",specifications:"Ayarlanabilir çift çıkışlı hava motoru · 2 × 7 L/dakika (840 L/saat toplam) · 7 W · 0,02 MPa",ratedFlowLph:840,powerW:7,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/412.html",verifiedAt:"2026-09-04"},
  {id:"jeneca-ap-20000",category:"air_pump",brand:"Jeneca",model:"AP-20000",specifications:"Ayarlanabilir yüksek çıkışlı hava motoru · 8 L/dakika (480 L/saat) · 8 W · 0,023 MPa",ratedFlowLph:480,powerW:8,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/411.html",verifiedAt:"2026-09-04"},
  {id:"jeneca-ap-18000",category:"air_pump",brand:"Jeneca",model:"AP-18000",specifications:"Hava motoru · 8 L/dakika (480 L/saat) · 6 W · 0,018 MPa · 180 × 135 × 95 mm",ratedFlowLph:480,powerW:6,sourceUrl:"https://www.aleas.cn/product/445.html",verifiedAt:"2026-09-04"},
  {id:"jeneca-db-11",category:"air_pump",brand:"Jeneca",model:"DB-11",specifications:"Düşük sesli hava motoru · 11 L/dakika (660 L/saat) · 6,5 W · ≥0,020 MPa",ratedFlowLph:660,powerW:6.5,sourceUrl:"https://www.aleas.cn/product/701.html",verifiedAt:"2026-09-04"},
  {id:"jeneca-db-58-upgrade",category:"air_pump",brand:"Jeneca",model:"DB-58 Upgrade",specifications:"Ayarlanabilir yüksek çıkışlı hava motoru · en fazla 55 L/dakika (3300 L/saat) · en fazla 25 W",ratedFlowLph:3300,powerW:25,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/642.html",additionalSourceUrls:["https://siam-post.com/shopping/product/91159-jeneca-db-31-db-58-db-58upgrade-jeneca-air-pump-diapham-pump-db-58-upgrade-db58-"],verifiedAt:"2026-09-04"},
  {id:"jeneca-db-11-upgrade",category:"air_pump",brand:"Jeneca",model:"DB-11 Upgrade",specifications:"Ayarlanabilir düşük sesli hava motoru · 11 L/dakika (660 L/saat) · 6,5 W · ≥0,020 MPa",ratedFlowLph:660,powerW:6.5,adjustableFlow:true,sourceUrl:"https://gb.aleas.cn/product/644.html",verifiedAt:"2026-09-04"},
  {id:"jeneca-db-21-upgrade",category:"air_pump",brand:"Jeneca",model:"DB-21 Upgrade",specifications:"Ayarlanabilir düşük sesli hava motoru · 18 L/dakika (1080 L/saat) · 10 W · ≥0,025 MPa",ratedFlowLph:1080,powerW:10,adjustableFlow:true,sourceUrl:"https://gb.aleas.cn/product/644.html",verifiedAt:"2026-09-04"},
];

const jenecaOfficialPumpsAndWaveMakers:EquipmentProfile[]=[
  ...([
    ["AH-2000DC",2000,15],["AH-3000DC",3000,20],["AH-4000DC",4000,25],["AH-5500DC",5500,30],["AH-6500DC",6500,40],["AH-8500DC",8500,50],
  ] as const).map(([model,ratedFlowLph,powerW]):EquipmentProfile=>({id:`jeneca-${model.toLowerCase()}`,category:"other",brand:"Jeneca",model,specifications:`Ayarlanabilir sessiz DC devirdaim pompası · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph,powerW,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/447.html",verifiedAt})),
  {id:"jeneca-ah-100000dc-official-label",category:"other",brand:"Jeneca",model:"AH-100000DC (üretici yazımı)",specifications:"Sessiz DC devirdaim pompası · üretici tablosunda model kodu 100000DC, debi 10000 L/saat olarak yayımlanıyor; olası yazım çelişkisi nedeniyle otomatik hesapta kullanılmaz",powerW:65,sourceUrl:"https://www.aleas.cn/product/447.html",verifiedAt},
  {id:"jeneca-ah-12000dc",category:"other",brand:"Jeneca",model:"AH-12000DC",specifications:"Sessiz DC devirdaim pompası · 75 W · üretici tablosundaki 120000 L/saat değeri olası yazım hatası olduğundan debi kullanılmaz",powerW:75,sourceUrl:"https://www.aleas.cn/product/447.html",verifiedAt},
  ...([
    ["ZL-101",4000,8],["ZL-103",5000,12],["ZL-221",8000,16],["ZL-223",12000,24],
  ] as const).map(([model,ratedFlowLph,powerW]):EquipmentProfile=>({id:`jeneca-${model.toLowerCase()}`,category:"other",brand:"Jeneca",model,specifications:`360° dönebilen ayarlanabilir dalga motoru · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph,powerW,adjustableFlow:true,sourceUrl:"https://www.aleas.cn/product/448.html",verifiedAt})),
  ...["PF-7200","PF-5200","HM-9131","HM-8101","HM-6081","HM-5063","HM-4103","HM-3101","HM-2101","DB-5500","DB-5000","DB-4500","DB-3500","DB-3000","DB-2500"].map((model:string)=>({id:`jeneca-${model.toLowerCase()}`,category:"other" as const,brand:"Jeneca",model,specifications:"Tatlı ve tuzlu suya uygun amfibik devirdaim pompası · üretici kategori sayfasında sayısal teknik tablo yayımlanmamış",sourceUrl:jenecaOfficialWaterPumpSource,verifiedAt})),
  ...["AH-07","AH-11","AH-15","AH-20","AH-35","AH-45","AH-60","AH-90","AH-120","PF-1550","PF-2000","PF-3200","PF-3300","PF-3500","PF-228","PF-338","PF-628","PF-9101","PF-9102","PF-9103"].map((model:string)=>({id:`jeneca-submersible-${model.toLowerCase()}`,category:"other" as const,brand:"Jeneca",model,specifications:"Dalgıç/devirdaim su pompası · üretici kategori sayfasında sayısal teknik tablo yayımlanmamış",sourceUrl:jenecaOfficialSubmersibleSource,verifiedAt})),
];

const jenecaOfficialExpandedHeaters:EquipmentProfile[]=[
  // 2026-11-15 tarih yenileme 2 (docs/CATALOG_LOG.md): 640.html tablosunun "Tank capacity" sütunu okundu (50 W 20~30L, 75 W 20~40L, 100 W 30~50L,
  // 200 W 50~100L, 300 W 100~200L); önceki metin "üretici hacim aralığı yayımlamamış" idi. 25 ve 150 W bu okumada çözülmedi.
  ...[25,50,75,100,150,200,300].map((powerW):EquipmentProfile=>{
    const tankL=({50:[20,30],75:[20,40],100:[30,50],200:[50,100],300:[100,200]} as Record<number,[number,number]>)[powerW];
    return {id:`jeneca-al-3201-${powerW}w`,category:"heater",brand:"Jeneca",model:`AL-3201 ${powerW} W`,specifications:`2 mm kalınlaştırılmış kuvars camlı tatlı/tuzlu su ısıtıcısı · ${powerW} W · ${tankL?`${tankL[0]}–${tankL[1]} litre akvaryum için`:"üretici hacim aralığı yayımlamamış"}`,powerW,...(tankL?{recommendedMinL:tankL[0],recommendedMaxL:tankL[1]}:{}),sourceUrl:"https://www.aleas.cn/product/640.html",verifiedAt};
  }),
  ...["SX-388"].flatMap(model=>[1000,1200,1500].map((powerW):EquipmentProfile=>({id:`jeneca-${model.toLowerCase()}-${powerW}w`,category:"heater",brand:"Jeneca",model:`${model} ${powerW} W`,specifications:`Harici dijital kontrol kutulu titanyum ısıtıcı · ${powerW} W · tatlı ve tuzlu su uyumlu · üretici hacim aralığı yayımlamamış`,powerW,sourceUrl:"https://www.aleas.cn/product/641.html",verifiedAt:"2026-08-30"}))),
  // 2026-11-15 tarih yenileme 2 (docs/CATALOG_LOG.md): SX-366 1000/1200/1500 W kayıtları kalıp hatasıydı; 641.html'de SX-366 tablosu yalnız 300, 500 ve
  // 800 W, bu üç güç SX-388 tablosunda. Kullanıcı kayıtları bu kimliklere bağlı olabileceği için kayıtlar kalır, güç çekilir (AL-28 50/100 W düzeni).
  ...[1000,1200,1500].map((powerW):EquipmentProfile=>({id:`jeneca-sx-366-${powerW}w`,category:"heater",brand:"Jeneca",model:`SX-366 ${powerW} W`,specifications:"Harici dijital kontrol kutulu titanyum ısıtıcı · tatlı ve tuzlu su uyumlu · üreticinin SX-366 tablosunda bu güç seçeneği yok",capacityDataNote:"Jeneca/ALEAS SX-366 tablosu yalnız 300, 500 ve 800 W seçeneklerini yayımlıyor; bu güç aynı sayfada SX-388 tablosunda. Güç doğrulanamadığı için otomatik ısıtıcı hesabında kullanılmaz.",sourceUrl:"https://www.aleas.cn/product/641.html",verifiedAt:"2026-08-30"})),
  {id:"jeneca-sx-265-500w",category:"heater",brand:"Jeneca",model:"SX-265 500 W",specifications:"Akvaryum ısıtıcısı · 500 W · üretici hacim aralığı yayımlamamış",powerW:500,sourceUrl:"https://www.aleas.cn/product/464.html",verifiedAt:jenecaRecheckVerifiedAt},
  ...([25,50,100,200,300] as const).map((powerW):EquipmentProfile=>({id:`jeneca-al-22-${powerW}w`,category:"heater",brand:"Jeneca",model:`AL-22 ${powerW} W`,specifications:`Patlamaya dayanıklı kuvars camlı termostatlı akvaryum ısıtıcısı · ${powerW} W · üretici hacim aralığı yayımlamamış`,powerW,sourceUrl:"https://www.aleas.cn/product/458.html",verifiedAt:jenecaRecheckVerifiedAt})),
  ...([300,500] as const).map((powerW):EquipmentProfile=>({id:`jeneca-al-28-${powerW}w`,category:"heater",brand:"Jeneca",model:`AL-28 ${powerW} W`,specifications:`Koruyucu kapaklı, patlamaya dayanıklı kuvars camlı termostatlı akvaryum ısıtıcısı · ${powerW} W · üretici hacim aralığı yayımlamamış`,powerW,sourceUrl:"https://www.aleas.cn/product/456.html",verifiedAt:jenecaRecheckVerifiedAt})),
  ...([50,100] as const).map((powerW):EquipmentProfile=>({id:`jeneca-al-28-${powerW}w`,category:"heater",brand:"Jeneca",model:`AL-28 ${powerW} W`,specifications:"Cam termostatlı akvaryum ısıtıcısı · üreticinin AL-28 tablosunda bu güç seçeneği yok",capacityDataNote:"Jeneca/ALEAS AL-28 sayfası yalnız 200, 300 ve 500 W seçeneklerini yayımlıyor; bu seçeneğin tek kaynağı yabancı bir pazar yeriydi. Güç doğrulanamadığı için otomatik ısıtıcı hesabında kullanılmaz.",sourceUrl:"https://www.aleas.cn/product/456.html",verifiedAt:jenecaRecheckVerifiedAt})),
  ...([
    25,50,100,200,300,
  ] as const).map((powerW):EquipmentProfile=>({id:`jeneca-bx-22-${powerW}w`,category:"heater",brand:"Jeneca",model:`BX-22 ${powerW} W`,specifications:`Darbeye dayanıklı 304 paslanmaz çelik termostatlı ısıtıcı · ${powerW} W · üretici hacim aralığı yayımlamamış`,powerW,sourceUrl:"https://www.aleas.cn/product/454.html",verifiedAt:powerW === 50 || powerW === 100 ? "2026-11-09" : jenecaRecheckVerifiedAt})),
  {id:"jeneca-bx-22-500w",category:"heater",brand:"Jeneca",model:"BX-22 500 W",specifications:"Metal termostatlı ısıtıcı · üreticinin BX-22 tablosunda bu güç seçeneği yok",capacityDataNote:"Jeneca/ALEAS BX-22 sayfası yalnız 25, 50, 100, 200 ve 300 W seçeneklerini yayımlıyor; bu seçeneğin tek kaynağı bir Polonya mağazasıydı. Güç doğrulanamadığı için otomatik ısıtıcı hesabında kullanılmaz.",sourceUrl:"https://www.aleas.cn/product/454.html",verifiedAt:jenecaRecheckVerifiedAt},
  {id:"jeneca-bx-28-500w",category:"heater",brand:"Jeneca",model:"BX-28 500 W",specifications:"Darbeye dayanıklı 304 paslanmaz çelik termostatlı ısıtıcı · 500 W · üretici hacim aralığı yayımlamamış",powerW:500,sourceUrl:"https://www.aleas.cn/product/457.html",verifiedAt:jenecaRecheckVerifiedAt},
  ...([200,300,500] as const).map((powerW):EquipmentProfile=>({id:`jeneca-bx-29-${powerW}w`,category:"heater",brand:"Jeneca",model:`BX-29 ${powerW} W`,specifications:`Akvaryum ısıtıcısı · ${powerW} W · üretici hacim aralığı yayımlamamış`,powerW,sourceUrl:"https://www.aleas.cn/product/452.html",verifiedAt:jenecaRecheckVerifiedAt})),
];

const jenecaOfficialExpandedLighting:EquipmentProfile[]=[
  ...["SZ-40D","SZ-50D","SZ-60D"].map((model):EquipmentProfile=>({id:`jeneca-light-${model.toLowerCase()}`,category:"lighting",brand:"Jeneca",model,specifications:"Üretici kataloğundaki akvaryum LED aydınlatması · güç/uzunluk varyant tablosu yayımlanmamış",sourceUrl:jenecaOfficialLightSource,verifiedAt})),
  // 2026-11-15 tarih yenileme 2 (docs/CATALOG_LOG.md): modellerin kendi sayfalarının tablosu ve resimleri okundu; önceki metin "güç/uzunluk varyant tablosu
  // yayımlanmamış" ve kaynak liste sayfası /product/45/ idi. T8/T12 serileri tek kayıt olduğu için güç alanı yazılmadı; X5'in gücü sayfada çelişkili (karar 0019).
  ...([
    ["T8-LY","Arowana (ejder balığı) için özel LED aydınlatma (T8) · üretici tablosunda boy boy: T8-LY600–T8-LY1800, 530–1680 mm, 10–28 W",499,null],
    ["T8-YW","Papağan balığı için özel LED aydınlatma (T8) · üretici tablosunda boy boy: T8-YW600–T8-YW1500, 520–1420 mm, 12,8–35,6 W",496,null],
    ["T8-JL","Koi balığı için özel LED aydınlatma (T8) · üretici tablosunda boy boy: T8-JL600–T8-JL1800, 530–1680 mm, 8–28 W",497,null],
    ["T8-BS","Renk değiştiren, anahtarlı LED aydınlatma (T8) · üretici tablosunda boy boy: T8-BS600–T8-BS1800, 530–1680 mm, 12–28 W",498,null],
    ["T12-LY","Arowana (ejder balığı) için özel LED aydınlatma (T12, 4–8 sıra LED) · üretici tablosunda boy boy: T12-LY800–T12-LY1800, 720 mm'den başlayan boylar, 22–58 W",501,null],
    ["T12-JL","Koi balığı için özel LED aydınlatma (T12, 4–8 sıra LED) · üretici tablosunda boy boy: T12-JL800–T12-JL1800, 720–1700 mm, 24–58 W",500,null],
    ["X1","Klipsli akvaryum LED lambası (mavi ve beyaz ışık) · 4 W · DC 5 V · 20–35 cm akvaryum boyu için · cam kalınlığı en çok 5 mm",502,4],
    ["X3","Klipsli akvaryum LED lambası (süper beyaz ışık) · 5 W · 15–40 cm akvaryum boyu için · cam kalınlığı en çok 5 mm",504,5],
    ["X5","Klipsli akvaryum LED lambası · 20–50 cm akvaryum boyu için · güç üretici sayfasında çelişkili (8 W ve 10 W)",503,null],
    ["D3","Yeşil ve beyaz LED'li akvaryum aydınlatması · 3,8 W · DC 12 V · 20–35 cm akvaryum boyu için · cam kalınlığı en çok 5 mm",506,3.8],
    ["D5","Yeşil ve beyaz LED'li akvaryum aydınlatması · 7,5 W · DC 12 V · 30–40 cm akvaryum boyu için · cam kalınlığı en çok 5 mm",506,7.5],
    ["D7","Yeşil ve beyaz LED'li akvaryum aydınlatması · 7,5 W · DC 12 V · 40–50 cm akvaryum boyu için · cam kalınlığı en çok 5 mm",506,7.5],
  ] as const).map((entry):EquipmentProfile=>({id:`jeneca-light-${entry[0].toLowerCase()}`,category:"lighting",brand:"Jeneca",model:entry[0],specifications:entry[1],...(entry[3]!=null?{powerW:entry[3]}:{}),sourceUrl:`https://www.aleas.cn/product/${entry[2]}.html`,verifiedAt})),
];

const jenecaOfficialAirStones:EquipmentProfile[]=[
  ...["AS-01","Q-40","Q-60","Q-80","Q-100","Q-120","Q-150","A-50","A-80","A-100","A-100F"].map((model):EquipmentProfile=>({id:`jeneca-air-stone-${model.toLowerCase()}`,category:"other",brand:"Jeneca",model,specifications:"Hava motoruyla kullanılan nano hava taşı/difüzörü",requiresAirPump:true,sourceUrl:jenecaOfficialAirStoneSource,verifiedAt})),
];

const jenecaOfficialAccessories:EquipmentProfile[]=[
  ...["AS-715","AS-615A","AS-666","AS-666B","AS-888","AS-999","AS-777","ST-03","ST-06","F-8805","AD-2T","AD-3T","AD-4T","AD-6T","AD-8T","F-15","F-21","F-29","F-35","CL-01","CL-02","CL-03","CL-04","SD-01","WGD-02","GLB-05","GLB-06","GLB-06B","GLB-07","CV-B","CV-C","CR-250","CR-500","CR-1000 SALT","AC-168","FN-030","FN-040","FN-050","FN-060","FN-080","FN-100","FN-120","Bio-S","Bio-L","BM-101","BM-102","BM-103","BM-104","JOINT-12","ACV-01","ACV-02","DF-1516","DF-1526","FH-S","FH-M","FH-D","AT-07","MM-30","MM-31","MM-32","MM-32D","DSQ-02","DSQ-03","SB-6717","AT-040","AT-050","AT-070","AT-080","AT-27W","AT-37W","AT-48W","AT-27Z","ST-37Z","AT-48Z","AS-59","AS-60","AS-53","AS-16","AS-23","AS-29","AS-555","AS-320","AS-323","AS-325","MB-S","MB-M","MB-L","FMB-03","FMB-06","FMB-09","CL-05","CL-06","CL-07","CL-08","FS-13","GLB-01","GLB-02","GLB-03","GLB-04"].map((listed):EquipmentProfile=>{
    // 2026-11-15 tarih yenileme 2: üreticinin listesi "Aquarium Tongs | AT-27Z/37Z/48Z" yazıyor; "ST-37Z" yazım hatasıydı. Kimlik kullanıcı kayıtları için
    // aynı kalır, eski ad eş ad olarak aramada ve marka + model eşlemesinde kalır (karar 0038).
    const model=listed==="ST-37Z"?"AT-37Z":listed;
    return {id:`jeneca-accessory-${listed.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"other",brand:"Jeneca",model,...(listed===model?{}:{aliases:[listed]}),specifications:"Jeneca resmî katalogdaki akvaryum bakım/kurulum aksesuarı",sourceUrl:jenecaOfficialAccessorySource,verifiedAt:model === "AS-16" || model === "CL-05" ? "2026-11-09" : verifiedAt};
  }),
];

const eurostarFilters: EquipmentProfile[] = [
  { id:"eurostar-hbl802", category:"filter", brand:"Eurostar", model:"HBL802", specifications:"Beş bölmeli ayarlanabilir askı filtre · 500 L/saat · 6 W · 60–100 litre", ratedFlowLph:500, powerW:6, recommendedMinL:60, recommendedMaxL:100, adjustableFlow:true, sourceUrl:"https://atakanpetshop.com/eurostar-hbl802-aski-filtre-500l-h-6w", verifiedAt:"2026-08-25" },
  { id:"eurostar-ege-sp200", category:"filter", brand:"Eurostar", model:"Ege SP200", specifications:"Kompakt iç filtre · 200 L/saat · 2 W", ratedFlowLph:200, powerW:2, sourceUrl:"https://www.hepsiburada.com/eurostar-ege-sp200-ic-filtre-200-lth-2w-p-HBV000001V3ZE", verifiedAt:"2026-08-18" },
  { id:"eurostar-ege-sp300", category:"filter", brand:"Eurostar", model:"Ege SP300", specifications:"Ayarlanabilir çıkışlı kompakt iç filtre · 300 L/saat · 2 W · 30–60 litre", ratedFlowLph:300, powerW:2, recommendedMinL:30, recommendedMaxL:60, adjustableFlow:true, sourceUrl:"https://www.akvaryem.com.tr/urun/eurostar-ege-sp300-ic-filtre-300-lt-h-2w", verifiedAt:"2026-08-25" },
  { id:"eurostar-ege-400", category:"filter", brand:"Eurostar", model:"Ege 400", specifications:"Mekanik ve biyolojik temizlik ile oksijenlendirme sağlayan iç filtre · 400 L/saat · 4 W · 40–100 litre", ratedFlowLph:400, powerW:4, recommendedMinL:40, recommendedMaxL:100, sourceUrl:"https://www.akvaryem.com.tr/urun/eurostar-ege-400-ic-filtre-400lt-saat-4w", verifiedAt:"2026-08-25" },
  { id:"eurostar-ege-500", category:"filter", brand:"Eurostar", model:"Ege 500", specifications:"Mekanik ve biyolojik temizlik ile oksijenlendirme sağlayan iç filtre · 500 L/saat · 6 W · 40–100 litre", ratedFlowLph:500, powerW:6, recommendedMinL:40, recommendedMaxL:100, sourceUrl:"https://www.akvaryem.com.tr/urun/eurostar-ege-500-ic-filtre-500lt-saat-6w", verifiedAt:"2026-08-25" },
  { id:"eurostar-ege-w550", category:"filter", brand:"Eurostar", model:"Ege W550", specifications:"Karbon ve sünger medyalı, oksijenlendirmeli iç filtre · 550 L/saat · 10 W", ratedFlowLph:550, powerW:10, sourceUrl:"https://www.akvaryem.com.tr/urun/eurostar-ege-w550-ic-filtre-550-lt-h-10w", verifiedAt:"2026-08-25" },
  { id:"eurostar-ege-2200f", category:"filter", brand:"Eurostar", model:"Ege 2200F", specifications:"İç filtre · 1000 L/saat · 20 W", ratedFlowLph:1000, powerW:20, sourceUrl:"https://www.akakce.com/akvaryum-filtresi/eurostar.html", verifiedAt:"2026-08-18" },
  { id:"eurostar-marmara-single", category:"air_pump", brand:"Eurostar", model:"Marmara Tek Çıkış", specifications:"Tek çıkışlı hava motoru · 3,5 L/dakika · 3 W", ratedFlowLph:210, powerW:3, sourceUrl:"https://www.petcanlar.com/akvaryum-hava-motorlari", verifiedAt:"2026-08-18" },
  { id:"eurostar-marmara-double", category:"air_pump", brand:"Eurostar", model:"Marmara Çift Çıkış", specifications:"Çift çıkışlı hava motoru · 2 × 4 L/dakika · 5 W", ratedFlowLph:480, powerW:5, sourceUrl:"https://www.petcanlar.com/akvaryum-hava-motorlari", verifiedAt:"2026-08-18" },
  { id:"eurostar-sponge-production-small", category:"filter", brand:"Eurostar", model:"Sünger Üretim Filtresi Small", specifications:"Hava motoru veya filtre emiş hattıyla çalışan ağırlıklı sünger filtre · Small", requiresAirPump:true, sourceUrl:"https://atakanpetshop.com/eurostar-sunger-uretim-filtresi-medium", verifiedAt },
  { id:"eurostar-sponge-production-medium", category:"filter", brand:"Eurostar", model:"Sünger Üretim Filtresi Medium", specifications:"Hava motoru veya filtre emiş hattıyla çalışan ağırlıklı sünger filtre · 12 cm çap · 10 cm yükseklik", requiresAirPump:true, sourceUrl:"https://atakanpetshop.com/eurostar-sunger-uretim-filtresi-medium", verifiedAt:"2026-11-09" },
  { id:"eurostar-sponge-production-large", category:"filter", brand:"Eurostar", model:"Sünger Üretim Filtresi Large", specifications:"Hava motoru veya filtre emiş hattıyla çalışan ağırlıklı sünger filtre · Large", requiresAirPump:true, sourceUrl:"https://atakanpetshop.com/eurostar-sunger-uretim-filtresi-medium", verifiedAt },
  { id:"eurostar-motorized-sponge-medium", category:"filter", brand:"Eurostar", model:"Motorlu Pipo Filtre Medium", specifications:"Kendinden motorlu, filtre medyası hazneli sünger filtre · 5 W · ürün kodu 452-SG-YU228C-1 · barkod 1452000189084 · 17,5 × 23 cm · 5 × 12 cm sünger", powerW:5, capacityDataNote:"2026-09-25 yeniden denetiminde Türkiye yetkili satıcısı 5 W güç, ürün kodu, barkod ve ölçüleri doğruladı; su debisi veya önerilen hacim yayımlanmadı. Farklı marka/voltajla satılan YU228C türevlerinden değer aktarılmadığı için otomatik kapasite hesabına katılmaz.", sourceUrl:"https://atakanpetshop.com/eurostar-motorlu-pipo-filtre---filtre-malzemeli-medium-5w", additionalSourceUrls:["https://www.egeakvaryum.com/eurostar-5w-motorlu-pipo-filtre-malzemeli-medium"], verifiedAt:"2026-09-25" },
  { id:"eurostar-motorized-sponge-large", category:"filter", brand:"Eurostar", model:"Motorlu Pipo Filtre Large", specifications:"Kendinden motorlu, filtre medyası hazneli sünger filtre · 5 W · ürün kodu 452-SG-YU229C-1 · barkod 1452000189077 · 18,5 × 25 cm · 6 × 13 cm sünger", powerW:5, capacityDataNote:"2026-09-25 yeniden denetiminde Türkiye yetkili satıcısı 5 W güç, ürün kodu, barkod ve ölçüleri doğruladı; su debisi veya önerilen hacim yayımlanmadı. Farklı marka/voltajla satılan YU229C türevlerinden değer aktarılmadığı için otomatik kapasite hesabına katılmaz.", sourceUrl:"https://atakanpetshop.com/eurostar-motorlu-pipo-filtre---filtre-malzemeli-large-5w", additionalSourceUrls:["https://akvaryumbalikavm.com.tr/eurostar-motorlu-pipo-filtre-filtre-malzemeli-large-5w"], verifiedAt:"2026-09-25" },
  { id:"eurostar-cleaning-set-4", category:"other", brand:"Eurostar", model:"Akvaryum Temizlik Seti 4'lü", specifications:"9/12, 12/16 ve 16/22 mm boru-hortum sistemleri için dört farklı boy fırça", sourceUrl:"https://atakanpetshop.com/eurostar-akvaryum-temizlik-seti-4-lu", verifiedAt:"2026-08-25" },
  { id:"eurostar-cleaning-set-5", category:"other", brand:"Eurostar", model:"Akvaryum Temizlik Seti 5'li", specifications:"Jilet, sünger, tırmık, döner keçe ve kepçe başlıklı uzatılabilir bakım seti · 78 cm'ye kadar", sourceUrl:"https://atakanpetshop.com/eurostar-akvaryum-temizlik-seti-5-li", verifiedAt:"2026-08-25" },
  { id:"eurostar-glass-surface-intake-13", category:"other", brand:"Eurostar", model:"Cam Yüzey Emiş Borusu 13 mm", specifications:"Yüzey filmi ve su emişini birleştiren cam boru · 13 mm · 12/16 mm hortum uyumlu", sourceUrl:"https://atakanpetshop.com/eurostar-cam-yuzey-emis-borusu-13mm-452-yd-ymj13", verifiedAt:"2026-08-25" },
  { id:"eurostar-glass-surface-intake-17", category:"other", brand:"Eurostar", model:"Cam Yüzey Emiş Borusu 17 mm", specifications:"Yüzey filmi ve su emişini birleştiren cam boru · 17 mm · 16/22 mm hortum uyumlu", sourceUrl:"https://atakanpetshop.com/eurostar-cam-yuzey-emis-borusu-17mm-452-yd-ymj17", verifiedAt:"2026-08-25" },
  { id:"eurostar-glass-intake-13", category:"other", brand:"Eurostar", model:"Cam Emiş Borusu 13 mm", specifications:"Dış filtreler için şeffaf cam emiş borusu · 13 mm", sourceUrl:"https://atakanpetshop.com/eurostar-cam-emis-borusu-13mm", verifiedAt:"2026-08-25" },
  { id:"eurostar-glass-intake-17", category:"other", brand:"Eurostar", model:"Cam Emiş Borusu 17 mm", specifications:"Dış filtreler için şeffaf cam emiş borusu · 17 mm", sourceUrl:"https://atakanpetshop.com/eurostar-cam-emis-borusu-17mm", verifiedAt:"2026-08-25" },
  { id:"eurostar-digital-adhesive-thermometer", category:"other", brand:"Eurostar", model:"Dijital Yapışkan Termometre", specifications:"Akvaryum camının dış yüzeyinden sıcaklık takibi sağlayan yapışkan dijital termometre", sourceUrl:"https://atakanpetshop.com/eurostar-dijital-yapiskan-termometre", verifiedAt:"2026-08-25" },
  { id:"eurostar-glass-thermometer-yellow-thin", category:"other", brand:"Eurostar", model:"Cam Derece Sarı İnce", specifications:"İnce cam akvaryum termometresi · ürün kodu 452-1600 · barkod 8681144116004", sourceUrl:"https://atakanpetshop.com/eurostar-cam-derece-sari-ince-452-1600", verifiedAt:"2026-09-09" },
  { id:"eurostar-glass-thermometer-yellow-6", category:"other", brand:"Eurostar", model:"Sarı Cam Derece 6 cm", specifications:"Kompakt cam akvaryum termometresi · 6 cm · ürün kodu 452-YD-H060 · barkod 6500252930604", sourceUrl:"https://atakanpetshop.com/eurostar-sari-cam-derece-6cm-452-yd-h060", verifiedAt:"2026-09-09" },
  { id:"eurostar-hose-cleaning-brush-48", category:"other", brand:"Eurostar", model:"Hortum İçi Temizleme Harbisi 48 cm", specifications:"Akvaryum hortumlarının iç yüzeyini temizlemek için esnek harbi · 48 cm · ürün kodu 452-SG-SDTB48CM · barkod 8681144116110", sourceUrl:"https://atakanpetshop.com/eurostar-hortum-ici-temizleme-harbisi-48cm", verifiedAt:"2026-09-09" },
  { id:"eurostar-mangrove-decor-m", category:"other", brand:"Eurostar", model:"Mangrove Akvaryum Dekoru M", specifications:"Doğal Mangrove kökü akvaryum dekoru · 20–30 cm · ürün kodu 990-K0000M · barkod 1990000229701", sourceUrl:"https://atakanpetshop.com/eurostar-mangrove-akvaryum-dekoru-m-20-30-cm-990-k0000m", verifiedAt:"2026-09-09" },
  { id:"eurostar-mangrove-decor-l", category:"other", brand:"Eurostar", model:"Mangrove Akvaryum Dekoru L", specifications:"Doğal Mangrove kökü akvaryum dekoru · 30–40 cm · ürün kodu 990-K0000L · barkod 1990000229909", sourceUrl:"https://atakanpetshop.com/eurostar-mangrove-akvaryum-dekoru-l-30-40-cm-990-k0000l", verifiedAt:"2026-09-09" },
  { id:"eurostar-snail-trap-large", category:"other", brand:"Eurostar", model:"Salyangoz Kapanı Large", specifications:"İstenmeyen akvaryum salyangozlarını yemle toplamak için büyük boy kapan · 4 cm taban çapı · 4 cm yükseklik", sourceUrl:"https://atakanpetshop.com/eurostar-salyangoz-kapani-large", verifiedAt:"2026-08-25" },
  { id:"eurostar-digital-thermometer", category:"other", brand:"Eurostar", model:"Dijital Termometre", specifications:"Akvaryum su sıcaklığını izlemek için dijital termometre", sourceUrl:"https://www.akvaryumexpress.com/eurostar/sayfa/2", verifiedAt:"2026-08-25" },
  { id:"eurostar-multifunction-breeder", category:"other", brand:"Eurostar", model:"Plastik Multi Fonksiyon Yavruluk", specifications:"Yavru balık ayırma ve doğum sürecinde kullanım için çok işlevli plastik yavruluk", sourceUrl:"https://www.akvaryumexpress.com/eurostar/sayfa/2", verifiedAt:"2026-08-25" },
  { id:"eurostar-feeding-square-10", category:"other", brand:"Eurostar", model:"Plastik Yemleme Aparatı 10 × 10 cm", specifications:"Yüzen yemlerin dağılmasını sınırlayan kare yemleme çerçevesi · 10 × 10 cm", sourceUrl:"https://www.akvaryumexpress.com/eurostar/sayfa/2", verifiedAt:"2026-08-25" },
  { id:"eurostar-curved-tweezers-48", category:"other", brand:"Eurostar", model:"Paslanmaz Çelik Kıvrımlı Maşa 48 cm", specifications:"Akvaryum bitkisi dikimi ve bakım için paslanmaz çelik kıvrımlı maşa · 48 cm", sourceUrl:"https://www.akvaryumexpress.com/eurostar/sayfa/2", verifiedAt:"2026-08-25" },
  { id:"eurostar-curved-scissors-27", category:"other", brand:"Eurostar", model:"Paslanmaz Çelik Kıvrımlı Makas 27 cm", specifications:"Bitkili akvaryum budaması için paslanmaz çelik kıvrımlı makas · 27 cm", sourceUrl:"https://www.akvaryumexpress.com/ista-akvaryum-urunleri/sayfa/", verifiedAt:"2026-08-25" },
];

const xlproSource = "https://www.akvaryumexpress.com/xlpro";
const xlproFilters: EquipmentProfile[] = [
  {id:"xlpro-230-mini",category:"filter",brand:"XLPro",model:"MINI-230",specifications:"Mini dış filtre · 210 L/saat · 1,7 W",ratedFlowLph:210,powerW:1.7,sourceUrl:"https://www.dogasan.com.tr/xlpro-230-mini-selale-filtre-210-lt-h",verifiedAt},
  {id:"xlpro-mini-500",category:"filter",brand:"XLPro",model:"MINI-500",specifications:"Mini dış filtre · 510 L/saat · 6,9 W · 100 litreye kadar",ratedFlowLph:510,powerW:6.9,recommendedMaxL:100,sourceUrl:"https://atakanpetshop.com/xlpro-500-mini-dis-filtre-510l-s",verifiedAt:"2026-11-09"},
  {id:"xlpro-500at-mini",category:"filter",brand:"XLPro",model:"MINI-500AT",specifications:"Yüzey emicili mini dış filtre · 450 L/saat · 100 litreye kadar",ratedFlowLph:450,recommendedMaxL:100,sourceUrl:"https://akvaryumbalikavm.com.tr/xlpro-500at-mini-dis-filtre-450l-s",verifiedAt:"2026-08-26"},
  {id:"xlpro-ex-1000",category:"filter",brand:"XLPro",model:"EX-1000",specifications:"Dört sepetli dış filtre · 1000 L/saat · 22 W · 200 litreye kadar",ratedFlowLph:1000,powerW:22,recommendedMaxL:200,sourceUrl:"https://atakanpetshop.com/xlpro-ex-1000-dis-filtre-1000lh-dolu-xpef001",verifiedAt:"2026-08-24"},
  {id:"xlpro-ex-1200",category:"filter",brand:"XLPro",model:"EX-1200",specifications:"Dört sepetli dış filtre · 1200 L/saat · 28 W · 280 litreye kadar",ratedFlowLph:1200,powerW:28,recommendedMaxL:280,sourceUrl:"https://atakanpetshop.com/xlpro-ex-1200-dis-filtre-1200lh-dolu-xpef002",verifiedAt:"2026-08-24"},
  {id:"xlpro-ex-1500",category:"filter",brand:"XLPro",model:"EX-1500",specifications:"Beş sepetli dış filtre · 1500 L/saat · 36 W · 300 litreye kadar",ratedFlowLph:1500,powerW:36,recommendedMaxL:300,sourceUrl:"https://www.akvaryumexpress.com/xlpro-ex-1500-dis-filtre-1500l-h-dolu",verifiedAt:"2026-08-24"},
];

const xlproDistributorBase = "https://bayi.bursapet.com.tr/akvaryum/akvaryum-aksesuarlari/yedek-parca-ve-sarf-malzemeler";
const xlproReplacementParts: EquipmentProfile[] = [
  {id:"xlpro-intake-strainer-st06776",category:"other",brand:"XLPro",model:"Dış Filtre Emiş Süzgeci Yedek Parça",specifications:"XLPro dış filtreler için pasif emiş süzgeci · stok kodu ST06776 · barkod 8690000432929",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-dis-filtre-emis-suzgeci-yedek-parca`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1200-1500-rotor-st06778",category:"other",brand:"XLPro",model:"EX-1200/1500 Yedek Mıknatıs / Pervane ve Mil",specifications:"EX-1200 ve EX-1500 dış filtreler için rotor yedek parçası · distribütör kaydı 'mıknatıs', AkvaryumExpress kaydı 'pervane ve mili' adıyla yayımlıyor · stok kodu ST06778 · barkod 8690000432943",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-12001500-dis-filtre-yedek-miknatis`,additionalSourceUrls:["https://www.akvaryumexpress.com/xlpro-ex-1200-1500-dis-filtre-pervane-ve-mili"],verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1500-valve-st06769",category:"other",brand:"XLPro",model:"EX-1500 Yedek Vana Takımı",specifications:"EX-1500 dış filtre için vana/musluk takımı · yalnız kırmızı-siyah yeni kasa ile uyumlu; gri kasa ile uyumlu değil · stok kodu ST06769 · barkod 8690000432851",passiveComponent:true,sourceUrl:"https://www.akvaryumexpress.com/xlpro-ex-1500-dis-filtre-yedek-vana-takimi",additionalSourceUrls:["https://bettamarketim.com.tr/xlpro-ex-1500-dis-filtre-yedek-vana-takimi-yeni-seri"],verifiedAt:"2026-09-20"},
  {id:"xlpro-side-clips-st06779",category:"other",brand:"XLPro",model:"Dış Filtre Yan Yedek Klipsi 2'li",specifications:"XLPro dış filtreler için iki adet pasif yan klips · stok kodu ST06779 · barkod 8690000432950",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-dis-filtre-yan-yedek-klipsi-2li`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1000-magnet-st06777",category:"other",brand:"XLPro",model:"EX-1000 Yedek Mıknatıs",specifications:"EX-1000 dış filtre için pasif rotor mıknatısı · stok kodu ST06777 · barkod 8690000432936",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-1000-dis-filtre-yedek-miknatis`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1000-1200-valve-st06768",category:"other",brand:"XLPro",model:"EX-1000/1200 Yedek Vana Takımı",specifications:"EX-1000 ve EX-1200 dış filtrelerin yeni serileri için vana takımı · stok kodu ST06768 · barkod 8690000432844",passiveComponent:true,sourceUrl:"https://www.akvaryumexpress.com/xlpro-ex-1000-1200-dis-filtre-yedek-vana-takimi",verifiedAt:"2026-09-20"},
  {id:"xlpro-mini230-canister-st07655",category:"other",brand:"XLPro",model:"MINI-230 Yedek Çanak",specifications:"MINI-230 mini dış filtre için pasif yedek çanak/gövde · stok kodu ST07655 · barkod 8690000437429",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-mini-230-mini-dis-filtre-yedek-canak`,verifiedAt:"2026-09-20"},
  {id:"xlpro-mini500-canister-st07656",category:"other",brand:"XLPro",model:"MINI-500 Yedek Çanak",specifications:"MINI-500 mini dış filtre için pasif yedek çanak/gövde · stok kodu ST07656 · barkod 8690000437436",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-mini-500-mini-dis-filtre-yedek-canak`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1000-1200-spraybar-st06780",category:"other",brand:"XLPro",model:"EX-1000/1200 Delikli Fıskiye Çubuk",specifications:"EX-1000 ve EX-1200 dış filtreler için pasif su çıkış fıskiye çubuğu · stok kodu ST06780 · barkod 8690000432967",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-10001200-delikli-fiskiye-cubuk`,verifiedAt:"2026-09-20"},
  {id:"xlpro-mini230-head-st07663",category:"other",brand:"XLPro",model:"MINI-230 Yedek Dış Filtre Kafası",specifications:"MINI-230 mini dış filtre için yedek motor kafası; tek başına tam filtre değildir ve kapasite hesabına katılmaz · stok kodu ST07663 · barkod 8690000437504",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-mini-230-yedek-dis-filtre-kafasi`,verifiedAt:"2026-09-20"},
  {id:"xlpro-mini500at-canister-st07657",category:"other",brand:"XLPro",model:"MINI-500AT Yedek Çanak",specifications:"MINI-500AT mini dış filtre için pasif yedek çanak/gövde · stok kodu ST07657 · barkod 8690000437443",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-mini-500at-mini-dis-filtre-yedek-canak`,verifiedAt:"2026-09-20"},
  {id:"xlpro-mini500-head-st07661",category:"other",brand:"XLPro",model:"MINI-500 Yedek Dış Filtre Kafası",specifications:"MINI-500 mini dış filtre için yedek motor kafası; tek başına tam filtre değildir ve kapasite hesabına katılmaz · stok kodu ST07661 · barkod 8690000437481",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-mini-500-yedek-dis-filtre-kafasi`,verifiedAt:"2026-09-20"},
  {id:"xlpro-mini500at-head-st07662",category:"other",brand:"XLPro",model:"MINI-500AT Yedek Dış Filtre Kafası",specifications:"MINI-500AT mini dış filtre için yedek motor kafası; tek başına tam filtre değildir ve kapasite hesabına katılmaz · stok kodu ST07662 · barkod 8690000437498",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-mini-500at-yedek-dis-filtre-kafasi`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1500-canister-st06772",category:"other",brand:"XLPro",model:"EX-1500 Yedek Çanak",specifications:"EX-1500 dış filtre için pasif yedek çanak/gövde · stok kodu ST06772 · barkod 8690000432882",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-1500-dis-filtre-yedek-canak`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1200-head-st07659",category:"other",brand:"XLPro",model:"EX-1200 Yedek Dış Filtre Kafası",specifications:"EX-1200 dış filtre için yedek motor kafası; tek başına tam filtre değildir ve kapasite hesabına katılmaz · stok kodu ST07659 · barkod 8690000437467",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-1200-yedek-dis-filtre-kafasi`,verifiedAt:"2026-09-20"},
  {id:"xlpro-elbow-small-st06774",category:"other",brand:"XLPro",model:"12/16 Dirsek Boru Yedek Parça Small",specifications:"12/16 mm dış filtre hortum sistemi için pasif dirsek boru · stok kodu ST06774 · barkod 8690000432905",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-1216-dirsek-boru-yedek-parca-small`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1000-head-st07658",category:"other",brand:"XLPro",model:"EX-1000 Yedek Dış Filtre Kafası",specifications:"EX-1000 dış filtre için yedek motor kafası; tek başına tam filtre değildir ve kapasite hesabına katılmaz · stok kodu ST07658 · barkod 8690000437450",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-1000-yedek-dis-filtre-kafasi`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1000-canister-st06770",category:"other",brand:"XLPro",model:"EX-1000 Yedek Çanak",specifications:"EX-1000 dış filtre için pasif yedek çanak/gövde · stok kodu ST06770 · barkod 8690000432868",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-1000-dis-filtre-yedek-canak`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1500-head-st07660",category:"other",brand:"XLPro",model:"EX-1500 Yedek Dış Filtre Kafası",specifications:"EX-1500 dış filtre için yedek motor kafası; tek başına tam filtre değildir ve kapasite hesabına katılmaz · stok kodu ST07660 · barkod 8690000437474",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-1500-yedek-dis-filtre-kafasi`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1200-canister-st06771",category:"other",brand:"XLPro",model:"EX-1200 Yedek Çanak",specifications:"EX-1200 dış filtre için pasif yedek çanak/gövde · stok kodu ST06771 · barkod 8690000432875",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-1200-dis-filtre-yedek-canak`,verifiedAt:"2026-09-20"},
  {id:"xlpro-head-gasket-st06773",category:"other",brand:"XLPro",model:"EX-1000/1200/1500 Yedek Kafa Contası",specifications:"EX-1000, EX-1200 ve EX-1500 dış filtreler için pasif kafa contası · stok kodu ST06773 · barkod 8690000432899",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-100012001500-dis-filtre-yedek-kafa-contasi`,verifiedAt:"2026-09-20"},
  {id:"xlpro-elbow-large-st06775",category:"other",brand:"XLPro",model:"16/22 Dirsek Boru Yedek Parça Large",specifications:"16/22 mm dış filtre hortum sistemi için pasif dirsek boru · stok kodu ST06775 · barkod 8690000432912",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-1622-dirsek-boru-yedek-parca-large`,verifiedAt:"2026-09-20"},
  {id:"xlpro-ex1500-spraybar-st06781",category:"other",brand:"XLPro",model:"EX-1500 Delikli Fıskiye Çubuk",specifications:"EX-1500 dış filtre için pasif su çıkış fıskiye çubuğu · stok kodu ST06781 · barkod 8690000432974",passiveComponent:true,sourceUrl:`${xlproDistributorBase}/prd-xlpro-ex-1500-delikli-fiskiye-cubuk`,verifiedAt:"2026-09-20"},
];

const ejetSource = "https://atakanpetshop.com/ejet";
const ejetFilters: EquipmentProfile[] = [
  {id:"ejet-3358",category:"filter",brand:"Ejet",model:"3358",specifications:"İki sepetli dış filtre · güncel yetkili satıcı 750 L/saat, diğer satıcı başlığı 1000 L/saat · güvenli hesap değeri 750 L/saat · 7,6 W · 100–150 litre",ratedFlowLph:750,powerW:7.6,recommendedMinL:100,recommendedMaxL:150,sourceUrl:"https://atakanpetshop.com/ejet-3358-dis-filtre-750-l-h",verifiedAt:"2026-08-25"},
  {id:"ejet-3368",category:"filter",brand:"Ejet",model:"3368",specifications:"Üç sepetli dış filtre · debi mağaza sayfasında çelişkili (başlık 1650 L/saat, açıklama 1400 L/saat) · 7,6 W · 200–250 litre",powerW:7.6,recommendedMinL:200,recommendedMaxL:250,sourceUrl:"https://atakanpetshop.com/ejet-3368-dis-filtre-1650-l-h",verifiedAt:"2026-10-30"},
  {id:"ejet-3378",category:"filter",brand:"Ejet",model:"3378",specifications:"Dört sepetli dış filtre · debi mağaza sayfasında çelişkili (başlık 1850 L/saat, açıklama 1750 L/saat) · 12 W · 300–400 litre",powerW:12,recommendedMinL:300,recommendedMaxL:400,sourceUrl:"https://atakanpetshop.com/ejet-3378-dis-filtre-1850-l-h",verifiedAt:"2026-10-30"},
  {id:"ejet-3388",category:"filter",brand:"Ejet",model:"3388",specifications:"Beş sepetli dış filtre · debi mağaza sayfasında çelişkili (başlık 2000 L/saat, açıklama 1910 L/saat) · 15 W · 350–450 litre",powerW:15,recommendedMinL:350,recommendedMaxL:450,sourceUrl:"https://atakanpetshop.com/ejet-3388-dis-filtre-2000-l-h",verifiedAt:"2026-10-30"},
];
ejetFilters.push(
  {id:"ejet-101",category:"filter",brand:"Ejet",model:"101",specifications:"Hava motoruyla çalışan sünger/pipo üretim filtresi · debi kullanılan hava motoruna bağlıdır",requiresAirPump:true,sourceUrl:"https://malawiizmir.com/ejet-101-pipo-uretim-filtre",verifiedAt:"2026-08-27"},
  {id:"ejet-j103",category:"filter",brand:"Ejet",model:"J103",specifications:"Hava ile çalışan sünger üretim filtresi · 8,5 cm sünger çapı · 13,5 cm yükseklik",requiresAirPump:true,sourceUrl:"https://www.akvaryem.com.tr/urun/e-jet-103-uretim-filtresi",verifiedAt:"2026-08-24"},
  {id:"ejet-102",category:"filter",brand:"Ejet",model:"102",specifications:"Hava ile çalışan pipo filtre",requiresAirPump:true,sourceUrl:"https://www.akvaryem.com.tr/urun/e-jet-102-uretim-filtresi",verifiedAt:"2026-08-24"},
  {id:"ejet-104",category:"filter",brand:"Ejet",model:"104",specifications:"Hava ile çalışan üretim filtresi",requiresAirPump:true,sourceUrl:"https://www.akvaryem.com.tr/urun/e-jet-104-uretim-filtresi",verifiedAt:"2026-08-24"},
  {id:"ejet-bp3",category:"air_pump",brand:"Ejet",model:"BP3",specifications:"Tek çıkışlı pilli hava motoru · 120 L/saat",ratedFlowLph:120,sourceUrl:"https://www.akvaryem.com.tr/urun/jet-bp3-pilli-hava-motoru",verifiedAt},
  {id:"ejet-905f",category:"filter",brand:"Ejet",model:"905F",specifications:"İç filtre · 470 L/saat · 7 W",ratedFlowLph:470,powerW:7,sourceUrl:"https://www.akvaryem.com.tr/urun/e-jet-j905f-ic-filtre-470lt-saat",verifiedAt:"2026-08-24"},
  {id:"ejet-906f",category:"filter",brand:"Ejet",model:"906F",specifications:"İç filtre · ürün başlığı 1050 L/saat, teknik açıklama 1000 L/saat · güvenli hesap değeri 1000 L/saat · 16 W",ratedFlowLph:1000,powerW:16,sourceUrl:"https://www.akvaryem.com.tr/urun/e-jet-j906f-ic-filtre-1050lt-saat",verifiedAt:"2026-08-24"},
  {id:"ejet-907f",category:"filter",brand:"Ejet",model:"907F",specifications:"İç filtre · ürün başlığı 1350 L/saat, teknik açıklama 1500 L/saat · güvenli hesap değeri 1350 L/saat · 25 W",ratedFlowLph:1350,powerW:25,sourceUrl:"https://www.akvaryem.com.tr/urun/e-jet-j907f-ic-filtre-1350lt-saat",verifiedAt:"2026-08-24"},
  {id:"ejet-908f",category:"filter",brand:"Ejet",model:"908F",specifications:"İç filtre · satıcı kaynaklarında 1400–1550 L/saat · güvenli hesap değeri 1400 L/saat · 29,3 W",ratedFlowLph:1400,powerW:29.3,sourceUrl:"https://www.akvaryem.com.tr/urun/e-jet-j908f-ic-filtre-1550lt-saat",verifiedAt:"2026-08-24"},
);

const dophinRetailSource="https://atakanpetshop.com/dophin";
const dophinCurrentFilters:EquipmentProfile[]=[
  {id:"dophin-h200",category:"filter",brand:"Dophin",model:"H200",specifications:"Askı şelale filtre · 370 L/saat · 3,4 W · 75 litreye kadar",ratedFlowLph:370,powerW:3.4,recommendedMaxL:75,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-slim-hanging-filter-h80.html",verifiedAt:"2026-08-25"},
  {id:"dophin-h300",category:"filter",brand:"Dophin",model:"H300",specifications:"Askı şelale filtre · 440 L/saat · 5,2 W · 100 litreye kadar",ratedFlowLph:440,powerW:5.2,recommendedMaxL:100,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-slim-hanging-filter-h80.html",verifiedAt:"2026-08-25"},
  {id:"dophin-h500",category:"filter",brand:"Dophin",model:"H500",specifications:"Askı şelale filtre · 580 L/saat · 6,2 W · 150 litreye kadar",ratedFlowLph:580,powerW:6.2,recommendedMaxL:150,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-slim-hanging-filter-h80.html",verifiedAt:"2026-08-25"},
  {id:"dophin-h800",category:"filter",brand:"Dophin",model:"H800",specifications:"Askı şelale filtre · 1000 L/saat · 8,1 W · 200 litreye kadar",ratedFlowLph:1000,powerW:8.1,recommendedMaxL:200,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-slim-hanging-filter-h80.html",verifiedAt:"2026-08-25"},
  {id:"dophin-kf150",category:"filter",brand:"Dophin",model:"KF150",specifications:"Oksijenlendirme işlevli kompakt iç filtre · 200 L/saat · 2,8 W · 50 litreye kadar",ratedFlowLph:200,powerW:2.8,recommendedMaxL:50,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-internal-filter-kf350.html",verifiedAt:"2026-08-25"},
  {id:"dophin-kf160",category:"filter",brand:"Dophin",model:"KF160",specifications:"Oksijenlendirme işlevli kompakt iç filtre · 200 L/saat · 2,8 W · 30 litreye kadar",ratedFlowLph:200,powerW:2.8,recommendedMaxL:30,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-internal-filter-kf350.html",verifiedAt:"2026-08-25"},
  {id:"dophin-kf200",category:"filter",brand:"Dophin",model:"KF200",specifications:"Oksijenlendirme işlevli kompakt iç filtre · 240 L/saat · 3 W · 50 litreye kadar",ratedFlowLph:240,powerW:3,recommendedMaxL:50,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-internal-filter-kf350.html",verifiedAt:"2026-08-25"},
  {id:"dophin-kf350",category:"filter",brand:"Dophin",model:"KF350",specifications:"Oksijenlendirme işlevli kompakt iç filtre · 280 L/saat · 4,5 W · 70 litreye kadar",ratedFlowLph:280,powerW:4.5,recommendedMaxL:70,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-internal-filter-kf350.html",verifiedAt:"2026-08-25"},
  {id:"dophin-fb1000f",category:"filter",brand:"Dophin",model:"FB1000 F",specifications:"Dalga yapma işlevli kompakt iç filtre · 230 V / 50 Hz · 300 L/saat · 3,3 W · 50 litreye kadar · Atakan Petshop 50–70 litre yazıyor; üreticinin değeri kullanılır",ratedFlowLph:300,powerW:3.3,recommendedMaxL:50,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-internal-filter-fb4000.html",additionalSourceUrls:["https://atakanpetshop.com/dophin-fb1000-f-ic-filtre-300-l-s"],verifiedAt:"2026-11-12"},
  {id:"dophin-fb3000f",category:"filter",brand:"Dophin",model:"FB3000 F",specifications:"Dalga yapma işlevli kompakt iç filtre · 230 V / 50 Hz · 480 L/saat · 7,2 W · 110 litreye kadar · Atakan Petshop 500 L/saat ve 50–90 litre yazıyor; üreticinin değerleri kullanılır",ratedFlowLph:480,powerW:7.2,recommendedMaxL:110,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-internal-filter-fb4000.html",additionalSourceUrls:["https://atakanpetshop.com/dophin-fb3000-f-ic-filtre-500-l-s"],verifiedAt:"2026-11-12"},
  {id:"dophin-fb4000f",category:"filter",brand:"Dophin",model:"FB4000 F",specifications:"Dalga yapma işlevli kompakt iç filtre · 230 V / 50 Hz · 760 L/saat · 13,8 W · 140 litreye kadar · Atakan Petshop 600 L/saat, 13 W ve 80–150 litre yazıyor; üreticinin değerleri kullanılır",ratedFlowLph:760,powerW:13.8,recommendedMaxL:140,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-internal-filter-fb4000.html",additionalSourceUrls:["https://atakanpetshop.com/dophin-fb4000-f-ic-filtre-600-l-s"],verifiedAt:"2026-11-12"},
  {id:"dophin-sf15",category:"filter",brand:"Dophin",model:"SF15",specifications:"Hava motoruyla çalışan pipo filtre",requiresAirPump:true,sourceUrl:dophinRetailSource,verifiedAt},
  {id:"dophin-sf33",category:"filter",brand:"Dophin",model:"SF33",specifications:"Hava motoruyla çalışan pipo filtre",requiresAirPump:true,sourceUrl:dophinRetailSource,verifiedAt},
  {id:"dophin-cf300",category:"filter",brand:"Dophin",model:"CF-300",specifications:"Mini dış filtre · 410 L/saat · 6,7 W · 60–110 litre · Atakan Petshop ve Akvaryum Express 40 litreye kadar yazıyor; üreticinin değeri kullanılır",ratedFlowLph:410,powerW:6.7,recommendedMinL:60,recommendedMaxL:110,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-external-canister-filter-cf300html",additionalSourceUrls:["https://atakanpetshop.com/dophin-cf-300-mini-dis-filtre","https://www.akvaryumexpress.com/dophin-cf300-mini-dis-filtre"],verifiedAt:"2026-11-12"},
  {id:"dophin-ap1302",category:"air_pump",brand:"Dophin",model:"AP1302",specifications:"Sessiz hava motoru · 230 V / 50 Hz · 2,0 L/dakika (120 L/saat) · 2,5 W · 120–200 litre",ratedFlowLph:120,powerW:2.5,recommendedMinL:120,recommendedMaxL:200,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-air-pump-ap1301.html",additionalSourceUrls:["https://atakanpetshop.com/dophin"],verifiedAt:"2026-11-12"},
];
dophinCurrentFilters.push(
  {id:"dophin-h80",category:"filter",brand:"Dophin",model:"H80",specifications:"Askı şelale filtre · 190 L/saat · 2,7 W · 25 litreye kadar",ratedFlowLph:190,powerW:2.7,recommendedMaxL:25,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-slim-hanging-filter-h80.html",verifiedAt:"2026-08-25"},
  {id:"dophin-h100",category:"filter",brand:"Dophin",model:"H100",specifications:"Askı şelale filtre · 350 L/saat · 3,4 W · 50 litreye kadar",ratedFlowLph:350,powerW:3.4,recommendedMaxL:50,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-slim-hanging-filter-h80.html",verifiedAt:"2026-08-25"},
  ...([["688",800,10,20,5,110,190],["888",1000,10,21.5,7,120,200],["1288",1200,13.2,25.5,9,130,210],["1488",1400,17,29.3,9,140,230]] as const).flatMap(([model,flow,basePower,uvPower,uvW,minL,maxL])=>[
    {id:`dophin-cf-${model}`,category:"filter" as const,brand:"Dophin",model:`CF${model}`,specifications:`Çok kademeli dış filtre · ${flow} L/saat · ${String(basePower).replace(".",",")} W · ${minL}–${maxL} litre`,ratedFlowLph:flow,powerW:basePower,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-external-uv-canister-filter-cf688.html",verifiedAt:"2026-08-25"},
    {id:`dophin-cf-${model}-uv`,category:"filter" as const,brand:"Dophin",model:`CF${model}UV`,specifications:`Entegre ${uvW} W UV-C'li çok kademeli dış filtre · ${flow} L/saat · toplam ${String(uvPower).replace(".",",")} W · ${minL}–${maxL} litre`,ratedFlowLph:flow,powerW:uvPower,integratedUvcW:uvW,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-external-uv-canister-filter-cf688.html",verifiedAt:model === "688" ? "2026-11-09" : "2026-08-25"},
  ]),
  ...([[2000,300,3.1,40],[3000,350,3.1,60],[5000,400,4.5,80],[6000,500,4.5,100]] as const).map(([model,flow,power,maxL])=>({id:`dophin-a-${model}`,category:"filter" as const,brand:"Dophin",model:`A-${model}`,specifications:`Medya kutulu ayarlanabilir askı filtre · ${flow} L/saat · ${String(power).replace(".",",")} W`,ratedFlowLph:flow,powerW:power,recommendedMaxL:maxL,adjustableFlow:true,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-hanging-filter-a2000.html",verifiedAt:"2026-08-18"})),
  ...([[300,300,4.5,50],[500,450,6,100],[800,650,12,150]] as const).map(([model,flow,power,maxL])=>({id:`dophin-tf-${model}`,category:"filter" as const,brand:"Dophin",model:`TF-${model}`,specifications:`Yatay kullanıma uygun iç filtre · ${flow} L/saat · ${String(power).replace(".",",")} W`,ratedFlowLph:flow,powerW:power,recommendedMaxL:maxL,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-internal-filter-tf300.html",verifiedAt:"2026-08-18"})),
  ...([[200,150,2.8,20],[250,250,4,40],[280,280,4.1,60],[380,380,4,80]] as const).map(([model,flow,power,maxL])=>({id:`dophin-sh-${model}`,category:"filter" as const,brand:"Dophin",model:`SH-${model}`,specifications:`Yüzey yağ sıyırıcılı ince askı filtre · ${flow} L/saat · ${String(power).replace(".",",")} W · ${maxL} litreye kadar`,ratedFlowLph:flow,powerW:power,recommendedMaxL:maxL,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-slim-hanging-filter-sh380.html",verifiedAt:model === 250 ? "2026-11-09" : "2026-08-25"})),
  ...([["CF600",650,9.3,20,5,100,160],["CF700",750,9.3,20.8,7,120,200],["CF800",850,9.3,20.8,7,140,230],["CF1200",1200,13.2,25.5,9,170,280],["CF1400",1400,17,29.3,9,190,310],["C2400",3000,47,58,9,400,660]] as const).flatMap(([model,flow,basePower,uvPower,uvW,minL,maxL])=>([
    {id:`dophin-${model.toLowerCase()}`,category:"filter" as const,brand:"Dophin",model,specifications:`Çok kademeli dış filtre · ${flow} L/saat · ${String(basePower).replace(".",",")} W · ${minL}–${maxL} litre`,ratedFlowLph:flow,powerW:basePower,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-external-aquarium-uv-canister-filter-cf600.html",verifiedAt:"2026-08-25"},
    {id:`dophin-${model.toLowerCase()}-uv`,category:"filter" as const,brand:"Dophin",model:`${model}UV`,specifications:`Entegre ${uvW} W UV-C'li çok kademeli dış filtre · ${flow} L/saat · toplam ${String(uvPower).replace(".",",")} W · ${minL}–${maxL} litre`,ratedFlowLph:flow,powerW:uvPower,integratedUvcW:uvW,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-external-aquarium-uv-canister-filter-cf600.html",verifiedAt:model === "CF600" || model === "C2400" ? "2026-11-09" : "2026-08-25"},
  ])),
  ...([25,50,100,150,200,300,500] as const).flatMap(powerW=>(["1006","1008"] as const).map(series=>({id:`dophin-ah-${series}-${powerW}`,category:"heater" as const,brand:"Dophin",model:`AH-${series} ${powerW} W`,specifications:`Termostatlı ayarlanabilir cam ısıtıcı · ${powerW} W · ${powerW} litreye kadar`,powerW,recommendedMaxL:powerW,sourceUrl:`https://www.qimeigroup.com/Products_detail/dophin-aquarium-${series==="1006"?"heater-ah1006":"submersible-heater-ah1008"}.html`,verifiedAt:"2026-08-18"}))),
  ...([[2030,9.5,"27–36"],[2045,13.5,"42–51"],[2060,18,"57–66"],[2080,22,"77–86"],[2090,24.5,"87–96"],[20120,29.5,"117–126"]] as const).map(([model,power,length])=>({id:`dophin-led-${model}`,category:"lighting" as const,brand:"Dophin",model:`LED${model}`,specifications:`IP67, RA95 ince LED armatür · ${length} cm akvaryum · ${String(power).replace(".",",")} W`,powerW:power,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-slim-led-light-led2030.html",verifiedAt:"2026-08-18"})),
  {id:"dophin-led-106",category:"lighting",brand:"Dophin",model:"LED 106",specifications:"Dokunmatik, kısılabilir ince LED · 4 W",powerW:4,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-led-light-led106-led108.html",verifiedAt:"2026-08-18"},
  {id:"dophin-led-108",category:"lighting",brand:"Dophin",model:"LED 108",specifications:"Dokunmatik, kısılabilir ince LED · 5 W",powerW:5,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-led-light-led106-led108.html",verifiedAt:"2026-08-18"},
  {id:"dophin-led-109",category:"lighting",brand:"Dophin",model:"LED 109",specifications:"12 beyaz + 3 mavi LED'li ultra ince armatür · 120° ışık dağılımı · 3,4 W",powerW:3.4,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-led-light-led109.html",verifiedAt:"2026-08-25"},
  {id:"dophin-cf388",category:"filter",brand:"Dophin",model:"CF388",specifications:"360° yüzey yağ sıyırıcılı, oksijenlendirmeli ayarlanabilir mini askı dış filtre · 330 L/saat",ratedFlowLph:330,adjustableFlow:true,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-mini-canister-filter.html",verifiedAt:"2026-08-25"},
  ...([[300,300,4.5,50],[500,500,undefined,100],[1000,1000,10,300],[2000,2000,32,400],[3000,3000,45,500],[4000,4000,75,600],[5000,5000,125,800]] as const).map(([model,flow,power,maxL])=>({id:`dophin-pc-${model}`,category:"other" as const,brand:"Dophin",model:`PC-${model}`,specifications:`Ayarlanabilir dalgıç sirkülasyon pompası · ${flow} L/saat${power?` · ${String(power).replace(".",",")} W`:""}`,ratedFlowLph:flow,...(power?{powerW:power}:{}),recommendedMaxL:maxL,adjustableFlow:true,sourceUrl:"https://www.qimeigroup.com/Products_detail/128.html",verifiedAt:"2026-08-18"})),
  {id:"dophin-wp-1000",category:"other",brand:"Dophin",model:"WP-1000",specifications:"Yönlendirilebilir dalga motoru · 2000 L/saat · 3,8 W · 30–190 L",ratedFlowLph:2000,powerW:3.8,recommendedMinL:30,recommendedMaxL:190,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-wave-pump-wave-maker-wp1000.html",verifiedAt:"2026-08-18"},
  {id:"dophin-wp-3000",category:"other",brand:"Dophin",model:"WP-3000",specifications:"Yönlendirilebilir dalga motoru · 5000 L/saat · 6 W · 190–380 L",ratedFlowLph:5000,powerW:6,recommendedMinL:190,recommendedMaxL:380,sourceUrl:"https://www.qimeigroup.com/Products_detail/dophin-aquarium-wave-pump-wave-maker-wp1000.html",verifiedAt:"2026-08-18"},
);

const rsSource = "https://www.petadana01.com/akvaryum-ic-filtre/";
const rsFilters: EquipmentProfile[] = ["RS602","RS605","RS2004","RS800","RS604","RS712","RS2002","RS760","RS-04B"].map(model=>({
  id:`rs-${model.toLowerCase()}`,category:"filter",brand:"RS Electrical",model,specifications:"İç filtre · model teknik bilgisi doğrulama bekliyor",sourceUrl:rsSource,verifiedAt,
}));
const rs712=rsFilters.find(item=>item.model==="RS712");if(rs712){rs712.model="RS 712";rs712.specifications="İç filtre · 350 L/saat · 4 W";rs712.ratedFlowLph=350;rs712.powerW=4;rs712.sourceUrl="https://malawiizmir.com/rs-712-ic-filtre-4w-350l-h";}
const rsVerified:Record<string,Partial<EquipmentProfile>>={
  "RS602":{model:"RS-602",specifications:"İç filtre · 300 L/saat · 3 W · 20–40 litre",ratedFlowLph:300,powerW:3,recommendedMinL:20,recommendedMaxL:40,sourceUrl:"https://kaspi.kz/shop/p/rs-electrical-vnutrennii-rs-602-130650929/"},
  "RS605":{model:"RS-605",specifications:"İç filtre · 450 L/saat · 6 W · 90 litreye kadar",ratedFlowLph:450,powerW:6,recommendedMaxL:90,sourceUrl:"https://www.trendyol.com/en/rs-electrical/aquarium-internal-filter-rs-605-6w-450-l-h-p-335528547"},
  "RS2004":{model:"RS-2004",specifications:"İç filtre · 1750 L/saat · 25 W",ratedFlowLph:1750,powerW:25,sourceUrl:"https://www.dayaaquatics.com/index.php?cat=Aquarium-Filter-Categories&products_id=2165910&subcat=Internal-Filter&ws=showproducts"},
  "RS800":{model:"RS-800",category:"air_pump",specifications:"Çift çıkışlı hava motoru · 3 L/dakika · 3,5 W",ratedFlowLph:180,powerW:3.5,sourceUrl:"https://m-once.com/producto/rs-800-j004rs800/"},
  "RS604":{model:"RS-604",specifications:"Üç işlevli iç filtre · 350 L/saat · 4 W",ratedFlowLph:350,powerW:4,sourceUrl:"https://www.daraz.com.bd/i304500232-s1358956807.html"},
  "RS2002":{model:"RS-2002",specifications:"İç filtre · 1500 L/saat · 18 W",ratedFlowLph:1500,powerW:18,sourceUrl:"https://www.ciceksepeti.com/rs-electrical-rs-2002-akvaryum-ic-filtre-18w-1500-lh-kcm63436178"},
  "RS760":{model:"RS-760",specifications:"Dalgıç iç filtre · 650 L/saat · 10 W",ratedFlowLph:650,powerW:10,sourceUrl:"https://aqualink-shop.com/products/rs-760"},
  "RS-04B":{specifications:"Hava motoruyla çalışan biyolojik ve karbonlu filtre · 10–50 litre",recommendedMinL:10,recommendedMaxL:50,sourceUrl:"https://www.aquagreen.pet/products/rs04b-airoperated-aquarium-filter-for-10l50l-tanks-ecofriendly-biological-carbon-filtration-with-replaceable-sponge-ideal-for-betta-shrimp-small-fish-tanks-rs-04b"},
};
for(const item of rsFilters){Object.assign(item,rsVerified[item.model]??{});}
rsFilters.push(
  {id:"rs-118f",category:"filter",brand:"RS Electrical",model:"RS-118F",specifications:"İç filtre · 400 L/saat · 4 W",ratedFlowLph:400,powerW:4,sourceUrl:"https://www.akakce.com/akvaryum-filtresi/rs.html",verifiedAt},
  {id:"rs-062a",category:"filter",brand:"RS Electrical",model:"RS-062A",specifications:"İç filtre · 300 L/saat · 2 W",ratedFlowLph:300,powerW:2,sourceUrl:"https://www.akakce.com/akvaryum-filtresi/rs.html",verifiedAt},
  {id:"rs-082a",category:"filter",brand:"RS Electrical",model:"RS-082A",specifications:"İç filtre · 450 L/saat · 6 W",ratedFlowLph:450,powerW:6,sourceUrl:"https://www.akakce.com/akvaryum-filtresi/rs.html",verifiedAt},
  {id:"rs-1000-hob",category:"filter",brand:"RS Electrical",model:"FA1000",specifications:"Ayarlanabilir askı filtre · 600 L/saat · 2,5 W · 120 litreye kadar",ratedFlowLph:600,powerW:2.5,recommendedMaxL:120,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/rs-1000-aski-filtre-600l-h-2-5w",verifiedAt:"2026-08-26"},
  {id:"rs-fa2000",category:"filter",brand:"RS Electrical",model:"FA2000",specifications:"Ayarlanabilir askı filtre · 800 L/saat · 5 W · 160 litreye kadar",ratedFlowLph:800,powerW:5,recommendedMaxL:160,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/rs-2000-aski-filtre-800l-h-5w",verifiedAt:"2026-08-26"},
  {id:"rs-fa3000",category:"filter",brand:"RS Electrical",model:"FA3000",specifications:"Ayarlanabilir askı filtre · 1200 L/saat · 7 W · 240 litreye kadar",ratedFlowLph:1200,powerW:7,recommendedMaxL:240,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/rs-3000-aski-filtre-1200l-h-7w",verifiedAt:"2026-08-26"},
  {id:"rs-fa4000",category:"filter",brand:"RS Electrical",model:"FA4000",specifications:"Ayarlanabilir askı filtre · 1600 L/saat · 10 W · 320 litreye kadar",ratedFlowLph:1600,powerW:10,recommendedMaxL:320,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/rs-4000-aski-filtre-1600l-h-10w",verifiedAt:"2026-08-26"},
  {id:"rs-fa5000",category:"filter",brand:"RS Electrical",model:"FA5000",specifications:"Ayarlanabilir askı filtre · 280 L/saat · 2 W · 56 litreye kadar",ratedFlowLph:280,powerW:2,recommendedMaxL:56,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/rs-5000-aski-filtre-280l-h-2w",verifiedAt:"2026-08-26"},
  {id:"rs-fa6000",category:"filter",brand:"RS Electrical",model:"FA6000",specifications:"Ayarlanabilir askı filtre · 350 L/saat · 3 W · 70 litreye kadar",ratedFlowLph:350,powerW:3,recommendedMaxL:70,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/rs-6000-aski-filtre-350l-h-3w",verifiedAt:"2026-08-26"},
  {id:"rs-188-top",category:"filter",brand:"RS Electrical",model:"RS-188 Tepe",specifications:"Tepe filtre · 800 L/saat · 12 W",ratedFlowLph:800,powerW:12,sourceUrl:"https://www.n11.com/evcil-hayvan-urunleri/balik/dis-filtre?m=Rs+Electrical",verifiedAt},
  {id:"rs-288-top",category:"filter",brand:"RS Electrical",model:"RS-288 Tepe",specifications:"Tepe filtre · 1200 L/saat · 15 W · 240 litreye kadar",ratedFlowLph:1200,powerW:15,recommendedMaxL:240,sourceUrl:"https://atakanpetshop.com/rs-288-tepe-filtre-1200l-h-15w",verifiedAt:"2026-08-26"},
  {id:"rs-388-top",category:"filter",brand:"RS Electrical",model:"RS-388 Tepe",specifications:"Tepe filtre · 1750 L/saat · 25 W",ratedFlowLph:1750,powerW:25,sourceUrl:"https://www.n11.com/evcil-hayvan-urunleri/balik/dis-filtre?m=Rs+Electrical",verifiedAt},
  {id:"rs-fa7000",category:"filter",brand:"RS Electrical",model:"FA7000",specifications:"Ayarlanabilir askı filtre · 600 L/saat · 4,5 W · 120 litreye kadar",ratedFlowLph:600,powerW:4.5,recommendedMaxL:120,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/rs-7000-aski-filtre-600l-h-4-5w",verifiedAt:"2026-08-26"},
  {id:"rs-99-uv",category:"filter",brand:"RS Electrical",model:"RS-99 UV",specifications:"Ayarlanabilir UV'li iç filtre · 800 L/saat · 8 W + 9 W UV-C",ratedFlowLph:800,powerW:8,integratedUvcW:9,recommendedMaxL:160,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/rs-99-9w-uv-lambali-ic-filtre-8w-800l-h",verifiedAt},
  {id:"rs-613",category:"filter",brand:"RS Electrical",model:"RS 613",specifications:"İç filtre · 450 L/saat · 5 W",ratedFlowLph:450,powerW:5,sourceUrl:"https://malawiizmir.com/rs-613-ic-filtre-5w-450-l-h",verifiedAt},
  {id:"rs-313-air",category:"air_pump",brand:"RS Electrical",model:"RS 313",specifications:"Tek çıkışlı şarjlı hava motoru · 1,5 L/dakika (90 L/saat) · 1 W · 40 litreye kadar",ratedFlowLph:90,powerW:1,recommendedMaxL:40,sourceUrl:"https://atakanpetshop.com/rs-313-tek-cikisli-sarjli-hava-motoru-1-5l-min-1w",verifiedAt:"2026-08-26"},
  {id:"rs-960-air",category:"air_pump",brand:"RS Electrical",model:"RS 960",specifications:"Tek çıkışlı pilli hava motoru · 2 L/dakika (120 L/saat) · 50 litreye kadar",ratedFlowLph:120,recommendedMaxL:50,sourceUrl:"https://atakanpetshop.com/rs-960-tek-cikisli-pilli-hava-motoru-sari-2l-min",verifiedAt:"2026-08-26"},
  {id:"rs-1000-air",category:"air_pump",brand:"RS Electrical",model:"RS 1000",specifications:"Dört çıkışlı hava motoru · 8 W · 200 litreye kadar · debi sayfada belirsiz (9 L/dakika toplam ya da çıkış başına)",powerW:8,recommendedMaxL:200,capacityDataNote:"Atakan Petshop sayfası debiyi başlıkta 9 L/dakika, açıklamada her çıkış için 9 L/dakika yazıyor; toplam debi belirsiz olduğu için otomatik hesapta kullanılmaz.",sourceUrl:"https://atakanpetshop.com/rs-1000-4-cikisli-hava-motoru-9l-min-8w",verifiedAt:"2026-08-29"},
  {id:"rs-fu430k",category:"filter",brand:"RS Electrical",model:"FU430K",specifications:"Hava motoruyla çalışan biyolojik sünger filtre · 12 × 14 cm",requiresAirPump:true,sourceUrl:"https://atakanpetshop.com/rs-fu430k-biyolojik-sunger-filtre-12x14cm",verifiedAt:"2026-08-26"},
  {id:"rs-sf331",category:"other",brand:"RS Electrical",model:"SF331 Soğutucu Fan",specifications:"Akvaryum su yüzeyi için tekli soğutucu fan",sourceUrl:"https://atakanpetshop.com/rs-sf331-akvaryum-sogutucu-fan-tekli",verifiedAt:"2026-08-26"},
  {id:"rs-sf332",category:"other",brand:"RS Electrical",model:"SF332 Soğutucu Fan",specifications:"Akvaryum su yüzeyi için tekli soğutucu fan",sourceUrl:"https://atakanpetshop.com/rs-sf332-akvaryum-sogutucu-fan-tekli",verifiedAt:"2026-08-26"},
  {id:"rs-mt27",category:"other",brand:"RS Electrical",model:"MT27 Mıknatıslı Cam Sileceği",specifications:"Kaplumbağa şekilli mıknatıslı akvaryum cam sileceği",sourceUrl:"https://atakanpetshop.com/rs-mt27-kaplumbaga-sekilli-miknatisli-cam-silecegi",verifiedAt:"2026-08-26"},
  {id:"rs-s1",category:"other",brand:"RS Electrical",model:"S1 Pompalı Dip Sifonu",specifications:"Pompalı akvaryum dip sifonu · 17 cm",sourceUrl:"https://atakanpetshop.com/rs-s1-pompali-akvaryum-dip-sifonu-17cm",verifiedAt:"2026-08-26"},
  ...([25,50,100,200,300,500] as const).map(powerW=>({id:`rs-i399-${powerW}`,category:"heater" as const,brand:"RS Electrical",model:`I399 ${powerW} W Çelik Isıtıcı`,specifications:`20–32 °C ayarlanabilir paslanmaz çelik ısıtıcı · ${powerW} W · ${powerW} litreye kadar`,powerW,recommendedMaxL:powerW,sourceUrl:`https://atakanpetshop.com/rs-celik-akvaryum-isiticisi-${powerW}w`,verifiedAt:"2026-08-26"})),
  ...([50,100,200,300] as const).map(powerW=>({id:`rs-758-${powerW}`,category:"heater" as const,brand:"RS Electrical",model:`758 ${powerW} W Cam Isıtıcı`,
    // 2026-11-15 tarih yenileme 2: 300 W sayfası başlık ve tabloda 300 W, açıklamada 200 W yazıyor (karar 0019); güç çekildi.
    ...(powerW===300
      ?{specifications:"18–32 °C ayarlanabilir kuvars cam ısıtıcı · güç mağaza sayfasında çelişkili (300 W ve 200 W) · 300 litreye kadar"}
      :{specifications:`18–32 °C ayarlanabilir kuvars cam ısıtıcı · ${powerW} W · ${powerW} litreye kadar`,powerW}),
    recommendedMaxL:powerW,sourceUrl:`https://atakanpetshop.com/rs-cam-akvaryum-isiticisi-${powerW}w`,verifiedAt:"2026-08-26"})),
);

const lifetechSource="https://atakanpetshop.com/lifetech";
const lifetechEquipment:EquipmentProfile[]=[
  {id:"lifetech-jebo-mini-420",category:"filter",brand:"Lifetech",model:"Jebo Mini 420",specifications:"Kompakt dış filtre · 420 L/saat · 5 W · 60–200 litre",ratedFlowLph:420,powerW:5,recommendedMinL:60,recommendedMaxL:200,sourceUrl:"https://atakanpetshop.com/jebo-mini-dis-filtre-420-l-s-5w",verifiedAt:"2026-08-18"},
  {id:"lifetech-635",category:"filter",brand:"Lifetech",model:"635",specifications:"Dış filtre · 600 L/saat · 13 W",ratedFlowLph:600,powerW:13,recommendedMinL:100,recommendedMaxL:200,sourceUrl:"https://atakanpetshop.com/lifetech-635-dis-filtre-600-l-s",verifiedAt},
  {id:"lifetech-835",category:"filter",brand:"Lifetech",model:"835",specifications:"Üç sepetli dış filtre · 1000 L/saat · 22 W · 100–300 litre",ratedFlowLph:1000,powerW:22,recommendedMinL:100,recommendedMaxL:300,sourceUrl:"https://atakanpetshop.com/lifetech-835-dis-filtre-1000-l-s",verifiedAt},
  {id:"lifetech-838",category:"filter",brand:"Lifetech",model:"838",specifications:"Dış filtre · 1200 L/saat",ratedFlowLph:1200,recommendedMinL:200,recommendedMaxL:400,sourceUrl:"https://atakanpetshop.com/lifetech-838-dis-filtre-1200-l-s?page=1",verifiedAt},
  {id:"lifetech-839",category:"filter",brand:"Lifetech",model:"839",specifications:"Beş sepetli dış filtre · 1500 L/saat · 35 W · 400–600 litre",ratedFlowLph:1500,powerW:35,recommendedMinL:400,recommendedMaxL:600,sourceUrl:"https://atakanpetshop.com/lifetech-839-dis-filtre-1500-l-s",verifiedAt},
  ...[5,9,11,13,18,36].map(powerW=>({id:`lifetech-uv-h${powerW}`,category:"uv" as const,brand:"Lifetech",model:`Jebo UV-H${powerW}`,specifications:`UV sterilizatör · ${powerW} W`,powerW,sourceUrl:lifetechSource,verifiedAt})),
];
const lifetechPumpSource="https://bomhoca.com/danh-muc/may-bom-ho-ca/may-bom-ho-ca-lifetech/";
lifetechEquipment.push(
  ...[
    {model:"AP1000",flow:400,power:6.5},
    {model:"AP1200",flow:600,power:8.5},
    {model:"AP1300",flow:650,power:8.5},
    {model:"AP1550",flow:1200,power:18},
    {model:"AP1600",flow:900,power:23},
    {model:"AP2000",flow:1300,power:26},
    {model:"AP2500",flow:2000,power:30},
    {model:"AP2500D",flow:2000,power:32},
    {model:"AP3100",flow:1350,power:28},
    {model:"AP4500",flow:2600,power:50},
    {model:"AP4550",flow:3300,power:65},
    {model:"AP5200",flow:3500,power:70},
    {model:"AP5300",flow:3000,power:75},
    {model:"AP5400",flow:3500,power:100},
    {model:"AP5600",flow:6000,power:150},
    {model:"AP5800",flow:12000,power:360},
    {model:"AP6500",flow:3400,power:120},
  ].map(({model,flow,power})=>({
    id:`lifetech-${model.toLowerCase()}`,
    category:"other" as const,
    brand:"Lifetech",
    model,
    specifications:`Dalgıç su pompası · ${flow} L/saat · ${power} W`,
    ratedFlowLph:flow,
    powerW:power,
    sourceUrl:lifetechPumpSource,
    verifiedAt:"2026-08-24",
  })),
  {id:"lifetech-ap3500",category:"other",brand:"Lifetech",model:"AP3500",specifications:"Dalgıç su pompası · 60 W · farklı satış bölgelerinde yayımlanan debi değerleri uyuşmuyor",powerW:60,sourceUrl:lifetechPumpSource,verifiedAt:"2026-08-24"},
);
Object.assign(lifetechEquipment.find(item=>item.model==="Jebo UV-H9")!,{specifications:"UV sterilizatör · 9 W · azami 500 L/saat akış · 1000 litreye kadar",ratedFlowLph:500,recommendedMaxL:1000,sourceUrl:"https://atakanpetshop.com/jebo-uv-h9-ultraviole-filtre-9w"});

const jblExpandedEquipment:EquipmentProfile[]=[
  ...([
    ["e402","CRISTALPROFI e402 greenline",450,4,40,120,4.6,"12/16",25191069],
    ["e702","CRISTALPROFI e702 greenline",700,9,60,200,6.1,"12/16",25192195],
    ["e902","CRISTALPROFI e902 greenline",900,11,90,300,7.6,"12/16",25193594],
    ["e1502","CRISTALPROFI e1502 greenline",1400,20,160,600,12,"16/22",25177916],
    ["e1902","CRISTALPROFI e1902 greenline",1900,36,200,800,15,"19/25",25181393],
  ] as const).map(([id,model,flow,power,minL,maxL,filterVolume,hose,productId])=>({
    id:"jbl-cristalprofi-" + id,category:"filter" as const,brand:"JBL",model,
    specifications:"Güncel dış filtre · " + flow + " L/saat azami pompa debisi · " + power + " W · " + minL + "–" + maxL + " L · " + filterVolume + " L filtre haznesi · " + hose + " mm hortum · 02 nesli geniş yüzeyli ön filtre",
    ratedFlowLph:flow,powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,adjustableFlow:true,
    sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,additionalSourceUrls:["https://www.jbl.de/en-mu/productsv2/download_instruction_manual_pdf/25000384"],verifiedAt:"2026-10-30",
  })),
  ...([
    ["e401","CristalProfi e401 greenline",450,4,40,120,4.6,"12/16"],
    ["e701","CristalProfi e701 greenline",700,9,60,200,6.1,"12/16"],
    ["e901","CristalProfi e901 greenline",900,11,90,300,7.6,"12/16"],
    ["e1901","CristalProfi e1901 greenline",1900,36,200,800,15,"19/25"],
  ] as const).map(([id,model,flow,power,minL,maxL,filterVolume,hose])=>({
    id:"jbl-cristalprofi-" + id + "-archive",category:"filter" as const,brand:"JBL",model:model + " (Arşiv)",
    specifications:"Arşiv 01 nesli dış filtre · " + flow + " L/saat azami pompa debisi · " + power + " W · " + minL + "–" + maxL + " L · " + filterVolume + " L filtre haznesi · " + hose + " mm hortum · güncel 02 nesliyle karıştırılmamalı",
    ratedFlowLph:flow,powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,adjustableFlow:true,
    sourceUrl:"https://www.jbl.de/en/download/586/Gebrauchsanleitungen/JBL_CristalProfi_e701_greenline.pdf",additionalSourceUrls:["https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf"],verifiedAt:id === "e1901" ? "2026-11-09" : "2026-10-30",
  })),
  {
    id:"jbl-cristalprofi-e1501-archive",category:"filter",brand:"JBL",model:"CristalProfi e1501 greenline (Arşiv)",
    specifications:"Arşiv 01 nesli dış filtre · 20 W · 160–600 L · 12 L filtre haznesi · 16/22 mm hortum · resmî teknik kılavuz 1400 L/saat, JBL'nin 2011 lansman duyurusu 1500 L/saat yayımladığı için debi otomatik biyolojik yük hesabına alınmaz · güncel e1502 ile karıştırılmamalı",
    powerW:20,recommendedMinL:160,recommendedMaxL:600,adjustableFlow:true,sourceUrl:"https://www.jbl.de/en/download/586/Gebrauchsanleitungen/JBL_CristalProfi_e701_greenline.pdf",additionalSourceUrls:["https://www.jbl.de/fr-nc/press/detail/126","https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf"],verifiedAt:"2026-10-30",
  },
  ...([
    ["e401-white","CristalProfi e401 WHITE",450,4,40,120,4.6,"https://www.jbl.de/en/products/detail/6652/jbl-cristalprofi-e401-white"],
    ["e701-white","CristalProfi e701 WHITE",700,9,60,200,6.1,"https://www.jbl.de/en/products/detail/6654/jbl-cristalprofi-e701-white"],
    ["e901-white","CristalProfi e901 WHITE",900,11,90,300,7.6,"https://www.jbl.de/en/products/group/1078/external-filters"],
  ] as const).map(([id,model,flow,power,minL,maxL,filterVolume,sourceUrl])=>({
    id:"jbl-cristalprofi-" + id + "-archive",category:"filter" as const,brand:"JBL",model:model + " (Arşiv)",
    specifications:"Arşiv beyaz 01 nesli dış filtre · " + flow + " L/saat azami pompa debisi · " + power + " W · " + minL + "–" + maxL + " L · " + filterVolume + " L filtre haznesi · beyaz gövde dışında eşdeğer greenline modelinin teknik verileri · güncel 02 nesliyle karıştırılmamalı",
    ratedFlowLph:flow,powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,adjustableFlow:true,
    sourceUrl,additionalSourceUrls:["https://www.jbl.de/en/download/586/Gebrauchsanleitungen/JBL_CristalProfi_e701_greenline.pdf","https://www.jbl.de/en/products/group/1078/external-filters"],verifiedAt:"2026-09-16",
  })),
  {id:"jbl-procristal-i30",category:"filter",brand:"JBL",model:"ProCristal i30",specifications:"Karides güvenli ayarlanabilir iç filtre · 200 L/saat · 3,7 W · 10–60 L",ratedFlowLph:200,powerW:3.7,recommendedMinL:10,recommendedMaxL:60,adjustableFlow:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25148642",verifiedAt:"2026-10-30"},
  {id:"jbl-cristalprofi-i60",category:"filter",brand:"JBL",model:"CristalProfi i60 greenline",specifications:"Modüler iç filtre · 150–420 L/saat · 4 W · 40–80 L",ratedFlowLph:420,powerW:4,recommendedMinL:40,recommendedMaxL:80,adjustableFlow:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25171761",verifiedAt:"2026-10-30"},
  {id:"jbl-cristalprofi-i80",category:"filter",brand:"JBL",model:"CristalProfi i80 greenline",specifications:"Modüler ayarlanabilir iç filtre · 150–420 L/saat · 4 W · 60–110 L",ratedFlowLph:420,powerW:4,recommendedMinL:60,recommendedMaxL:110,adjustableFlow:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25172153",verifiedAt:"2026-10-30"},
  {id:"jbl-cristalprofi-i100",category:"filter",brand:"JBL",model:"CristalProfi i100 greenline",specifications:"Modüler iç filtre · 300–720 L/saat · 8 W · 90–160 L",ratedFlowLph:720,powerW:8,recommendedMinL:90,recommendedMaxL:160,adjustableFlow:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25176599",verifiedAt:"2026-10-30"},
  {id:"jbl-cristalprofi-i200",category:"filter",brand:"JBL",model:"CristalProfi i200 greenline",specifications:"Modüler iç filtre · 300–720 L/saat · 8 W · 130–200 L",ratedFlowLph:720,powerW:8,recommendedMinL:130,recommendedMaxL:200,adjustableFlow:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25161115",verifiedAt:"2026-10-30"},
  {id:"jbl-cristalprofi-m-greenline",category:"filter",brand:"JBL",model:"CristalProfi m greenline",specifications:"Yavru balık ve karides güvenli ince süngerli mat iç filtre · 200 L/saat pompa · akvaryum hacmi kaynaklarda farklı (ürün sayfası 20–80 L, kullanım kılavuzu 20–112 L), otomatik değerlendirmeye alınmaz · ikinci 12 cm filtre modülüyle genişletilebilir",ratedFlowLph:200,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25174413",additionalSourceUrls:["https://www.jbl.de/de-de/productsv2/download_instruction_manual_pdf/25046880","https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
  {id:"jbl-prosilent-tekair-archive",category:"filter",brand:"JBL",model:"ProSilent TekAir (Arşiv)",specifications:"Yavru balık akvaryumları için hava ile çalışan iç filtre · 80 litreye kadar · hava motoru ürüne dahil değildir; bağımsız elektrikli filtre veya doğrulanmış su debisi değildir",recommendedMaxL:80,passiveComponent:true,sourceUrl:"https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf",verifiedAt:"2026-10-30"},
  {id:"jbl-cristalprofi-i40-archive",category:"filter",brand:"JBL",model:"CristalProfi i40 (Arşiv)",specifications:"Yavru balık ve karides için hava ile çalışan modüler iç filtre · 3 W, 80 L/saat hava motoru ve 2 m hava hortumu dahil; hava debisi su debisi olarak kullanılmaz · akvaryum hacmi kaynakta yayımlanmamış",powerW:3,capacityDataNote:"JBL'in 2015 kataloğu bu filtre için akvaryum hacmi ya da su debisi yayımlamıyor; eski ürün sayfası kapandı. Otomatik hesapta kullanılmaz.",sourceUrl:"https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf",verifiedAt:"2026-10-30"},
  ...([
    ["i60",300,800,11,40,80],
    ["i80",300,800,11,undefined,undefined],
    ["i100",300,800,11,90,160],
    ["i200",300,800,11,130,200],
  ] as const).map(([model,minFlow,maxFlow,power,minL,maxL])=>({
    id:"jbl-cristalprofi-" + model + "-archive",category:"filter" as const,brand:"JBL",model:"CristalProfi " + model + " (Arşiv)",
    specifications:"Arşiv mıknatıslı iç filtre · " + minFlow + "–" + maxFlow + " L/saat · " + power + " W · " + (minL === undefined ? "akvaryum hacmi kılavuzun dil bölümlerinde farklı (Almanca 60–110 L, İngilizce 60–100 L), otomatik değerlendirmeye alınmaz" : minL + "–" + maxL + " L") + " · güncel greenline nesliyle karıştırılmamalı",
    ratedFlowLph:maxFlow,powerW:power,...(minL === undefined ? {} : {recommendedMinL:minL,recommendedMaxL:maxL}),adjustableFlow:true,sourceUrl:"https://www.jbl.de/?mod=download&id=605&country=ch&lang=de",verifiedAt:"2026-10-30",
  })),
  {id:"jbl-protemp-e300",category:"heater",brand:"JBL",model:"PROTEMP e301",specifications:"Önceki e300 adlandırmasıyla aynı 6042700 ürün kaydı · tatlı su dış filtre hattı dijital ısıtıcısı · 300 W · 90–300 L · 12/16, 16/22 ve 19/25 mm hortum bağlantıları · ±0,5 °C ölçüm hassasiyeti",powerW:300,recommendedMinL:90,recommendedMaxL:300,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25133751",verifiedAt:"2026-10-30"},
  {id:"jbl-protemp-e500",category:"heater",brand:"JBL",model:"PROTEMP e501",specifications:"Önceki e500 adlandırmasıyla aynı 6042800 ürün kaydı · tatlı su dış filtre hattı dijital ısıtıcısı · 500 W · 160–600 L · 12/16, 16/22 ve 19/25 mm hortum bağlantıları · ±0,5 °C ölçüm hassasiyeti",powerW:500,recommendedMinL:160,recommendedMaxL:600,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25134421",verifiedAt:"2026-10-30"},
  // PROTEMP S (2026-11-11, ürün sahibinin kararı; docs/CATALOG_LOG.md, "2026-11-11 JBL PROTEMP S: aynı ürünün iki kaydı tek kayıt oldu"): aynı ürün
  // iki kez kataloglanmıştı (2026-08-17 eski adlı `jbl-protemp-s25 … s300`, 2026-10-30 S 26 … S 301). İki ailenin kılavuzu bayt bayt aynı PDF, ürün
  // numaraları aynı (6042100–6042600). Tek kayıt kalır: bu kimlikler, JBL'in Almanca ve Türkiye sayfasındaki adla (S 25 … S 300). Eski kimlikler
  // `formerIds`, öbür adlar `aliases` ile bu kayda bağlanır; kullanıcı kaydı değişmez. S 101 (ABD) ve S 201 (Finlandiya) JBL'in o ülke sayfasındaki
  // adıdır, fark açıklamada gösterilir (docs/DATA_SOURCES.md, "Çelişki ve eksiklik"); S 26/51/151/301 katalogun 2026-10-30 adıdır, 2026-11-11'de
  // JBL'de bu adla sayfa bulunamadı. "PROTEMP S25" … kılavuzun yazımıdır. Sayfalar 2026-11-11'de yeniden okundu.
  ...([
    ["26","25",25,10,50,25146142,6042100],
    ["51","50",50,30,80,25152632,6042200],
    ["101","100",100,50,160,25207631,6042300],
    ["151","150",150,90,200,25212003,6042400],
    ["201","200",200,100,300,25134704,6042500],
    ["301","300",300,160,400,25134979,6042600],
  ] as const).map(([formerName,name,power,minL,maxL,productId,articleNo])=>({
    id:"jbl-protemp-s-" + formerName,category:"heater" as const,brand:"JBL",model:"PROTEMP S " + name,
    aliases:["PROTEMP S " + formerName,"PROTEMP S" + name],formerIds:["jbl-protemp-s" + name],
    specifications:"Ürün no. " + articleNo + (name === "100" ? " · JBL'in ABD sayfasında S 101 adıyla geçer" : name === "200" ? " · JBL'in Finlandiya sayfasında S 201 adıyla geçer" : "") + " · koruyucu sepetli kuvars cam termostatlı çubuk ısıtıcı · " + power + " W · " + minL + "–" + maxL + " L · 20–34 °C ayar · ±0,5 °C kontrol hassasiyeti · kuru çalışma koruması",
    powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,
    // 25000204: eski `jbl-protemp-s25 … s300` kayıtlarının kaynağı (aynı PDF); izi korunur (AGENTS.md, "Kaynak bilgisini kaybetme").
    additionalSourceUrls:["https://www.jbl.de/en-sk/productsv2/download_instruction_manual_pdf/25000215","https://www.jbl.de/en-ie/productsv2/download_instruction_manual_pdf/25000204", ...(name === "100" ? ["https://www.jbl.de/en-us/productsv2/detail/25207620", "https://www.jbl.de/tr-tr/productsv2/detail/25207653"] : name === "200" ? ["https://www.jbl.de/en-fi/productsv2/detail/25134633"] : [])],verifiedAt:"2026-11-11",
  })),
  ...([
    ["10",10,40,120,"3,6",20,25154071],
    ["20",20,60,200,"4,9",30,25155141],
    ["40",40,90,300,"7,0",30,25154970],
    ["60",60,300,600,"9,0",40,25207916],
  ] as const).map(([model,power,minL,maxL,cableLength,suctionCups,productId])=>({
    id:"jbl-protemp-b-" + model + "-iii",category:"heater" as const,brand:"JBL",model:"PROTEMP b" + model + " III",
    specifications:"Tatlı su bitkili akvaryumları için 24 V taban ısıtma kablosu · " + power + " W · " + minL + "–" + maxL + " L · " + cableLength + " m ısıtma kablosu · " + suctionCups + " vantuz · yalnız tabanda besin dolaşımını destekler; suyu ısıtan termostatlı ana ısıtıcının yerine geçmez · kumda önerilmez, en az 1,5 mm çakıl gerekir",
    powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,additionalSourceUrls:["https://www.jbl.de/de-de/productsv2/download_instruction_manual_pdf/25036144"],verifiedAt:"2026-10-30",
  })),
  ...([
    ["10",10,50,120,"3,6","2 × 1,8",20],
    ["20",20,100,250,"4,9","2 × 2,0",30],
    ["40",40,200,400,"7,0","2 × 2,2",30],
    ["60",60,300,600,"9,0","2 × 2,5",40],
  ] as const).map(([model,power,minL,maxL,cableLength,coldLeadLength,suctionCups])=>({
    id:"jbl-protemp-b-" + model + "-archive",category:"heater" as const,brand:"JBL",model:"PROTEMP b" + model + " (Arşiv)",
    specifications:"Arşiv 12 V taban ısıtma kablosu · " + power + " W · " + minL + "–" + maxL + " L · " + cableLength + " m ısıtma kablosu · " + coldLeadLength + " m soğuk iletken · " + suctionCups + " vantuz · güncel PROTEMP b III nesliyle karıştırılmamalı · ana su ısıtıcısının yerine geçmez · kumda önerilmez, en az 1,5 mm çakıl gerekir",
    powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,passiveComponent:true,sourceUrl:"https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30",
  })),
  ...([
    ["40",40,200,400,"7,0","2 × 2,2",30,15292],
    ["60",60,300,600,"9,0","2 × 2,5",40,15293],
  ] as const).map(([model,power,minL,maxL,cableLength,coldLeadLength,suctionCups,downloadId])=>({
    id:"jbl-protemp-b-" + model + "-ii-archive",category:"heater" as const,brand:"JBL",model:"PROTEMP b" + model + " II (Arşiv)",
    specifications:"Arşiv ikinci nesil 12 V taban ısıtma kablosu · " + power + " W · " + minL + "–" + maxL + " L · " + cableLength + " m ısıtma kablosu · " + coldLeadLength + " m soğuk iletken · " + suctionCups + " vantuz · güncel PROTEMP b III nesliyle karıştırılmamalı · ana su ısıtıcısının yerine geçmez",
    powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,passiveComponent:true,sourceUrl:"https://www.jbl.de/?mod=download&id=" + downloadId + "&country=ch&lang=de",verifiedAt:"2026-10-30",
  })),
  {id:"jbl-protemp-external",category:"heater",brand:"JBL",model:"PROTEMP EXTERNAL",specifications:"2026 nesli dış filtre dönüş hattı seramik ısıtıcısı · 500 W azami çıkış · 10–600 L · 20–35 °C dijital ayar · 12/16, 16/22 ve 19/25 mm döner hortum bağlantıları · aşırı ısınma ve kuru çalışma koruması",powerW:500,recommendedMinL:10,recommendedMaxL:600,sourceUrl:"https://www.jbl.de/en-mu/productsv2/detail/25210646",additionalSourceUrls:["https://www.jbl.de/en-fr/press/detail/981"],verifiedAt:"2026-09-16"},
  {id:"jbl-proair-a60",category:"air_pump",brand:"JBL",model:"PROAIR a60",specifications:"Güncel tek çıkışlı hava motoru · 60 L/saat · 2,5 W · >80 mbar · 39 dB(A) · 40–120 L · 2 m hortum, çek valf ve hava taşı dahil · debi ayarı yok",ratedFlowLph:60,powerW:2.5,recommendedMinL:40,recommendedMaxL:120,sourceUrl:"https://www.jbl.de/en-mu/productsv2/detail/25135894",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25024090","https://www.jbl.de/en/press/detail/971/new-powerful-and-quiet-air-pumps-from-jbl?country=us"],verifiedAt:"2026-09-16"},
  {id:"jbl-proair-a100",category:"air_pump",brand:"JBL",model:"PROAIR a100",specifications:"Güncel elektronik ayarlı tek çıkışlı hava motoru · 100 L/saat · 2,5 W · >80 mbar · 39 dB(A) · 60–200 L · 2 m hortum, çek valf ve hava taşı dahil",ratedFlowLph:100,powerW:2.5,recommendedMinL:60,recommendedMaxL:200,adjustableFlow:true,sourceUrl:"https://www.jbl.de/en-us/productsv2/detail/25136630",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25024090","https://www.jbl.de/en/press/detail/971/new-powerful-and-quiet-air-pumps-from-jbl?country=us"],verifiedAt:"2026-09-16"},
  {id:"jbl-proair-a200",category:"air_pump",brand:"JBL",model:"PROAIR a200",specifications:"Güncel elektronik ayarlı tek çıkışlı hava motoru · 200 L/saat · 3,2 W · >130 mbar · 43 dB(A) · 90–300 L · 2 m hortum, çek valf ve 5 cm hava taşı dahil",ratedFlowLph:200,powerW:3.2,recommendedMinL:90,recommendedMaxL:300,adjustableFlow:true,sourceUrl:"https://www.jbl.de/en-mt/productsv2/detail/25141072",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25024090","https://www.jbl.de/en/press/detail/971/new-powerful-and-quiet-air-pumps-from-jbl?country=us"],verifiedAt:"2026-09-16"},
  {id:"jbl-proair-a400",category:"air_pump",brand:"JBL",model:"PROAIR a400",specifications:"Güncel iki çıkışlı, elektronik ve mekanik ayarlı hava motoru · 400 L/saat · 5 W · >140 mbar · 47 dB(A) · 160–600 L · iki hortum, iki çek valf ve iki 5 cm hava taşı dahil",ratedFlowLph:400,powerW:5,recommendedMinL:160,recommendedMaxL:600,adjustableFlow:true,sourceUrl:"https://www.jbl.de/en-us/productsv2/detail/25148666",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25024090","https://www.jbl.de/en/press/detail/971/new-powerful-and-quiet-air-pumps-from-jbl?country=us"],verifiedAt:"2026-11-09"},
  {id:"jbl-proair-a600",category:"air_pump",brand:"JBL",model:"PROAIR a600",specifications:"Güncel iki çıkışlı, elektronik ve mekanik ayarlı hava motoru · 600 L/saat · 10 W · >250 mbar · 48 dB(A) · 200–800 L · iki hortum, iki çek valf ve iki 5 cm hava taşı dahil",ratedFlowLph:600,powerW:10,recommendedMinL:200,recommendedMaxL:800,adjustableFlow:true,sourceUrl:"https://www.jbl.de/en-us/productsv2/detail/25149217",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25024090","https://www.jbl.de/en/press/detail/971/new-powerful-and-quiet-air-pumps-from-jbl?country=us"],verifiedAt:"2026-09-16"},
  {id:"jbl-proair-a50-archive",category:"air_pump",brand:"JBL",model:"PROAIR a50 (Arşiv)",specifications:"Önceki PROAIR nesli tek çıkışlı hava motoru · 50 L/saat · >160 mbar · 10–50 L · 2 m hortum, çek valf ve hava taşı dahil · üretici ürün sayfası 2,3 W, resmî kılavuz 3 W yayımladığı için güç otomatik değerlendirmeye alınmaz · güncel PROAIR a60 ile karıştırılmamalı",ratedFlowLph:50,recommendedMinL:10,recommendedMaxL:50,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25153995",additionalSourceUrls:["https://www.jbl.de/en-gb/productsv2/download_instruction_manual_pdf/25000258"],verifiedAt:"2026-10-30"},
  {id:"jbl-prosilent-a50-archive",category:"air_pump",brand:"JBL",model:"ProSilent a50 (Arşiv)",specifications:"PROAIR a50'den önceki arşiv tek çıkışlı hava motoru · 50 L/saat · 2,3 W · >160 mbar · 10–50 L · 2 m hortum, çek valf ve hava taşı dahil",ratedFlowLph:50,powerW:2.3,recommendedMinL:10,recommendedMaxL:50,sourceUrl:"https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf",verifiedAt:"2026-10-30"},
  ...([
    ["100",100,undefined,undefined,undefined,1,25155273,"Arşiv tek çıkışlı ayarlanabilir hava motoru · >160 mbar · kaynaklar gücü (arşiv ürün sayfası 2,5 W, 2015 kataloğu 2,9 W, kullanım kılavuzu 3 W) ve akvaryum hacmini (arşiv ürün sayfası 60–200 L, katalog ve kılavuz 40–150 L) farklı yayımladığı için ikisi de otomatik değerlendirmeye alınmaz"],
    ["200",200,undefined,50,300,1,25137988,"Arşiv tek çıkışlı ayarlanabilir hava motoru · >160 mbar · resmî ürün sayfası 3,5 W, kullanım kılavuzu 3,4 W yayımladığı için güç otomatik değerlendirmeye alınmaz"],
    ["300",300,3.9,100,400,2,25147843,"Arşiv iki çıkışlı ayarlanabilir hava motoru · >160 mbar"],
    ["400",400,5.5,200,600,2,25152355,"Arşiv iki çıkışlı ayarlanabilir hava motoru · resmî eski ürün sayfası ve kılavuz basıncı farklı verdiği için basınç değeri gösterilmez"],
  ] as const).map(([model,flow,power,minL,maxL,outlets,productId,description])=>({
    id:"jbl-prosilent-a" + model + "-archive",category:"air_pump" as const,brand:"JBL",model:"PROSILENT a" + model + " (Arşiv)",
    specifications:description + " · " + flow + " L/saat" + (minL === undefined ? "" : " · " + minL + "–" + maxL + " L") + " · " + outlets + " hava çıkışı · hortum, çek valf ve hava taşı dahil · güncel PROAIR nesliyle karıştırılmamalı",
    ratedFlowLph:flow,...(power === undefined ? {} : {powerW:power}),...(minL === undefined ? {} : {recommendedMinL:minL,recommendedMaxL:maxL}),adjustableFlow:true,
    sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,additionalSourceUrls:["https://www.jbl.de/en-ie/productsv2/download_instruction_manual_pdf/25000245","https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf"],verifiedAt:"2026-10-30",
  })),
  ...([
    ["100",60,1.5,false,"1,0"],
    ["200",100,2,true,"1,3"],
    ["500",150,2.5,true,"1,6"],
  ] as const).map(([model,flow,power,adjustable,maxHeadM])=>({
    id:"jbl-prosilent-s" + model + "-archive",category:"air_pump" as const,brand:"JBL",model:"ProSilent S" + model + " (Arşiv)",
    specifications:"1999–2012 dönemi arşiv hava motoru · " + flow + " L/saat · " + power + " W · azami " + maxHeadM + " m basma yüksekliği · " + (adjustable ? "mekanik debi ayarlı" : "debi ayarı yok") + " · güncel PROAIR ve sonraki PROSILENT a nesilleriyle karıştırılmamalı",
    ratedFlowLph:flow,powerW:power,...(adjustable ? {adjustableFlow:true} : {}),
    sourceUrl:"https://www.jbl.de/de/download/458/Gebrauchsanleitungen/JBL_ProSilent.pdf",
    additionalSourceUrls:["https://www.jbl.de/en/products/group/1732/prosilent-s100200500ecoair?country=us","https://www.terrafauna.ch/download/kat_jbl_2012_de.pdf"],verifiedAt:"2026-09-17",
  })),
  {id:"jbl-ecoair-40-archive",category:"air_pump",brand:"JBL",model:"EcoAir 40 (Arşiv)",specifications:"Eski JBL CristalProfi i40, ArtemioSet ve BabyHome sistemleriyle verilen tek çıkışlı hava motoru · yaklaşık 80 L/saat · 3 W · 230 V / 50 Hz · akvaryum hacmi yayımlanmamış",ratedFlowLph:80,powerW:3,sourceUrl:"https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf",additionalSourceUrls:["https://store-factory-medias.s3.eu-west-3.amazonaws.com/www.animabassin.com/media/JBL_CristalProfi_i40.pdf","https://www.jbl.de/en-gb/productsv2/download_instruction_manual_pdf/25000088","https://www.jbl.de/en/products/group/1732/prosilent-s100200500ecoair?country=us"],verifiedAt:"2026-09-25"},
  {id:"jbl-prosilent-safe",category:"other",brand:"JBL",model:"ProSilent Safe",specifications:"4/6 mm hava hortumu için su geri akışını önleyen çek valf · gövde oku akvaryuma doğru bakacak şekilde bağlanır · bağımsız hava motoru değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25153561",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25024090"],verifiedAt:"2026-10-30"},
  {id:"jbl-prosilent-control",category:"other",brand:"JBL",model:"ProSilent Control",specifications:"Bir hava girişini ayrı ayrı hassas ayarlanabilen iki çıkışa bölen dağıtıcı · ek dağıtıcılarla genişletilebilir · duvara sabitlenebilir · bağımsız hava motoru değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25143426",verifiedAt:"2026-10-30"},
  {id:"jbl-prosilent-tube",category:"other",brand:"JBL",model:"ProSilent Tube",specifications:"Hava motorları için 4/6 mm çapında 2,5 m esnek hortum · CO₂ sistemlerinde kullanılmaz · bağımsız hava motoru değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25143796",verifiedAt:"2026-10-30"},
  {id:"jbl-backflow-protection-archive",category:"other",brand:"JBL",model:"backflow protection (Arşiv)",specifications:"Hava motoru hortumunda suyun cihaza geri akmasını önleyen eski JBL çek valfi · güncel ProSilent Safe ile karıştırılmamalı · bağımsız hava motoru değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/detail/2473/jbl-backflow-protection?country=is",additionalSourceUrls:["https://www.jbl.de/en/products/group/3641/accessories-aeration?country=sy"],verifiedAt:"2026-09-17"},
  ...([
    ["4-6","4/6 Air",4,25141929],
    ["9-12","9/12",2.5,25143311],
    ["12-16","12/16",2.5,25143108],
    ["16-22","16/22",2.5,25146707],
  ] as const).map(([id,diameter,lengthM,productId])=>({
    id:"jbl-aquatube-green-" + id,category:"other" as const,brand:"JBL",model:"Aquatube GREEN " + diameter + ", " + String(lengthM).replace(".",",") + " m",
    specifications:"Akvaryum ve havuz için ağır metal içermeyen yeşil şeffaf hortum · Ø " + diameter.replace(" Air","") + " mm · " + String(lengthM).replace(".",",") + " m · ozon, tuz, asit, alkali, yağ ve polar olmayan çözücülere dayanıklı" + (diameter === "4/6 Air" ? " · hava motoru kullanımına uygun" : " · su hortumu"),
    passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,verifiedAt:"2026-10-30",
  })),
  ...([
    ["4-6","4/6 Air",4,25139369],
    ["9-12","9/12",2.5,25146946],
    ["12-16","12/16",2.5,25147600],
    ["16-22","16/22",2.5,25139363],
    ["19-27","19/25",2.5,25140120],
  ] as const).map(([id,diameter,lengthM,productId])=>({
    id:"jbl-aquatube-grey-" + id,category:"other" as const,brand:"JBL",model:"Aquatube GREY " + diameter + ", " + String(lengthM).replace(".",",") + " m",
    specifications:"Akvaryum ve havuz için ağır metal içermeyen gri şeffaf hortum · Ø " + diameter.replace(" Air","") + " mm · " + String(lengthM).replace(".",",") + " m · ozon, tuz, asit, alkali, yağ ve polar olmayan çözücülere dayanıklı" + (diameter === "4/6 Air" ? " · hava motoru kullanımına uygun" : " · su hortumu") + (diameter === "19/25" ? " · JBL'in yeni ürün sayfası ve ürün adı 19/25 yazıyor; eski sayfanın seçilebilir model etiketi 19/27'ydi" : ""),
    passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,verifiedAt:"2026-10-30",
  })),
  {id:"jbl-silicone-hose-4-6",category:"other",brand:"JBL",model:"Silicone Hose 4/6 mm, 2,5 m",specifications:"Hava motorları için ağır metal içermeyen, silikon benzeri esnek hortum · Ø 4/6 mm · 2,5 m · CO₂ için uygun değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25146858",verifiedAt:"2026-10-30"},
  ...([
    ["4-6",4,6,180,25136632],
    ["9-12",9,12,60,25151742],
    ["12-16",12,16,40,25151895],
    ["16-22",16,22,18,25141517],
  ] as const).map(([id,innerMm,outerMm,lengthM,productId])=>(
  {
    id:"jbl-aquarium-tubing-green-cardboard-" + id,category:"other" as const,brand:"JBL",model:"Aquarium tubing GREEN cardboard reel " + innerMm + "/" + outerMm + " mm, " + lengthM + " m",
    specifications:"Güncel çevre dostu karton makaralı yeşil şeffaf hortum · Ø " + innerMm + "/" + outerMm + " mm · " + lengthM + " m · ağır metal içermez · ozon, tuz, asit, alkali, yağ ve polar olmayan çözücülere dayanıklı" + (id === "4-6" ? " · hava beslemesine uygun" : " · su hortumu"),
    // JBL'in yeni sayfası metre başına satılan karton makaralı hortumu anlatıyor, makara uzunluğunu ve ağır metal içermediğini yazmıyor;
    // ikisi de eski sayfanın arşiv kopyasında (ağır metal bilgisi "Product information" sekmesinde).
    passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,additionalSourceUrls:["https://web.archive.org/web/20251112112357/https://www.jbl.de/en/products/detail/9218/jbl-aquarium-tubing-green?country=es"],verifiedAt:"2026-10-31",
  })),
  ...([
    ["4-6",4,6,180,25140817],
    ["9-12",9,12,60,25150387],
    ["12-16",12,16,40,25147097],
    ["16-22",16,22,18,25151359],
  ] as const).map(([id,innerMm,outerMm,lengthM,productId])=>(
  {
    id:"jbl-aquarium-tubing-grey-cardboard-" + id,category:"other" as const,brand:"JBL",model:"Aquarium tubing GREY cardboard reel " + innerMm + "/" + outerMm + " mm, " + lengthM + " m",
    specifications:"Güncel çevre dostu karton makaralı gri şeffaf hortum · Ø " + innerMm + "/" + outerMm + " mm · " + lengthM + " m · ağır metal içermez · gri renk hortum içinde alg oluşumunu azaltır" + (id === "4-6" ? " · hava beslemesine uygun" : " · su hortumu"),
    passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,additionalSourceUrls:["https://web.archive.org/web/20200921104622/https://www.jbl.de/en/products/detail/9215/jbl-aquarium-tubing-grey"],verifiedAt:"2026-10-31",
  })),
  {id:"jbl-aquarium-tubing-silicone-cardboard-4-6",category:"other",brand:"JBL",model:"Aquarium tubing silicone cardboard reel 4/6 mm, 180 m",specifications:"Güncel çevre dostu karton makaralı yarı şeffaf, silikon benzeri hava hortumu · Ø 4/6 mm · 180 m · ağır metal içermez · CO₂ ve ozon için özel gaz hortumu yerine kullanılmaz",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/detail/9223/jbl-aquarium-tubing-silicone?country=gb",additionalSourceUrls:["https://www.jbl.de/en/products/group/9212/tubing-on-wheel-carton?country=gb"],verifiedAt:"2026-09-17"},
  ...([
    ["4-6",4,6,200],
    ["9-12",9,12,70],
    ["12-16",12,16,50],
    ["16-22",16,22,25],
  ] as const).map(([id,innerMm,outerMm,lengthM])=>({
    id:"jbl-aquarium-tubing-green-reel-" + id + "-archive",category:"other" as const,brand:"JBL",model:"Aquarium tubing GREEN on reel " + innerMm + "/" + outerMm + " mm (Arşiv)",
    specifications:"Arşiv plastik makaralı yeşil şeffaf hortum · Ø " + innerMm + "/" + outerMm + " mm · " + lengthM + " m · ağır metal içermez · güncel karton makaralı Aquatube GREEN ile karıştırılmamalı",
    passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/detail/2462/jbl-aquarium-tubing-green-on-reel?country=es",verifiedAt:"2026-09-17",
  })),
  ...([
    ["4-6",4,6,200],
    ["9-12",9,12,70],
    ["12-16",12,16,50],
    ["16-22",16,22,25],
  ] as const).map(([id,innerMm,outerMm,lengthM])=>(
  {
    id:"jbl-aquarium-tubing-grey-reel-" + id + "-archive",category:"other" as const,brand:"JBL",model:"Aquarium tubing GREY on reel " + innerMm + "/" + outerMm + " mm (Arşiv)",
    specifications:"Arşiv plastik makaralı gri şeffaf hortum · Ø " + innerMm + "/" + outerMm + " mm · " + lengthM + " m · ağır metal içermez · güncel karton makaralı Aquatube GREY ile karıştırılmamalı",
    passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/detail/2817/jbl-aquarium-tubing-grey-on-reel?country=gb",additionalSourceUrls:["https://www.jbl.de/en/products/group/9211/tubing-wheel-plastic?country=sg","https://manuals.plus/m/c521f65e88ac8ef193cc4651f9dd8a68fb280772c5e7e236d08cf5fd230d2f56"],verifiedAt:"2026-09-17",
  })),
  {id:"jbl-silicone-hose-4-6-reel-archive",category:"other",brand:"JBL",model:"silicone hose 4/6 mm on reel (Arşiv)",specifications:"Arşiv karton makaralı yarı şeffaf, silikon benzeri hava hortumu · Ø 4/6 mm · 100 m · ağır metal içermez · bağımsız hava motoru değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/?country=ge&id=2465&lang=en&mod=productpdf",additionalSourceUrls:["https://www.jbl.de/en/products/group/9211/tubing-wheel-plastic?country=sg"],verifiedAt:"2026-09-17"},
  ...([["12/16",25209806],["16/22",25209939],["19/25",25209884]] as const).map(([diameter,productId])=>(
  {
    id:"jbl-double-stopcock-quick-coupling-" + diameter.replace("/","-"),category:"other" as const,brand:"JBL",model:"Double stopcock + quick coupling " + diameter + " mm",
    specifications:"Tatlı ve deniz suyuna dayanıklı POM/ABS çift musluklu hızlı bağlantı · Ø " + diameter + " mm hortum · tam su akışını korur · 4 bar musluk suyu basıncı için tasarlanmamıştır · farklı çapları birbirine bağlamak sızıntı riski oluşturabilir",
    passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,additionalSourceUrls:["https://www.jbl.de/tr-tr/press/detail/894"],verifiedAt:"2026-10-30",
  })),
  ...([
    ["12-16","12/16",16,25201408],
    ["16-22","16/22",22,25202217],
  ] as const).map(([id,diameter,outerMm,productId])=>(
  {
    id:"jbl-antikink-" + id,category:"other" as const,brand:"JBL",model:"AntiKink " + diameter + " mm",
    specifications:"Hortumun kıvrılıp basınçla ayrılmasını ve debi kaybını önleyen iki parçalı koruma · " + diameter + " mm hortum · azami dış çap Ø " + outerMm + " mm",
    passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,verifiedAt:"2026-10-30",
  })),
  {id:"jbl-clipsafe-vario",category:"other",brand:"JBL",model:"ClipSafe Vario",specifications:"Su değişiminde hortumu akvaryum veya kovaya sabitleyen iki ayarlanabilir klips · 9–27 mm hortum · yaklaşık 2,5 cm'ye kadar kenar kalınlığı · iki cam koruma pedi dahil",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25173179",verifiedAt:"2026-10-30"},
  {id:"jbl-clipsafe-archive",category:"other",brand:"JBL",model:"ClipSafe (Arşiv)",specifications:"Su değişiminde 12 ve 16 mm hortumu akvaryum veya kovaya sabitleyen iki eski nesil klips · güncel 9–27 mm ayarlı ClipSafe Vario ile karıştırılmamalı",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/detail/2456/jbl-clipsafe?country=gr",additionalSourceUrls:["https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf"],verifiedAt:"2026-09-17"},
  {id:"jbl-cleany",category:"other",brand:"JBL",model:"Cleany",specifications:"Filtre ve pompa hortumları için iki uçlu çelik spiral temizleme fırçası · 160 cm · 9–30 mm iç çaplı hortumlar · kirli hortumdan kaynaklanan debi kaybını azaltmaya yardımcı olur",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25156459",additionalSourceUrls:["https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf"],verifiedAt:"2026-10-30"},
  {id:"jbl-suction-cup-clip-6",category:"other",brand:"JBL",model:"Suction cup with clip 6 mm",specifications:"Şeffaf yumuşak PVC vantuz ve ayrılabilir POM klips · 5–7 mm çaplı hortum, boru ve cam parçalar için · pakette 2 vantuz ve 2 klips",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25178431",verifiedAt:"2026-10-30"},
  {id:"jbl-suction-cup-clip-12",category:"other",brand:"JBL",model:"Suction cup with clip 12 mm",specifications:"12 mm çaplı nesneler için ayrılabilir sağlam klipsli kauçuk vantuz · pakette 2 vantuz ve 2 klips",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25183935",verifiedAt:"2026-10-30"},
  {id:"jbl-suction-cup-clip-16",category:"other",brand:"JBL",model:"Suction cup with clip 16 mm",specifications:"16 mm çaplı nesneler için ayrılabilir sağlam klipsli kauçuk vantuz · pakette 2 vantuz ve 2 klips",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25184118",verifiedAt:"2026-10-30"},
  {id:"jbl-suction-cup-clip-23",category:"other",brand:"JBL",model:"Suction cup with clip 23 mm",specifications:"23–28 mm çaplı nesneler için ayrılabilir sağlam klipsli kauçuk vantuz · pakette 2 vantuz ve 2 klips",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25177521",verifiedAt:"2026-10-30"},
  {id:"jbl-suction-cup-clip-37",category:"other",brand:"JBL",model:"Suction cup with clip 37 mm",specifications:"37–45 mm çaplı nesneler için ayrılabilir sağlam klipsli kauçuk vantuz · pakette 2 vantuz ve 2 klips",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25199333",verifiedAt:"2026-10-30"},
  {id:"jbl-suction-cup-hole-5-archive",category:"other",brand:"JBL",model:"Suction cup with hole 5 mm (Arşiv)",specifications:"5 mm çaplı nesneler ve eski Aquarium Thermometer Mini için delikli kauçuk vantuz · resmî vantuz grubunda arşiv ürünüdür",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/detail/6643/jbl-suction-cup-with-hole-5-mm?country=gb",additionalSourceUrls:["https://www.jbl.de/en/products/group/2158/suction-cups?country=sg"],verifiedAt:"2026-09-17"},
  {id:"jbl-suction-cup-hole-5-6",category:"other",brand:"JBL",model:"Suction cup with hole 5/6 mm",specifications:"Yaklaşık 6 mm çaplı termometre ve hava hortumu gibi nesneler için kapalı delikli kauçuk vantuz · pakette 2 adet",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25199871",verifiedAt:"2026-10-30"},
  {id:"jbl-suction-cup-hole-12",category:"other",brand:"JBL",model:"Suction cup with hole 12 mm",specifications:"12 mm çaplı nesneler ve cam akvaryum termometreleri için delikli kauçuk vantuz · pakette 2 adet",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25200715",verifiedAt:"2026-10-30"},
  {id:"jbl-slotted-suction-cup-2",category:"other",brand:"JBL",model:"Slotted suction cup 2 mm",specifications:"Taban ısıtma kablolarını sabitleyen yarıklı kauçuk vantuz · 2–4 mm çaplı kablo ve nesneler için · pakette 6 adet",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25168458",verifiedAt:"2026-10-30"},
  {id:"jbl-babyhome-oxygen",category:"other",brand:"JBL",model:"BabyHome Oxygen",specifications:"Kapaklı ekstra büyük yavruluk · tekli, ikili veya büyütme kabı olarak kullanılabilir · airlift su dolaşımı · iki yumurtlama ızgarası · hava motoru, hortum ve hava taşı dahil · 3 W",powerW:3,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25135206",verifiedAt:"2026-10-30"},
  {id:"jbl-babyhome-pro-air",category:"other",brand:"JBL",model:"BabyHome pro Air",specifications:"Canlı doğuran yavruları ile hasta veya agresif balıkları ayırmak için tekli/ikili yavruluk · 200 × 98 × 98 mm · yumurtlama ızgarası yarıkları 2 mm, yan yarıklar 0,5–0,8 mm · hava taşı takılabilir, hava motoru dahil değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25141674",verifiedAt:"2026-10-30"},
  {id:"jbl-nbox",category:"other",brand:"JBL",model:"NBox",specifications:"Yavru, hasta veya agresif balıkları ayırmak için ağ yavruluk · 2 L · 17 × 12,5 × 13,5 cm · kaba filtre pamuğuyla yumurtlama kutusu olarak kullanılabilir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25197831",verifiedAt:"2026-10-30"},
  {id:"jbl-discon",category:"other",brand:"JBL",model:"DisCon",specifications:"Diskusların yumurta bırakması için nötr ve kırılmaz plastik yumurtlama konisi · 25,5 cm yükseklik · Ø 11,1 cm · sıcak suyla temizlenebilir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25157332",verifiedAt:"2026-10-30"},
  {id:"jbl-ceramic-spawning-cave",category:"other",brand:"JBL",model:"Ceramic spawning cave",specifications:"Vatoz ve Pelvicachromis gibi mağara yumurtlayan tatlı su balıkları için nötr pişmiş kil mağara · üreme dışında saklanma alanı · 12,5 cm yükseklik · Ø 11,5 cm",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25196783",verifiedAt:"2026-10-30"},
  {id:"jbl-aquarium-thermometer-float",category:"other",brand:"JBL",model:"Aquarium Thermometer Float",specifications:"Vantuzlu ve serbest bırakıldığında dik yüzen cam akvaryum termometresi · ideal sıcaklık aralığı işaretli · aside ve alkaliye dayanıklı vantuz · JBL SSS'ye göre renkli alkol dolgulu ve cıva içermez",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25154108",additionalSourceUrls:["https://www.jbl.de/en-dk/productsv2/detail/25153887"],verifiedAt:"2026-10-31"},
  {id:"jbl-aquarium-thermometer-slim",category:"other",brand:"JBL",model:"Aquarium Thermometer Slim",specifications:"Vantuzlu ince cam akvaryum termometresi · 15 cm Alman üretimi cam kapiler · 0–50 °C gösterim aralığı · aside ve alkaliye dayanıklı vantuz",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25134781",verifiedAt:"2026-10-30"},
  {id:"jbl-aquarium-thermometer-digital-strip",category:"other",brand:"JBL",model:"Aquarium Thermometer Digital",specifications:"Akvaryum camının dışına yapıştırılan dijital gösterimli sıcaklık şeridi · ideal sıcaklık aralığı işaretli · tatlı ve deniz suyu için",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25145361",verifiedAt:"2026-10-30"},
  {id:"jbl-aquarium-thermometer-mini",category:"other",brand:"JBL",model:"Aquarium Thermometer Mini",specifications:"Küçük akvaryumlar için vantuzlu mini cam termometre · 60 mm uzunluk, Ø 5 mm · 0–50 °C ölçek · 2 °C kademeler · zehirsiz mavi alkol dolgulu ve cıvasız",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25134632",additionalSourceUrls:["https://www.jbl.de/de/blog/detail/850/thermometer-fuer-das-aquarium-eine-uebersicht?country=de"],verifiedAt:"2026-10-31"},
  {id:"jbl-aquarium-thermometer-digiscan",category:"other",brand:"JBL",model:"Aquarium Thermometer DigiScan",specifications:"Akvaryum camının dışına cırtlı pedle takılan dijital termometre · 0–40 °C, 0,1 °C gösterim · ±1,0 °C doğruluk · 6,5 × 5,0 cm · LR44 pil gerekir ve suya daldırılmaz",sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25153257",verifiedAt:"2026-10-30"},
  {id:"jbl-aquarium-thermometer-digiscan-alarm-archive",category:"other",brand:"JBL",model:"Aquarium Thermometer DigiScan Alarm",specifications:"Akvaryum camının dışına cırtlı pedle takılan dijital termometre · 0–37 °C, 0,1 °C gösterim · ±1,0 °C doğruluk · 18 °C altı ve 28 °C üstünde yanıp sönen sabit alarm · 5 × 3,5 cm · LR1130 pil gerekir, pakette yoktur · suya daldırılmaz · JBL'in yeni ürün sayfasında yeniden satışta",sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25148218",additionalSourceUrls:["https://www.jbl.de/de-de/productsv2/download_instruction_manual_pdf/25057604"],verifiedAt:"2026-10-30"},
  {id:"jbl-aquarium-thermometer-digiscan-tube",category:"other",brand:"JBL",model:"Aquarium Thermometer DigiScan Tube",specifications:"Su taşıyan filtre hortumuna yaylı klipsle takılan dijital termometre · 12–26 mm hortumlar · 18 °C altı ve 28 °C üstünde sabit alarm · 5,0 × 3,5 × 1,8 cm · LR1130 pil dahil",sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25142213",verifiedAt:"2026-10-30"},
  {id:"jbl-hydrometer",category:"other",brand:"JBL",model:"Hydrometer (Arşiv)",specifications:"Arşiv ürün · deniz akvaryumlarında yoğunluk ölçümü için hassas cam mil ve ölçüm kabı · 1,016–1,028 okuma aralığı, 1,021–1,025 önerilen aralık · 0,0005 çözünürlük · 9–32 °C termometre ve sıcaklık düzeltme ölçeği · 33,5 cm taşıma/ölçüm silindiri",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25161712",verifiedAt:"2026-10-30"},
  ...([
    ["80x41","80x40",25140046],
    ["60x31","60x30",25140572],
    ["100x40","100x40",25140621],
    ["100x50","100x50",25137187],
    ["120x40","120x40",25140497],
    ["120x50","120x50",25141447],
    ["150x51","150x50",25142392],
  ] as const).map(([idSize,size,productId])=>(
  {
    id:"jbl-aquapad-" + idSize.replace("x","-"),category:"other" as const,brand:"JBL",model:"AquaPad " + size,
    specifications:"Akvaryum ve teraryumlar için özel altlık · " + size.replace("x"," × ") + " cm" + (idSize === size ? "" : " (JBL'in yeni ürün adı; eski ürün sayfası " + idSize.replace("x"," × ") + " cm yazıyordu)") + " · zemindeki pürüzleri dengeler, cam gerilimi ve noktasal yük riskini azaltır · ağır taş düzenlerinde akvaryum içinde de kullanılabilir · ısı kaybını azaltmaya yardımcı olur",
    passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,verifiedAt:"2026-10-30",
  })),
  ...([[20,25178840,25203868],[30,25192250,25180815]] as const).flatMap(([lengthCm,straightId,curvedId])=>([
    {id:"jbl-proscape-tools-s" + lengthCm + "-straight",category:"other" as const,brand:"JBL",model:"PROSCAPE TOOLS S" + lengthCm + " STRAIGHT",specifications:"Aquascaping için düz bitki budama makası · " + lengthCm + " cm · Japon üretimi paslanmaz çelik · tuzlu su kullanımından sonra tatlı suyla durulanıp kurutulmalı" + (lengthCm === 30 ? " · JBL'in yeni S30 sayfasının metni S20'nin 20 cm değerini tekrarlıyor; 30 cm ürün adında ve ProScape rehberinde" : ""),passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + straightId,additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
    {id:"jbl-proscape-tools-s" + lengthCm + "-curved",category:"other" as const,brand:"JBL",model:"PROSCAPE TOOLS S" + lengthCm + " CURVED",specifications:"Aquascaping için açılı bitki budama makası · " + lengthCm + " cm · Japon üretimi paslanmaz çelik · tuzlu su kullanımından sonra tatlı suyla durulanıp kurutulmalı" + (lengthCm === 30 ? " · JBL'in yeni S30 sayfasının metni S20'nin 20 cm değerini tekrarlıyor; 30 cm ürün adında ve ProScape rehberinde" : ""),passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + curvedId,additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
  ])),
  {id:"jbl-proscape-tools-s20-wave",category:"other",brand:"JBL",model:"PROSCAPE TOOLS S20 WAVE",specifications:"Aquascaping için dalgalı biçimli bitki budama makası · 20 cm · Japon üretimi paslanmaz çelik · zemin örtücü bitkilerin bakımı için",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25180980",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
  {id:"jbl-proscape-tools-s16-spring",category:"other",brand:"JBL",model:"PROSCAPE TOOLS S16 SPRING",specifications:"Yosun ve zemin örtücü bitkiler için yaylı kavisli makas · 16 cm · Japon üretimi paslanmaz çelik · tuzlu su kullanımından sonra tatlı suyla durulanıp kurutulmalı",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25186207",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
  {id:"jbl-proscape-tools-p30-straight",category:"other",brand:"JBL",model:"PROSCAPE TOOLS P30 STRAIGHT",specifications:"Aquascaping için düz bitki cımbızı · 30 cm · çapraz yivli uçlu Japon üretimi paslanmaz çelik",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25181644",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
  {id:"jbl-proscape-tools-p30-slim-line",category:"other",brand:"JBL",model:"PROSCAPE TOOLS P30 SLIM LINE",specifications:"Küçük zemin örtücü bitkiler için ince düz aquascaping cımbızı · 30 cm · çapraz yivli uçlu Japon üretimi paslanmaz çelik",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25182061",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
  {id:"jbl-proscape-tools-p30-curved",category:"other",brand:"JBL",model:"PROSCAPE TOOLS P30 CURVED",specifications:"Aquascaping için açılı bitki cımbızı · 30 cm · çapraz yivli uçlu Japon üretimi paslanmaz çelik",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25183317",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
  {id:"jbl-proscape-tools-sp30-straight",category:"other",brand:"JBL",model:"PROSCAPE TOOLS SP30 STRAIGHT",specifications:"Aquascaping zemini biçimlendirmek ve dikim yapmak için çift uçlu spatula · 30 cm · 62 mm ve 25 mm iki spatula ucu · Japon üretimi paslanmaz çelik",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25167391",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
  {id:"jbl-proscape-plantis-pins",category:"other",brand:"JBL",model:"PROSCAPE PLANTIS PINS",specifications:"Bitkileri tabana sabitlemek için kırılmaz plastik bitki pimleri · tatlı ve deniz suyu için · pakette 12 adet",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25157717",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-10-30"},
  {id:"jbl-combifix",category:"other",brand:"JBL",model:"CombiFix",specifications:"Eller ıslanmadan bitki artığı, batmış malzeme veya ölü canlıları almak için plastik akvaryum maşası · 46 cm · tatlı ve deniz suyu için · suda batar",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25198415",verifiedAt:"2026-10-30"},
  {id:"jbl-prosilent-aeras-micro-s2",category:"other",brand:"JBL",model:"ProSilent Aeras Micro S2",specifications:"Tatlı ve deniz suyu için ekstra ince gözenekli kuvars karışımlı iki küresel hava taşı · her biri Ø 21 mm · bağımsız hava motoru değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25147900",verifiedAt:"2026-10-30"},
  {id:"jbl-prosilent-aeras-micro-s3",category:"other",brand:"JBL",model:"ProSilent Aeras Micro S3",specifications:"Tatlı ve deniz suyu için ekstra ince gözenekli kuvars karışımlı üç renkli silindirik hava taşı · 26 × 14 mm · her biri Ø 14 mm · bağımsız hava motoru değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25147424",additionalSourceUrls:["https://www.jbl.de/en/blog/detail/765/colourful-air-stones-for-diaphragm-pumps-small-but-perfectly-designed-prosilent-aeras-micro-s3?areas_id=1&country=sy&limit=350&sort_id=1"],verifiedAt:"2026-10-30"},
  ...([
    ["s","S",100,"https://www.jbl.de/en-ie/productsv2/detail/25046115"],
    ["m","M",140,"https://www.jbl.de/en-ie/productsv2/detail/25135751"],
  ] as const).map(([id,size,lengthMm,sourceUrl])=>({
    id:"jbl-prosilent-aeras-micro-" + id,category:"other" as const,brand:"JBL",model:"ProSilent Aeras Micro " + size,
    specifications:"Tatlı ve deniz suyu için ekstra ince gözenekli kuvars karışımlı, yeşil konik hava taşı · " + lengthMm + " mm · bağımsız hava motoru değildir",
    passiveComponent:true,sourceUrl,additionalSourceUrls:["https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf"],verifiedAt:"2026-09-17",
  })),
  ...([
    ["m","M",140,25148850],
    ["l","L",270,25148806],
  ] as const).map(([id,size,lengthMm,productId])=>({
    id:"jbl-prosilent-aeras-micro-plus-" + id,category:"other" as const,brand:"JBL",model:"ProSilent Aeras Micro Plus " + size,
    specifications:"Tatlı ve deniz suyu için ekstra ince gözenekli kuvars karışımlı, seri bağlanabilir uzun hava taşı · " + lengthMm + " mm · bağımsız hava motoru değildir",
    passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,additionalSourceUrls:["https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf"],verifiedAt:"2026-10-30",
  })),
  {id:"jbl-prosilent-aeras-micro-ball-l",category:"other",brand:"JBL",model:"ProSilent Aeras Micro Ball L",specifications:"Tatlı su, deniz suyu ve havuz kullanımı için ekstra ince gözenekli kuvars karışımlı küresel hava taşı · Ø 40 mm · kendi ağırlığıyla tabanda kalır · bağımsız hava motoru değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25149674",verifiedAt:"2026-10-30"},
  ...([
    ["s","S",45,"https://www.jbl.de/en-us/productsv2/detail/25136643","2026-09-17"],
    ["m","M",65,"https://www.jbl.de/de-de/productsv2/detail/25142711","2026-10-30"],
  ] as const).map(([id,size,lengthMm,sourceUrl,verifiedAt])=>({
    id:"jbl-aeras-marin-" + id + "-archive",category:"other" as const,brand:"JBL",model:"ProSilent Aeras Marin " + size + " (Arşiv)",
    specifications:"Deniz akvaryumu ve protein skimmer için çok ince kabarcık üreten kayın ağacı hava taşı · " + lengthMm + " mm · üretimden kaldırıldı · bağımsız hava motoru değildir",
    passiveComponent:true,sourceUrl,additionalSourceUrls:["https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf"],verifiedAt,
  })),
  ...([
    ["s","S",55],
    ["m","M",105],
    ["l","L",155],
  ] as const).map(([id,size,lengthMm])=>({
    id:"jbl-prosilent-ceramic-" + id + "-archive",category:"other" as const,brand:"JBL",model:"ProSilent Ceramic " + size + " (Arşiv)",
    specifications:"Tatlı ve deniz suyu için ince kabarcık üreten seramik hava taşı · " + lengthMm + " mm · eski JBL kataloğunda yer alan arşiv seri · bağımsız hava motoru değildir",
    passiveComponent:true,sourceUrl:"https://www.jbl.de/en/download/11627/Allgemein/JBL_Hauptkatalog_fr.pdf",verifiedAt:"2026-09-17",
  })),
  {id:"jbl-protemp-cooler-x200-gen2",category:"other",brand:"JBL",model:"PROTEMP Cooler x200 (Gen 2)",specifications:"Tatlı ve deniz suyu akvaryumları için çapraz akışlı soğutma fanı · 3 W · 60–200 L · buharlaşma yoluyla 2–4 °C soğutma",powerW:3,recommendedMinL:60,recommendedMaxL:200,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25210113",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25000217","https://web.archive.org/web/20250623004850/https://www.jbl.de/de/produkte/detail/9460/jbl-protemp-cooler-x200-gen-2?country=de"],verifiedAt:"2026-10-30"},
  {id:"jbl-protemp-cooler-x300-gen2",category:"other",brand:"JBL",model:"PROTEMP Cooler x300 (Gen 2)",specifications:"Tatlı ve deniz suyu akvaryumları için çapraz akışlı soğutma fanı · 4 W · 90–300 L · buharlaşma yoluyla 2–4 °C soğutma",powerW:4,recommendedMinL:90,recommendedMaxL:300,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25210195",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25000217","https://web.archive.org/web/20250911213335/https://www.jbl.de/de/produkte/detail/9462/jbl-protemp-cooler-x300-gen-2?country=de"],verifiedAt:"2026-10-30"},
  {id:"jbl-protemp-coolcontrol",category:"other",brand:"JBL",model:"PROTEMP CoolControl",specifications:"JBL Cooler fanları için 12 V termostat · 18–36 °C ayar · otomatik, manuel ve kapalı çalışma modları · bağımsız soğutucu değildir",sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25212357",verifiedAt:"2026-10-30"},
  {id:"jbl-protemp-cooler-x200-archive",category:"other",brand:"JBL",model:"PROTEMP Cooler x200 (Arşiv)",specifications:"Arşiv çapraz akışlı soğutma fanı · 3 W · üretici sayfasında alt hacim sınırı 60 L ve 80 L olarak çeliştiği için yalnız 200 L üst sınırı kullanılır · 2–4 °C buharlaşmalı soğutma · 12 V · güncel Gen 2 modeliyle karıştırılmamalı",powerW:3,recommendedMaxL:200,sourceUrl:"https://www.jbl.de/en/products/detail/8746/jbl-protemp-cooler-x200",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25000217"],verifiedAt:"2026-09-16"},
  {id:"jbl-protemp-cooler-x300-archive",category:"other",brand:"JBL",model:"PROTEMP Cooler x300 (Arşiv)",specifications:"Arşiv çapraz akışlı soğutma fanı · 4 W · 90–300 L · 2–4 °C buharlaşmalı soğutma · 12 V · güncel Gen 2 modeliyle karıştırılmamalı",powerW:4,recommendedMinL:90,recommendedMaxL:300,sourceUrl:"https://www.jbl.de/en/products/detail/8748/jbl-protemp-cooler-x300",additionalSourceUrls:["https://www.jbl.de/en-lv/productsv2/download_instruction_manual_pdf/25000217"],verifiedAt:"2026-09-16"},
  ...([
    ["100",5.5,60,100,"5945/jbl-cooler-100"],
    ["200",11.2,100,200,"5947/jbl-cooler-200"],
    ["300",15.3,200,300,"8514/jbl-cooler-300"],
  ] as const).map(([model,power,minL,maxL,sourcePath])=>({
    id:"jbl-cooler-" + model + "-archive",category:"other" as const,brand:"JBL",model:"Cooler " + model + " (Arşiv)",
    specifications:"Arşiv çoklu fanlı akvaryum soğutucusu · " + power + " W · " + minL + "–" + maxL + " L · 2–4 °C buharlaşmalı soğutma · 12 V · en çok 25 mm cam kenarı · PROTEMP Cooler nesilleriyle karıştırılmamalı",
    powerW:power,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:"https://www.jbl.de/en/products/detail/" + sourcePath,additionalSourceUrls:["https://www.jbl.de/en/products/group/5944/cooling?country=gb"],verifiedAt:"2026-09-16",
  })),
  {id:"jbl-coolcontrol-archive",category:"other",brand:"JBL",model:"CoolControl (Arşiv)",specifications:"Arşiv JBL Cooler 100/200/300 fan termostatı · 1–50 W fan kontrolü · 18–36 °C ayar · otomatik, manuel ve kapalı mod · 12 V DC · bağımsız soğutucu değildir",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/detail/5949/jbl-coolcontrol",verifiedAt:"2026-09-16"},
  {id:"jbl-procristal-uvc-compact-plus-5",category:"uv",brand:"JBL",model:"PROCRISTAL UV-C Compact plus 5 W",specifications:"Tatlı/deniz suyu UV-C berraklaştırıcı · 5 W UV-C · kısmi sterilizasyonda 300 L ve 300 L/saat pompa; yüzen algde 100 L ve 300 L/saat pompa üst sınırı",ratedFlowLph:300,powerW:5,integratedUvcW:5,recommendedMaxL:300,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25195911",verifiedAt:"2026-10-30"},
  {id:"jbl-procristal-uvc-compact-plus-11",category:"uv",brand:"JBL",model:"PROCRISTAL UV-C Compact plus 11 W",specifications:"Tatlı/deniz suyu UV-C berraklaştırıcı · 11 W UV-C · kısmi sterilizasyonda 800 L ve 500 L/saat pompa; yüzen algde 200 L ve 500 L/saat pompa üst sınırı",ratedFlowLph:500,powerW:11,integratedUvcW:11,recommendedMaxL:800,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25196480",verifiedAt:"2026-10-30"},
  {id:"jbl-procristal-uvc-compact-plus-18",category:"uv",brand:"JBL",model:"PROCRISTAL UV-C Compact plus 18 W",specifications:"Tatlı/deniz suyu UV-C berraklaştırıcı · 18 W UV-C · kısmi sterilizasyonda 1500 L ve 400 L/saat pompa; yüzen algde 500 L ve 500 L/saat pompa üst sınırı",ratedFlowLph:400,powerW:18,integratedUvcW:18,recommendedMaxL:1500,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25197540",verifiedAt:"2026-10-30"},
  {id:"jbl-procristal-uvc-compact-plus-36",category:"uv",brand:"JBL",model:"PROCRISTAL UV-C Compact plus 36 W",specifications:"Tatlı/deniz suyu UV-C berraklaştırıcı · 36 W UV-C · kısmi sterilizasyonda 3000 L ve 1000 L/saat pompa; yüzen algde 800 L ve 1000 L/saat pompa üst sınırı",ratedFlowLph:1000,powerW:36,integratedUvcW:36,recommendedMaxL:3000,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25198809",verifiedAt:"2026-10-30"},
  {id:"jbl-proflow-t300",category:"other",brand:"JBL",model:"ProFlow t300",specifications:"Ayarlanabilir dalgıç sirkülasyon pompası · 80–300 L/saat · 4 W · en çok 0,5 m basma yüksekliği · ana biyolojik filtre değildir",ratedFlowLph:300,powerW:4,adjustableFlow:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25148804",verifiedAt:"2026-10-30"},
  {id:"jbl-proflow-t500",category:"other",brand:"JBL",model:"ProFlow t500",specifications:"Ayarlanabilir dalgıç sirkülasyon pompası · 200–500 L/saat · 5 W · en çok 0,8 m basma yüksekliği · ana biyolojik filtre değildir",ratedFlowLph:500,powerW:5,adjustableFlow:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25151532",verifiedAt:"2026-10-30"},
  {id:"jbl-proflow-u800",category:"other",brand:"JBL",model:"ProFlow u800",specifications:"Ayarlanabilir iç/dış kullanım sirkülasyon pompası · 900 L/saat · 7 W · en çok 0,95 m basma yüksekliği · ana biyolojik filtre değildir",ratedFlowLph:900,powerW:7,adjustableFlow:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25152239",additionalSourceUrls:["https://www.jbl.de/en-gb/productsv2/download_instruction_manual_pdf/25000403"],verifiedAt:"2026-10-30"},
  {id:"jbl-proflow-u1100",category:"other",brand:"JBL",model:"ProFlow u1100",specifications:"Üniversal pompa · 1200 L/saat · 12 W · ana biyolojik filtre değildir",ratedFlowLph:1200,powerW:12,sourceUrl:"https://www.jbl.de/en-gb/productsv2/download_instruction_manual_pdf/25000403",verifiedAt:"2026-09-14"},
  {id:"jbl-proflow-u2000",category:"other",brand:"JBL",model:"ProFlow u2000",specifications:"Üniversal pompa · 2000 L/saat · 35 W · ana biyolojik filtre değildir",ratedFlowLph:2000,powerW:35,sourceUrl:"https://www.jbl.de/en-gb/productsv2/download_instruction_manual_pdf/25000403",verifiedAt:"2026-09-14"},
  {id:"jbl-pronovo-autofood-multi",category:"other",brand:"JBL",model:"PRONOVO AUTOFOOD MULTI",specifications:"Pul ve 3 mm'ye kadar granül yem için otomatik yemleyici · günde 6 öğüne kadar · 10 porsiyon seviyesi · 125 ml hazne, 250 ml kutuyla 375 ml'ye genişletilebilir · USB bağlantısı veya 3 AA pil",sourceUrl:"https://www.jbl.de/de-at/productsv2/detail/25133022",additionalSourceUrls:["https://www.jbl.de/en-fr/press/detail/980"],verifiedAt:"2026-09-14"},
  ...(["BLACK","WHITE"] as const).map(color=>({id:`jbl-pronovo-autofood-${color.toLowerCase()}`,category:"other" as const,brand:"JBL",model:`PRONOVO AUTOFOOD ${color}`,specifications:`1–3 mm granül yem için ${color === "BLACK" ? "siyah" : "beyaz"} otomatik yemleyici · günde 4 öğüne kadar · 125 ml hazne, 250 ml kutuyla 375 ml'ye genişletilebilir · hava bağlantısı · 3 AA pil${color === "BLACK" ? " · üretici mağazasında seriden çıkış aşamasında" : " · JBL arşive almış"}`,sourceUrl:color === "BLACK" ? "https://www.jbl.de/en/products/detail/9659/jbl-pronovo-autofood-black" : "https://www.jbl.de/de-de/productsv2/detail/25189078",additionalSourceUrls:["https://www.jbl.de/en-bg/productsv2/download_instruction_manual_pdf/25000415"],verifiedAt:color === "BLACK" ? "2026-09-14" : "2026-10-30"})),
  ...(["BLACK","WHITE"] as const).map(color=>({id:`jbl-autofood-${color.toLowerCase()}-archive`,category:"other" as const,brand:"JBL",model:`AutoFood ${color} (Arşiv)`,specifications:`3 mm'ye kadar granül yem için ${color === "BLACK" ? "siyah" : "beyaz"} otomatik yemleyici · günde 4 öğüne kadar · 125 ml hazne, 250 ml kutuyla 375 ml'ye genişletilebilir · üretimden kaldırıldı; güncel karşılığı PRONOVO AUTOFOOD`,sourceUrl:`https://www.jbl.de/en/products/detail/${color === "BLACK" ? "6854/jbl-autofood-black" : "6856/jbl-autofood-white"}`,verifiedAt:"2026-09-14"})),
  {id:"jbl-novostation",category:"other",brand:"JBL",model:"NovoStation",specifications:"Yüzen yemlerin akvaryuma dağılmasını azaltan, su seviyesindeki değişimleri hareketli tutucusuyla izleyen vantuzlu yemleme halkası",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25158333",verifiedAt:"2026-10-30"},
  {id:"jbl-food-clip",category:"other",brand:"JBL",model:"Food Clip",specifications:"Alg, marul veya catappa yaprağını akvaryumda sabitleyen, yönü ayarlanabilir vantuzlu yem klipsi",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/group/7989/accessories-feeding",verifiedAt:"2026-09-14"},
  {id:"jbl-artemioset",category:"other",brand:"JBL",model:"ArtemioSet",specifications:"Artemia nauplii üretimi için huni biçimli kuluçka kabı, stand, hava motoru, hortum, hasat kabı ve elekten oluşan tam canlı yem üretim seti · akvaryum havalandırma kapasitesi hesabına dahil edilmez",sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25151795",verifiedAt:"2026-10-30"},
  {id:"jbl-artemio-1",category:"other",brand:"JBL",model:"Artemio 1",specifications:"ArtemioSet'e bağlanabilen ek huni biçimli Artemia kuluçka kabı ve standı · kılavuzun kurulum adımına göre bir ArtemioSet'e ek hava motoru gerekmeden en çok beş uzatma kabı bağlanabilir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25175474",additionalSourceUrls:["https://www.jbl.de/en-us/productsv2/download_instruction_manual_pdf/25036547"],verifiedAt:"2026-10-30"},
  {id:"jbl-artemio-2",category:"other",brand:"JBL",model:"Artemio 2",specifications:"Artemio kuluçka sisteminden çıkan nauplii ve tuzlu suyu toplamak için şeffaf hasat kabı",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25167196",verifiedAt:"2026-10-30"},
  {id:"jbl-artemio-3",category:"other",brand:"JBL",model:"Artemio 3",specifications:"Artemia nauplii'yi kültür suyundan ayırmak için 0,15 mm gözenekli elek",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25167830",additionalSourceUrls:["https://www.jbl.de/en-us/productsv2/download_instruction_manual_pdf/25000088"],verifiedAt:"2026-10-30"},
  {id:"jbl-artemio-4",category:"other",brand:"JBL",model:"Artemio 4",specifications:"Artemia ve diğer canlı yemleri boylarına göre ayırmak için 0,15 · 0,30 · 0,60 ve 1,00 mm gözenekli dört elekli kombinasyon",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25167507",additionalSourceUrls:["https://www.jbl.de/en-us/productsv2/download_instruction_manual_pdf/25000088"],verifiedAt:"2026-10-30"},
  ...([
    ["proclean-aqua-in-out-complete","PROCLEAN AQUA IN-OUT COMPLETE","Musluk bağlantılı dip temizleme ve su değişim seti · 30–70 cm akvaryumlar · 12/16 mm hortum",25206055],
    ["proclean-aqua-in-out-extension","PROCLEAN AQUA IN-OUT EXTENSION","PROCLEAN AQUA IN-OUT için pasif uzatma seti",25206768],
    ["proclean-aqua-ex-10-35","PROCLEAN AQUA EX 10-35","10–35 cm yüksekliğindeki akvaryumlar için dip temizleme sifonu · 1,5 m 9/12 mm hortum",25206924],
    ["proclean-aqua-ex-20-45","PROCLEAN AQUA EX 20-45","20–45 cm yüksekliğindeki akvaryumlar için dip temizleme sifonu · 2 m 12/16 mm hortum",25155596],
    ["proclean-aqua-ex-45-70","PROCLEAN AQUA EX 45-70","45–70 cm yüksekliğindeki akvaryumlar için dip temizleme sifonu · 2 m 12/16 mm hortum",25155902],
    ["proclean-aqua-in-out-water-jet-pump","PROCLEAN AQUA IN-OUT Water Jet Pump","PROCLEAN AQUA IN-OUT için musluk bağlantılı pasif su jeti pompası",25157743],
  ] as const).map(([id,model,specifications,productId])=>({id:`jbl-${id}`,category:"other" as const,brand:"JBL",model,specifications,passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,verifiedAt:"2026-10-30"})),
  ...([
    ["aquaex-set-10-35","AquaEx Set 10-35","Arşiv ürün · 10–35 cm yüksekliğindeki nano akvaryumlar için dip temizleme sifonu · 12,5 cm temizleme çanı · 1,5 m 9/12 mm hortum"],
    ["aquaex-set-20-45","AquaEX Set 20-45","Arşiv ürün · 20–45 cm su yüksekliği için dip temizleme sifonu · 40 mm iç çap · 2 m 12/16 mm hortum"],
    ["aquaex-set-45-70","AquaEx Set 45-70","Arşiv ürün · 45–70 cm su yüksekliği için dip temizleme sifonu · 53 cm temizleme çanı · 40 mm çap · 2 m 12/16 mm hortum"],
    ["aqua-in-out-complete-set","Aqua In Out Complete Set","Arşiv ürün · musluk bağlantılı dip temizleme ve su değişim seti · 28 cm temizleme çanı · 8 m hortum; güncel PROCLEAN AQUA IN-OUT COMPLETE ile karıştırılmamalı"],
    ["aqua-in-out-extension","Aqua In Out Extension","Arşiv ürün · Aqua In Out için 8 m uzunluğunda 12/16 mm uzatma hortumu ve vidalı hortum bağlantısı; güncel PROCLEAN uzatmasıyla karıştırılmamalı"],
  ] as const).map(([id,model,specifications])=>({id:`jbl-${id}`,category:"other" as const,brand:"JBL",model,specifications,passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/group/4035/gravel-cleaning",verifiedAt:"2026-09-15"})),
  ...([["S",25136253],["M",25136438],["L",25136746]] as const).map(([size,productId])=>({id:`jbl-floaty-ii-${size.toLowerCase()}`,category:"other" as const,brand:"JBL",model:`FLOATY II ${size}`,specifications:`Yüzen iç parçalı mıknatıslı cam temizleyici · ${size} boy`,passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,verifiedAt:"2026-10-30"})),
  // Yeni sayfa aile için 6–15 mm yazıyor; boy başına kalınlık eski ürün sayfasının internet arşivi kopyasında.
  ...([["s","S",6,25187089],["m","M",10,25173834],["l","L",15,25205315]] as const).map(([id,size,glassMm,productId])=>({id:`jbl-algae-magnet-${id}`,category:"other" as const,brand:"JBL",model:`Algae Magnet ${size}`,specifications:`Mıknatıslı cam temizleyici · ${glassMm} mm'ye kadar cam`,passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,additionalSourceUrls:["https://web.archive.org/web/20191209074424/https://www.jbl.de/en/products/detail/2451/jbl-algae-magnet"],verifiedAt:"2026-10-30"})),
  {id:"jbl-floaty-acrylic-glass",category:"other",brand:"JBL",model:"FLOATY acrylic/glass",specifications:"Cam ve akrilik akvaryumlar için yüzen mıknatıslı temizleyici · 4 mm'ye kadar",passiveComponent:true,sourceUrl:"https://www.jbl.de/en-us/productsv2/download_instruction_manual_pdf/25000243",verifiedAt:"2026-09-14"},
  {id:"jbl-nano-floaty",category:"other",brand:"JBL",model:"Nano-Floaty",specifications:"Arşiv ürün · nano akvaryumlar için küçük, yüzen mıknatıslı cam temizleyici · cam ve akrilik yüzeylere uygun; güncel FLOATY ailesiyle karıştırılmamalı",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/group/4534/pane-cleaning",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-09-15"},
  {id:"jbl-floaty-shark",category:"other",brand:"JBL",model:"FLOATY Shark",specifications:"20–30 mm akvaryum camları için yüzen mıknatıslı temizleyici",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25135818",verifiedAt:"2026-10-30"},
  ...([["L",25154702],["XL",25146467]] as const).map(([size,productId])=>({id:`jbl-floaty-blade-${size.toLowerCase()}`,category:"other" as const,brand:"JBL",model:`FLOATY BLADE ${size}`,specifications:`Paslanmaz çelik bıçaklı yüzen mıknatıslı cam temizleyici · ${size} boy · 8–25 mm cam`,passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,additionalSourceUrls:["https://www.jbl.de/de-de/productsv2/download_instruction_manual_pdf/25007184"],verifiedAt:"2026-10-30"})),
  {id:"jbl-blade-for-floaty-l-xl",category:"other",brand:"JBL",model:"BLADE for FLOATY L/XL (2x)",specifications:"FLOATY BLADE L ve XL için iki kör yedek bıçak",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25153829",verifiedAt:"2026-10-30"},
  ...([
    ["aqua-t-handy-angle","Aqua-T Handy angle","15° açılı, 30 cm saplı ve 7 cm paslanmaz çelik bıçaklı cam temizleyici",25144449],
    ["aqua-t-handy","Aqua-T Handy","13,5 × 8 cm gövdeli ve 7 cm paslanmaz çelik bıçaklı cam temizleyici",25143549],
    ["aqua-t-handy-spare-blades","Aqua-T Handy Spare Blades (5x)","Aqua-T Handy için beş yedek bıçak",25144367],
    ["aqua-t-triumph","Aqua-T Triumph","Paslanmaz çelik bıçaklı akvaryum cam temizleyici",25144276],
    ["aqua-t-triumph-spare-blades","Aqua-T Triumph Spare Blades (5x)","Aqua-T Triumph için beş yedek bıçak",25144656],
    ["blanki","Blanki","Çizmeden alg ve tortu temizlemek için elde kullanılan cam temizleyici",25207004],
    ["blanki-set","Blanki Set","Saplı Blanki akvaryum cam temizleme seti",25157112],
  ] as const).map(([id,model,specifications,productId])=>({id:`jbl-${id}`,category:"other" as const,brand:"JBL",model,specifications,passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,verifiedAt:"2026-10-30"})),
  ...([
    ["wishwash","WishWash","Akvaryum camı ve içeriğindeki yüzeyler için temizleme bezi",25178483],
    ["spongi","Spongi","Akvaryum yüzeyleri için temizleme süngeri",25165333],
    ["proscape-cleaning-glove","PROSCAPE CLEANING GLOVE (Arşiv)","Arşiv ürün · cam, ekipman ve dekordaki alg ve tortuları elle temizlemek için metal iplikli bakım eldiveni · JBL tek bedenli eldiveni arşive almış; yerini S/M ve L/XL bedenleri aldı",25199608],
  ] as const).map(([id,model,specifications,productId])=>({id:`jbl-${id}`,category:"other" as const,brand:"JBL",model,specifications,passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/" + productId,verifiedAt:"2026-10-30"})),
  {id:"jbl-proclean-aqua",category:"other",brand:"JBL",model:"PROCLEAN AQUA",specifications:"Akvaryum ve teraryum camlarındaki inatçı kireç ve kir için 250 ml pompalı sprey cam temizleyici · üreticiye göre balık, omurgasız ve bitkiler için zararsız; camın iç yüzünde de kullanılabilir",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25171959",verifiedAt:"2026-10-30"},
  {id:"jbl-proclean-power",category:"other",brand:"JBL",model:"PROCLEAN POWER",specifications:"CO₂ difüzörü, teknik ekipman ve dekor üzerindeki inatçı tortular için özel temizleme çözeltisi; canlılar ve bitkiler üzerinde kullanılmaz",passiveComponent:true,sourceUrl:"https://www.jbl.de/de-de/productsv2/detail/25211357",verifiedAt:"2026-10-30"},
  {id:"jbl-clean-a",category:"other",brand:"JBL",model:"Clean A",specifications:"Arşiv ürün · akvaryum camlarının yalnız dış yüzeyi için 250 ml pompalı cam temizleyici; kireç kalıntılarını çözer · güncel PROCLEAN AQUA ile karıştırılmamalı",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/group/7993/accessories-cleaning",additionalSourceUrls:["https://www.jbl.de/?country=cn&id=2459&lang=en&mod=productpdf"],verifiedAt:"2026-09-15"},
  {id:"jbl-desinfekt",category:"other",brand:"JBL",model:"Desinfekt",specifications:"Arşiv ürün · ekipman ve yüzey dezenfeksiyonu için; canlı ve bitki bulunan akvaryumun içinde kullanılmaz, uygulanan parça akvaryuma dönmeden önce iyice ve gerekirse tekrar durulanır",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/group/7993/accessories-cleaning",additionalSourceUrls:["https://www.jbl.de/en/faq/detail?country=ir&faqid=413&glossary_id=65"],verifiedAt:"2026-09-15"},
  {id:"jbl-power-clean",category:"other",brand:"JBL",model:"Power Clean",specifications:"Arşiv ürün · CO₂ reaktörü, dekor ve ısıtıcı gibi ekipmanlar için 500 ml konsantre; 1000 ml temizleme çözeltisi hazırlar · bitki veya diğer canlılarda kullanılmaz · güncel PROCLEAN POWER ile karıştırılmamalı",passiveComponent:true,sourceUrl:"https://www.jbl.de/en/products/group/7993/accessories-cleaning",additionalSourceUrls:["https://www.jbl.de/en/download/10976/Ratgeber/JBL_ProScape_Equipment_for_professional_Aquascaping_en.pdf"],verifiedAt:"2026-09-15"},
];

const yikedaEquipment:EquipmentProfile[]=[
  {id:"yikeda-sd48ab",category:"lighting",brand:"Yikeda",model:"SD-48A-B",specifications:"Full spectrum klipsli LED · 15,2 W",powerW:15.2,sourceUrl:"https://atakanpetshop.com/yikeda-led-akvaryum-aydinlatmasi-beyaz-152w-sd-48a-b",verifiedAt:"2026-08-26"},
  {id:"yikeda-sd48as",category:"lighting",brand:"Yikeda",model:"SD-48A-S",specifications:"Siyah gövdeli full spectrum klipsli LED · 15,2 W",powerW:15.2,sourceUrl:"https://atakanpetshop.com/yikeda-led-akvaryum-aydinlatmasi-siyah-152w-sd-48a-s",verifiedAt:"2026-08-25"},
  {id:"yikeda-ykd6124-white",category:"lighting",brand:"Yikeda",model:"YKD-6124 Optik LED Beyaz",specifications:"Optik lensli, 360° esnek kollu klipsli LED · 10,4 W · beyaz gövde",powerW:10.4,sourceUrl:"https://atakanpetshop.com/yikeda-ykd-6124-optik-led-aydinlatma-10-4w-beyaz",verifiedAt:"2026-08-25"},
  {id:"yikeda-ykd6124-black",category:"lighting",brand:"Yikeda",model:"YKD-6124 Optik LED Siyah",specifications:"Optik lensli, 360° esnek kollu klipsli LED · 10,4 W · siyah gövde",powerW:10.4,sourceUrl:"https://atakanpetshop.com/yikeda-ykd-6124-optik-led-aydinlatma-10-4w-siyah",verifiedAt:"2026-08-26"},
  {id:"yikeda-ykd6126-white",category:"lighting",brand:"Yikeda",model:"YKD-6126 Optik LED Beyaz",specifications:"Optik lensli, 360° esnek kollu klipsli LED · 15,2 W · beyaz gövde",powerW:15.2,sourceUrl:"https://atakanpetshop.com/yikeda-ykd-6126-optik-led-aydinlatma-15-2w-beyaz",verifiedAt:"2026-08-26"},
  {id:"yikeda-ykd6126-black",category:"lighting",brand:"Yikeda",model:"YKD-6126 Optik LED Siyah",specifications:"Optik lensli, 360° esnek kollu klipsli LED · 15,2 W · siyah gövde",powerW:15.2,sourceUrl:"https://atakanpetshop.com/yikeda-ykd-6126-optik-led-aydinlatma-15-2w-siyah",verifiedAt:"2026-08-25"},
  {id:"yikeda-sd1055",category:"lighting",brand:"Yikeda",model:"SD-1055 RGB",specifications:"RGB LED · 55 W · 4920 lm",powerW:55,recommendedTankLengthCm:[90,110],sourceUrl:"https://atakanpetshop.com/yikeda-sd-1055-rgb-led-aydinlatma-55w-90-110-cm",verifiedAt:"2026-08-26"},
  {id:"yikeda-dy10w",category:"lighting",brand:"Yikeda",model:"DY-10W",specifications:"Mavi-beyaz, 360° esnek kollu ayaklı LED · 10 W",powerW:10,sourceUrl:"https://atakanpetshop.com/yikeda-dy-10w-ayakli-led-aydinlatma-10w-mavi-beyaz",verifiedAt:"2026-08-26"},
  {id:"yikeda-xt4w",category:"lighting",brand:"Yikeda",model:"XT-4W",specifications:"Mavi-beyaz ayaklı nano LED · 4 W",powerW:4,sourceUrl:"https://atakanpetshop.com/yikeda-xt-4w-ayakli-led-aydinlatma-4w-mavi-beyaz",verifiedAt:"2026-08-26"},
  ...[85,100,120].map(powerW=>({id:`yikeda-smart-ufo-${powerW}`,category:"lighting" as const,brand:"Yikeda",model:`Smart UFO ${powerW} W`,specifications:`Tam spectrum UFO LED · ${powerW} W`,powerW,sourceUrl:"https://atakanpetshop.com/yikeda-smart-ufo-led-lamba-100w",verifiedAt:"2026-08-26"})),
  {id:"yikeda-full-spectrum-rgb-30",category:"lighting",brand:"Yikeda",model:"SD-1030 RGB",specifications:"RGB LED · 30 W · 2460 lm · 48,8 cm gövde · 50–60 cm akvaryum",powerW:30,recommendedTankLengthCm:[50,60],sourceUrl:"https://atakanpetshop.com/yikeda-sd-1030-rgb-led-aydinlatma-30w-50-60-cm",verifiedAt:"2026-08-25"},
  {id:"yikeda-full-spectrum-rgb-35",category:"lighting",brand:"Yikeda",model:"SD-1035 RGB",specifications:"RGB LED · 35 W · 2960 lm · 58,8 cm gövde · 60–70 cm akvaryum",powerW:35,recommendedTankLengthCm:[60,70],sourceUrl:"https://atakanpetshop.com/yikeda-sd-1035-rgb-led-aydinlatma-35w-60-70-cm",verifiedAt:"2026-08-26"},
  {id:"yikeda-full-spectrum-rgb-40",category:"lighting",brand:"Yikeda",model:"SD-1040 RGB",specifications:"RGB LED · 40 W · 3460 lm · 68,8 cm gövde · 70–80 cm akvaryum",powerW:40,recommendedTankLengthCm:[70,80],sourceUrl:"https://atakanpetshop.com/yikeda-sd-1040-rgb-led-aydinlatma-40w-70-80-cm",verifiedAt:"2026-08-26"},
  {id:"yikeda-full-spectrum-rgb-45",category:"lighting",brand:"Yikeda",model:"SD-1045 RGB",specifications:"RGB LED · 45 W · 3940 lm · 78,8 cm gövde · 80–90 cm akvaryum",powerW:45,recommendedTankLengthCm:[80,90],sourceUrl:"https://atakanpetshop.com/yikeda-sd-1045-rgb-led-aydinlatma-45w-80-90-cm",verifiedAt:"2026-08-26"},
  {id:"yikeda-full-spectrum-rgb-65",category:"lighting",brand:"Yikeda",model:"SD-1065 RGB",specifications:"Full spectrum RGB LED · 65 W · 118,8 cm gövde · 120–140 cm akvaryum",powerW:65,recommendedTankLengthCm:[120,140],sourceUrl:"https://atakanpetshop.com/yikeda-sd-1065-rgb-led-aydinlatma-65w-120-140-cm",verifiedAt:"2026-08-26"},
  {id:"yikeda-sd-t8-13",category:"lighting",brand:"Yikeda",model:"SD-T8-13 W",specifications:"Çift kanatlı, ayarlanabilir gövdeli LED · 13,6 W",powerW:13.6,sourceUrl:"https://www.karacaakvaryum.com/marka/yikeda/",verifiedAt:"2026-08-18"},
  {id:"yikeda-dy10-spot",category:"lighting",brand:"Yikeda",model:"DY-10 Spot",specifications:"Ayarlanabilir açılı cam lensli spot LED · 16,8 W",powerW:16.8,sourceUrl:"https://www.karacaakvaryum.com/marka/yikeda/",verifiedAt:"2026-08-18"},
  {id:"yikeda-mini-clip",category:"lighting",brand:"Yikeda",model:"Mini Klipsli LED",specifications:"Nano akvaryumlar için klipsli LED aydınlatma",sourceUrl:"https://aquarubi.com/yikeda",verifiedAt:"2026-08-18"},
  {id:"yikeda-sdt8-1200jl",category:"lighting",brand:"Yikeda",model:"SD-T8-1200JL RGB",specifications:"RGB LED armatür · 16,8 W · 1480 lm · 30–40 cm akvaryum",powerW:16.8,recommendedTankLengthCm:[30,40],sourceUrl:"https://atakanpetshop.com/yikeda-sd-t8-1200jl-rgb-led-aydinlatma-168w-30-40-cm",verifiedAt:"2026-08-26"},
  {id:"yikeda-sdt8-1800jl",category:"lighting",brand:"Yikeda",model:"SD-T8-1800JL RGB",specifications:"Üç kademeli dimmerli RGB LED · 22,4 W · 1960 lm · 38,8 cm gövde · 40–50 cm akvaryum",powerW:22.4,recommendedTankLengthCm:[40,50],sourceUrl:"https://atakanpetshop.com/yikeda-sd-t8-1800jl-rgb-led-aydinlatma-224w-40-50-cm",verifiedAt:"2026-08-26"},
  {id:"yikeda-tp36whb",category:"lighting",brand:"Yikeda",model:"TP-3,6WHB Tray Light",specifications:"Sarı-beyaz standlı nano LED · 3,6 W · 15 × 15 cm",powerW:3.6,sourceUrl:"https://atakanpetshop.com/yikeda-tp-36whb-tray-light-15x15-cm-standli-led-aydinlatma-36w-sari-beyaz",verifiedAt:"2026-08-25"},
  {id:"yikeda-tp36wlb",category:"lighting",brand:"Yikeda",model:"TP-3,6WLB Tray Light",specifications:"Mavi-beyaz standlı nano LED · 3,6 W · 15 × 15 cm",powerW:3.6,sourceUrl:"https://atakanpetshop.com/yikeda-tp-36wlb-tray-light-15x15-cm-standli-led-aydinlatma-36w-mavi-beyaz",verifiedAt:"2026-08-25"},
  {id:"yikeda-tp56whb",category:"lighting",brand:"Yikeda",model:"TP-5,6WHB Tray Light",specifications:"Sarı-beyaz standlı nano LED · 5,6 W · 20 × 20 cm",powerW:5.6,sourceUrl:"https://atakanpetshop.com/yikeda-tp-56whb-tray-light-20x20-cm-standli-led-aydinlatma-56w-sari-beyaz",verifiedAt:"2026-08-25"},
  {id:"yikeda-tp56wlb",category:"lighting",brand:"Yikeda",model:"TP-5,6WLB Tray Light",specifications:"Mavi-beyaz standlı nano LED · 5,6 W · 20 × 20 cm",powerW:5.6,sourceUrl:"https://atakanpetshop.com/yikeda-tp-56wlb-tray-light-20x20-cm-standli-led-aydinlatma-56w-mavi-beyaz",verifiedAt:"2026-08-26"},
  {id:"yikeda-tp72whb",category:"lighting",brand:"Yikeda",model:"TP-7,2WHB Tray Light",specifications:"Sarı-beyaz standlı nano LED · 7,2 W · 25 × 25 cm",powerW:7.2,sourceUrl:"https://atakanpetshop.com/yikeda-tp-72whb-tray-light-25x25-cm-standli-led-aydinlatma-72w-sari-beyaz",verifiedAt:"2026-08-26"},
  {id:"yikeda-tp72wlb",category:"lighting",brand:"Yikeda",model:"TP-7,2WLB Tray Light",specifications:"Mavi-beyaz standlı nano LED · 7,2 W · 25 × 25 cm",powerW:7.2,sourceUrl:"https://atakanpetshop.com/yikeda-tp-72wlb-tray-light-25x25-cm-standli-led-aydinlatma-72w-mavi-beyaz",verifiedAt:"2026-08-26"},
];

// Haqos (ürün sahibi kararı 2026-11-08): www.haqos.com'a dayanan sayısal değerler otomatik hesaptan çekilir (catalog-equipment-unverified.ts);
// site sertifika hatası veriyor, açıklama resimlerinin arşivde kopyası yok, kabul edilen altı mağazada bu modeller yok. Aşağıdaki değerler
// kaynağın yayımladığı hâliyle belge olarak durur. HEC-600'ün debisi Malawi İzmir'in ürün sayfasıyla doğrulandı; su seviyesi mağazalarda
// farklı yazıldığı (Malawi İzmir "Normal 40 / Max 52 cm su seviyesi", Atakan "Maksimum kullanılabilir akvaryum yüksekliği 40 cm") için açıklamadan çıkarıldı.
// Thermo-Sprite'ın 15 W'ı ve ölçüsü 2026-09-06'da Betta'nın ürün sayfasında doğrulandı; sayfa 2026-11-08'de açılmıyor (404, arşivde yok), değer kalır.
const haqosEquipment:EquipmentProfile[]=[
  {id:"haqos-expro-500",category:"filter",brand:"Haqos",model:"EXPRO-500",specifications:"Ayarlanabilir askı dış filtre · 510 L/saat · 6,9 W",ratedFlowLph:510,powerW:6.9,recommendedMaxL:100,adjustableFlow:true,sourceUrl:"https://www.haqos.com/productshow-45495778.html",verifiedAt:"2026-08-26"},
  {id:"haqos-ex500at",category:"filter",brand:"Haqos",model:"EX-500AT",specifications:"Beş sepetli slim askı dış filtre · 510 L/saat · 7 W · 250 litreye kadar",ratedFlowLph:510,powerW:7,recommendedMaxL:250,sourceUrl:"https://www.haqos.com/productshow-45495777.html",verifiedAt:"2026-08-26"},
  {id:"haqos-exp-500",category:"filter",brand:"Haqos",model:"EXP-500",specifications:"Askı mini dış filtre · 510 L/saat · 7 W",ratedFlowLph:510,powerW:7,sourceUrl:"https://www.kumovapet.com.tr/dis-filtreler/marka/328/haqos-marka-urunler.html",verifiedAt},
  {id:"haqos-expad-500",category:"other",brand:"Haqos",model:"EXPAD-500",specifications:"EXPRO/EXP serisiyle kullanılan, kendi pompası bulunmayan harici ön filtre modülü",sourceUrl:"https://www.haqos.com/productshow-45495779.html",verifiedAt:"2026-08-26"},
  {id:"haqos-expro-230",category:"filter",brand:"Haqos",model:"EXPRO-230",specifications:"Nano askı filtre · 210 L/saat · 2 W · 30–80 litre",ratedFlowLph:210,powerW:2,recommendedMinL:30,recommendedMaxL:80,sourceUrl:"https://www.haqos.com/productshow-45495776.html",verifiedAt:"2026-08-26"},
  {id:"haqos-expro-1000",category:"filter",brand:"Haqos",model:"EXPRO-1000",specifications:"Dış filtre · 1000 L/saat · 22 W",ratedFlowLph:1000,powerW:22,sourceUrl:"https://www.haqos.com/productshow-45495775.html",verifiedAt:"2026-08-26"},
  {id:"haqos-ex1000at",category:"filter",brand:"Haqos",model:"EX1000AT",specifications:"Otomatik su emişli dış filtre · 1000 L/saat · 22 W · 250 litreye kadar",ratedFlowLph:1000,powerW:22,recommendedMaxL:250,sourceUrl:"https://www.haqos.com/productshow-45495774.html",verifiedAt:"2026-08-26"},
  {id:"haqos-easy-1000at",category:"filter",brand:"Haqos",model:"EASY-1000AT",specifications:"Üreticinin resmî ürün kataloğundaki filtrasyon sistemi · doğrulanabilir debi ve güç bilgisi yok",capacityDataNote:"Üreticinin model sayfası ve filtre sınıfı 25 Eylül 2026'da yeniden doğrulandı. Debi ile güç metin olarak yayımlanmıyor; teknik içerik harici bir görselde tutuluyor ancak görsel sunucusu yeniden bağlantıyı kabul etmedi. Onaylı Türkiye kaynaklarında da tam model için teknik tablo bulunamadığından değer tahmin edilmez ve otomatik kapasite hesabına katılmaz.",sourceUrl:"https://www.haqos.com/productshow-45495781.html",verifiedAt:"2026-09-25"},
  {id:"haqos-aqua-flow-250",category:"filter",brand:"Haqos",model:"Aqua Flow 250",specifications:"Üreticinin resmî ürün kataloğundaki akvaryum filtresi · doğrulanabilir debi ve güç bilgisi yok",capacityDataNote:"Üreticinin model sayfası ve filtre sınıfı 25 Eylül 2026'da yeniden doğrulandı. Debi ile güç metin olarak yayımlanmıyor; teknik içerik harici bir görselde tutuluyor ancak görsel sunucusu yeniden bağlantıyı kabul etmedi. Onaylı Türkiye kaynaklarında tam model için teknik tablo bulunamadı, aynı adlı ilgisiz ürünlerin değerleri kullanılmadı ve otomatik kapasite hesabına katılmaz.",sourceUrl:"https://www.haqos.com/productshow-45495780.html",verifiedAt:"2026-09-25"},
  {id:"haqos-exc-500",category:"filter",brand:"Haqos",model:"EXC-500",specifications:"Dış filtre · 430 L/saat · 17 W · 2 m basma yüksekliği",ratedFlowLph:430,powerW:17,sourceUrl:"https://www.haqos.com/productshow-45495772.html",verifiedAt:"2026-08-26"},
  {id:"haqos-hec-600",category:"other",brand:"Haqos",model:"HEC-600",specifications:"Pilli teleskopik dip süpürgesi · 520 L/saat",ratedFlowLph:520,sourceUrl:"https://www.haqos.com/productshow-45495770.html",additionalSourceUrls:["https://malawiizmir.com/haqos-hec-600-pilli-dip-supurgesi"],verifiedAt:"2026-08-26"},
  {id:"haqos-ex-1200at",category:"filter",brand:"Haqos",model:"EX-1200AT",specifications:"Otomatik su emişli dış filtre · 1200 L/saat · 28 W · 300 litreye kadar",ratedFlowLph:1200,powerW:28,recommendedMaxL:300,sourceUrl:"https://www.evcilsepetim.com/ex-1200at-haqos-dis-filitre-1200-lt-15721",verifiedAt:"2026-08-18"},
  {id:"haqos-ex-1500at",category:"filter",brand:"Haqos",model:"EX-1500AT",specifications:"Beş sepetli otomatik su emişli dış filtre · 1500 L/saat · 36 W · 400 litreye kadar",ratedFlowLph:1500,powerW:36,recommendedMaxL:400,sourceUrl:"https://www.ecoarium.pt/filtros-externos/2559-haqos-ex1500at",verifiedAt:"2026-08-18"},
  {id:"haqos-hf-900",category:"filter",brand:"Haqos",model:"HF-900",specifications:"İç filtre · 900 L/saat · 8,5 W · 250–300 litre",ratedFlowLph:900,powerW:8.5,recommendedMinL:250,recommendedMaxL:300,sourceUrl:"https://www.canlipetshop.com/ornek-alt-kategori4/ic-filtreler?limit=75&page=2&sort=pd.name",verifiedAt:"2026-08-18"},
  {id:"haqos-jular-230",category:"filter",brand:"Haqos",model:"Jular-230",specifications:"Kompakt iç filtre · 210 L/saat · 1,7 W",ratedFlowLph:210,powerW:1.7,sourceUrl:"https://www.canlipetshop.com/ornek-alt-kategori4/ic-filtreler?limit=75&page=2&sort=pd.name",verifiedAt:"2026-08-18"},
  {id:"haqos-glass-cleaner-60",category:"other",brand:"Haqos",model:"Saplı Cam Silici 60 cm",specifications:"Akvaryum camı temizliği için uzun saplı silecek · 60 cm",sourceUrl:"https://www.cikletistpetshop.com/haqos-sapli-cam-silici-60-cm-5253",verifiedAt:"2026-08-25"},
  {id:"haqos-glass-cleaner-70",category:"other",brand:"Haqos",model:"Saplı Silecek 70 cm",specifications:"Akvaryum camı temizliği için uzun saplı silecek · 70 cm",sourceUrl:"https://www.cikletistpetshop.com/haqos--241",verifiedAt:"2026-08-25"},
  {id:"haqos-biopro-b600",category:"other",brand:"Haqos",model:"BIOPRO B-600",specifications:"Pilli ayarlanabilir dip süpürgesi · 57–82 cm · 520 L/saat · 40–52 cm su seviyesi",ratedFlowLph:520,sourceUrl:"https://malawiizmir.com/biopro-b-600-pilli-dip-supurgesi",verifiedAt:"2026-08-26"},
  {id:"haqos-solaris-508",category:"lighting",brand:"Haqos",model:"Solaris 508",specifications:"Nano akvaryumlar için kompakt LED aydınlatma · güç ve ışık akısı yayımlanmamış",sourceUrl:"https://malawiizmir.com/haqos-solaris-508-nano-akvaryum-aydinlatmasi",verifiedAt:"2026-08-26"},
  {id:"haqos-overbox-5000",category:"other",brand:"Haqos",model:"OverBox 5000",specifications:"Akvaryum taşma kutusu · 5000 L/saat",ratedFlowLph:5000,sourceUrl:"https://malawiizmir.com/haqos-overbox-5000-l-h",verifiedAt:"2026-08-26"},
  ...([["wm-300","WM-300","45495755"],["wm-200","WM-200","45495756"],["wm-100","WM-100","45495758"],["sp-230","SP-230","45495760"],["mp-2200","MP-2200","45495761"],["sa101","SA101","45495762"]] as const).map(([slug,model,page])=>({
    id:`haqos-${slug}`,category:"other" as const,brand:"Haqos",model,
    specifications:"Üreticinin resmî pompa kataloğundaki akvaryum su pompası · debi ve güç bilgisi metin olarak yayımlanmamış",
    sourceUrl:`https://www.haqos.com/productshow-${page}.html`,verifiedAt:"2026-08-26",
  })),
  {id:"haqos-ps300",category:"other",brand:"Haqos",model:"PS-300",specifications:"Üreticinin resmî kataloğundaki protein skimmer · kapasite ve güç bilgisi metin olarak yayımlanmamış",sourceUrl:"https://www.haqos.com/productshow-45495763.html",verifiedAt:"2026-08-26"},
  {id:"haqos-uv-9w",category:"uv",brand:"Haqos",model:"UV 9W",specifications:"UV sterilizatör · 9 W",powerW:9,sourceUrl:"https://www.haqos.com/productshow-45495767.html",verifiedAt:"2026-08-26"},
  {id:"haqos-mini-uv-5w",category:"uv",brand:"Haqos",model:"Mini UV 5W",specifications:"Kompakt UV sterilizatör · 5 W",powerW:5,sourceUrl:"https://www.haqos.com/productshow-45495768.html",verifiedAt:"2026-08-26"},
  {id:"haqos-power-led-clip",category:"lighting",brand:"Haqos",model:"Power LED Clip Light",specifications:"Üreticinin resmî kataloğundaki klipsli LED aydınlatma · güç ve ışık akısı yayımlanmamış",sourceUrl:"https://www.haqos.com/productshow-45495617.html",verifiedAt:"2026-08-26"},
  {id:"haqos-led-clamp-45495618",category:"lighting",brand:"Haqos",model:"LED Clamp-on Lamp (45495618)",specifications:"Üreticinin resmî kataloğundaki mandallı LED aydınlatma varyantı · güç ve ışık akısı yayımlanmamış",sourceUrl:"https://www.haqos.com/productshow-45495618.html",verifiedAt:"2026-08-26"},
  {id:"haqos-power-led-clip-506",category:"lighting",brand:"Haqos",model:"Power LED Clip Light 506",specifications:"Üreticinin resmî kataloğundaki 506 serisi klipsli LED aydınlatma · güç ve ışık akısı yayımlanmamış",sourceUrl:"https://www.haqos.com/productshow-45495621.html",verifiedAt:"2026-08-26"},
  {id:"haqos-led-clamp-45495622",category:"lighting",brand:"Haqos",model:"LED Clamp-on Lamp (45495622)",specifications:"Üreticinin resmî kataloğundaki mandallı LED aydınlatma varyantı · güç ve ışık akısı yayımlanmamış",sourceUrl:"https://www.haqos.com/productshow-45495622.html",verifiedAt:"2026-08-26"},
  {id:"haqos-temperature-strip",category:"other",brand:"Haqos",model:"Temperature Strip Sticker",specifications:"Yapışkanlı akvaryum sıcaklık şeridi",sourceUrl:"https://www.haqos.com/productshow-45495586.html",verifiedAt:"2026-08-26"},
  {id:"haqos-thermometer",category:"other",brand:"Haqos",model:"Thermometer",specifications:"Üreticinin resmî kataloğundaki akvaryum termometresi",sourceUrl:"https://www.haqos.com/productshow-45495588.html",verifiedAt:"2026-08-26"},
  {id:"haqos-hydrometer-45495608",category:"other",brand:"Haqos",model:"Hydrometer (45495608)",specifications:"Üreticinin resmî kataloğundaki hidrometre varyantı",sourceUrl:"https://www.haqos.com/productshow-45495608.html",verifiedAt:"2026-08-26"},
  {id:"haqos-hydrometer-45495611",category:"other",brand:"Haqos",model:"Hydrometer (45495611)",specifications:"Üreticinin resmî kataloğundaki hidrometre varyantı",sourceUrl:"https://www.haqos.com/productshow-45495611.html",verifiedAt:"2026-08-26"},
  ...([17,21,30] as const).map(model=>({id:`haqos-tp-l-${model}`,category:"other" as const,brand:"Haqos",model:`TP-L-${model}`,specifications:"Üreticinin resmî diğer ekipman kataloğundaki aksesuar; ayrıntılı teknik özellik yayımlanmamış",sourceUrl:`https://www.haqos.com/productshow-${model===17?"45495613":model===21?"45495614":"45495616"}.html`,verifiedAt:"2026-08-26"})),
  {id:"haqos-thermo-sprite",category:"heater",brand:"Haqos",model:"Thermo-Sprite Micro Plastic Heater",specifications:"Kırılmaz plastik gövdeli, kompakt ve sabit sıcaklıklı akvaryum ısıtıcısı · 15 W · 14 × 2,5 cm",powerW:15,sourceUrl:"https://www.haqos.com/productshow-45495753.html",additionalSourceUrls:["https://www.bettamarketim.com.tr/haqos-mikro-rezistans-kaplumbaga-isiticisi-15-watt"],verifiedAt:"2026-09-06"},
];
const haqosHeaterSource="https://www.haqos.com/productshow-45495754.html";
haqosEquipment.push(...[25,50,75,100,150,200,300].map(powerW=>({
  id:`haqos-heater-${powerW}`,category:"heater" as const,brand:"Haqos",model:`Thermo-Genius ${powerW} W`,
  specifications:`Tam daldırılabilir, termostatlı cam ısıtıcı · 20–32 °C ayar aralığı · ${powerW} W · ${powerW} litreye kadar`,
  powerW,recommendedMaxL:powerW,sourceUrl:haqosHeaterSource,verifiedAt:"2026-08-26",
})));

const jingyeSource="https://atakanpetshop.com/jingye";
const jingyeEquipment:EquipmentProfile[]=[
  ...[["T610",650,8,"https://atakanpetshop.com/jingye-t610-dis-filtre-8w-650l-s"],["T620",850,10,"https://atakanpetshop.com/jingye-t620-dis-filtre-10w-850l-s"],["T630",1000,12,"https://atakanpetshop.com/jingye-t630-dis-filtre-12w-1000l-s"],["T640",1500,undefined,"https://atakanpetshop.com/jingye-t640-dis-filtre-1500ls"],["T650",1800,undefined,"https://atakanpetshop.com/jingye-t650-dis-filtre-1800ls"]].map(([model,ratedFlowLph,powerW,sourceUrl])=>({id:`jingye-${String(model).toLowerCase()}`,category:"filter" as const,brand:"Jingye",model:String(model),specifications:`Dış filtre · ${ratedFlowLph} L/saat${powerW?` · ${powerW} W`:""}`,ratedFlowLph:Number(ratedFlowLph),...(powerW?{powerW:Number(powerW)}:{}),sourceUrl:String(sourceUrl),verifiedAt:model === "T610" ? "2026-11-09" : "2026-10-30"})),
  {id:"jingye-5000f",category:"filter",brand:"Jingye",model:"5000F",specifications:"Şeffaf iç filtre · 400 L/saat · 4 W",ratedFlowLph:400,powerW:4,sourceUrl:"https://atakanpetshop.com/jingye-5000f-seffaf-ic-filtre-beyaz-4w-400ls",verifiedAt:"2026-10-30"},
  {id:"jingye-5100f",category:"filter",brand:"Jingye",model:"5100F",specifications:"Şeffaf iç filtre · 500 L/saat · 6 W",ratedFlowLph:500,powerW:6,sourceUrl:"https://atakanpetshop.com/jingye-5100f-seffaf-ic-filtre-beyaz-6w-500ls",verifiedAt:"2026-10-30"},
  {id:"jingye-5200f",category:"filter",brand:"Jingye",model:"5200F",specifications:"Şeffaf iç filtre · 600 L/saat · 10 W",ratedFlowLph:600,powerW:10,sourceUrl:"https://atakanpetshop.com/jingye-5200f-seffaf-ic-filtre-beyaz-10w-600ls",verifiedAt:"2026-10-30"},
  {id:"jingye-w155",category:"filter",brand:"Jingye",model:"JY-W155",specifications:"Şeffaf askı filtre · 250 L/saat · 3,8 W · 60 litreye kadar · barkod 6972934053114",ratedFlowLph:250,powerW:3.8,recommendedMaxL:60,sourceUrl:"https://atakanpetshop.com/jingye-seffaf-aski-filtre-beyaz-38w-250lh",verifiedAt:"2026-09-09"},
  {id:"jingye-w255",category:"filter",brand:"Jingye",model:"JY-W255",specifications:"Şeffaf askı filtre · 400 L/saat · 3,8 W · 80 litreye kadar · barkod 6972934053121",ratedFlowLph:400,powerW:3.8,recommendedMaxL:80,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/jingye-w255-seffaf-aski-filtre-38w-400ls",verifiedAt:"2026-09-09"},
  {id:"jingye-w355",category:"filter",brand:"Jingye",model:"JY-W355",specifications:"Şeffaf askı filtre · 500 L/saat · 3,8 W · 100 litreye kadar · barkod 6972934053138",ratedFlowLph:500,powerW:3.8,recommendedMaxL:100,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/jingye-w355-seffaf-aski-filtre-38w-500ls",verifiedAt:"2026-09-09"},
  {id:"jingye-6100f",category:"filter",brand:"Jingye",model:"JY-6100F",specifications:"Şeffaf iç filtre · 500 L/saat · 6 W · 80 litreye kadar · barkod 6972934052643",ratedFlowLph:500,powerW:6,recommendedMaxL:80,sourceUrl:"https://atakanpetshop.com/jingye-6100f-seffaf-ic-filtre-beyaz-6w-500ls",verifiedAt:"2026-09-09"},
  {id:"jingye-black-transparent-6972934051028",category:"filter",brand:"Jingye",model:"6972934051028 Şeffaf İç Filtre Siyah",specifications:"Model kodu yayımlanmayan siyah şeffaf iç filtre · 6 W · 80 litreye kadar · ürün kodu ve barkod 6972934051028 · debi mağaza sayfasında çelişkili (500 ve 650 L/saat)",powerW:6,recommendedMaxL:80,sourceUrl:"https://atakanpetshop.com/jingye-seffaf-ic-filtre-siyah-6w-500l-h",verifiedAt:"2026-09-09"},
  {id:"jingye-6600f",category:"filter",brand:"Jingye",model:"JY-6600F",specifications:"Şeffaf iç filtre · 1500 L/saat · 35 W · 250–300 litre · barkod 6972934052698",ratedFlowLph:1500,powerW:35,recommendedMinL:250,recommendedMaxL:300,sourceUrl:"https://atakanpetshop.com/jingye-seffaf-ic-filtre-beyaz-35w-1500lh",verifiedAt:"2026-09-09"},
  {id:"jingye-801f",category:"filter",brand:"Jingye",model:"JY-801F",specifications:"Silindir iç filtre · 880 L/saat · 15 W · 100–200 litre · barkod 6972934050144",ratedFlowLph:880,powerW:15,recommendedMinL:100,recommendedMaxL:200,sourceUrl:"https://atakanpetshop.com/jingye-801f-silindir-ic-filtre-siyah-15w-880lh-jy-801f",verifiedAt:"2026-09-09"},
  {id:"jingye-8000f",category:"filter",brand:"Jingye",model:"8000F",specifications:"Şeffaf iç filtre · 400 L/saat · 4 W",ratedFlowLph:400,powerW:4,sourceUrl:"https://atakanpetshop.com/jingye-8000f-seffaf-ic-filtre-siyah-4w-400ls",verifiedAt:"2026-10-30"},
  {id:"jingye-9100dx",category:"other",brand:"Jingye",model:"9100DX",specifications:"Sump motoru · 500 L/saat · 6 W",ratedFlowLph:500,powerW:6,sourceUrl:jingyeSource,verifiedAt},
  {id:"jingye-lv1500dx",category:"other",brand:"Jingye",model:"LV-1500DX",specifications:"Sump motoru · 1000 L/saat · 15 W · 200 litreye kadar",ratedFlowLph:1000,powerW:15,recommendedMaxL:200,sourceUrl:"https://atakanpetshop.com/jingye-sump-motoru-15w-1000lh-lv-1500dx",verifiedAt},
  {id:"jingye-lv1000dx",category:"other",brand:"Jingye",model:"LV-1000DX",specifications:"Sump motoru · 750 L/saat · 10 W · 0,9 m basma yüksekliği · 150 litreye kadar · barkod 6972934052889",ratedFlowLph:750,powerW:10,recommendedMaxL:150,sourceUrl:"https://atakanpetshop.com/jingye-sump-motoru-10w-750lh",verifiedAt:"2026-09-09"},
  {id:"jingye-lv2000dx",category:"other",brand:"Jingye",model:"LV-2000DX",specifications:"Sump motoru · 1500 L/saat · 25 W · 1,8 m basma yüksekliği · 300 litreye kadar · barkod 6972934051370",ratedFlowLph:1500,powerW:25,recommendedMaxL:300,sourceUrl:"https://atakanpetshop.com/jingye-sump-motoru-25w-1500lh-lv-2000dx",verifiedAt:"2026-09-09"},
  {id:"jingye-lv2500dx",category:"other",brand:"Jingye",model:"LV-2500DX",specifications:"Sump motoru · 2500 L/saat · 35 W · 2,4 m basma yüksekliği · 500 litreye kadar · barkod 6972934051387",ratedFlowLph:2500,powerW:35,recommendedMaxL:500,sourceUrl:"https://atakanpetshop.com/jingye-sump-motoru-35w-2500lh-lv-2500dx",verifiedAt:"2026-09-09"},
  {id:"jingye-jy104",category:"other",brand:"Jingye",model:"JY-104",specifications:"Sump motoru · 3000 L/saat · 40 W · 2,5 m basma yüksekliği · 500 litreye kadar",ratedFlowLph:3000,powerW:40,recommendedMaxL:500,sourceUrl:"https://atakanpetshop.com/jingye-104-sump-motoru-siyah-40w-3000ls-jy-104",verifiedAt},
  {id:"jingye-911",category:"air_pump",brand:"Jingye",model:"911",specifications:"Tek çıkışlı hava motoru · 3 L/dakika · 2 W",ratedFlowLph:180,powerW:2,sourceUrl:"https://atakanpetshop.com/jingye-911-tek-cikisli-hava-motoru-beyaz-2w-3lmin",verifiedAt:"2026-10-30"},
  {id:"jingye-921",category:"air_pump",brand:"Jingye",model:"921",specifications:"Çift çıkışlı hava motoru · 2 × 3,4 L/dakika · 3 W",ratedFlowLph:408,powerW:3,sourceUrl:"https://atakanpetshop.com/jingye-921-cift-cikisli-hava-motoru-beyaz-3w-2x34lmin",verifiedAt:"2026-10-30"},
  {id:"jingye-ye621",category:"air_pump",brand:"Jingye",model:"YE-621",specifications:"Çift çıkışlı sessiz hava motoru · 2 × 3,4 L/dakika · 5 W",ratedFlowLph:408,powerW:5,sourceUrl:"https://atakanpetshop.com/jingye-ye-621-cift-cikisli-sessiz-hava-motoru-beyaz-5w-2x34lmin",verifiedAt:"2026-10-30"},
  {id:"jingye-cd200",category:"air_pump",brand:"Jingye",model:"CD200",specifications:"Şarjlı tek çıkışlı hava motoru · 2 L/dakika · 1,8 W · 2600 mAh",ratedFlowLph:120,powerW:1.8,sourceUrl:"https://atakanpetshop.com/jingye-cd200-tek-cikisli-sarjli-hava-motoru-beyaz-18w-2lmin",verifiedAt:"2026-08-24"},
  {id:"jingye-lv500dx",category:"other",brand:"Jingye",model:"LV-500DX",specifications:"Sump motoru · 350 L/saat · 6 W · 0,8 m basma yüksekliği · 70 litreye kadar",ratedFlowLph:350,powerW:6,recommendedMaxL:70,sourceUrl:"https://atakanpetshop.com/jingye-sump-motoru-6w-350lh-lv-500dx",verifiedAt:"2026-08-24"},
  {id:"jingye-jy910",category:"other",brand:"Jingye",model:"JY-910",specifications:"Dalgıç filtre/üst hazne pompası · 500 L/saat · 6 W · 0,6 m · 80–100 litre",ratedFlowLph:500,powerW:6,recommendedMinL:80,recommendedMaxL:100,sourceUrl:"https://atakanpetshop.com/jingye-dalgic-filtre-pompasi-beyaz-6w-500lh-jy-910",verifiedAt:"2026-08-24"},
  {id:"jingye-jy915",category:"other",brand:"Jingye",model:"JY-915",specifications:"Dalgıç filtre/üst hazne pompası · 800 L/saat · 12 W · 0,7 m · 100–150 litre",ratedFlowLph:800,powerW:12,recommendedMinL:100,recommendedMaxL:150,sourceUrl:"https://atakanpetshop.com/jingye-dalgic-filtre-pompasi-beyaz-12w-800lh-jy-915",verifiedAt:"2026-08-24"},
  {id:"jingye-jy920",category:"other",brand:"Jingye",model:"JY-920",specifications:"Üst filtre haznesine su basan dalgıç pompa · 1200 L/saat · 18 W · 1,2 m basma yüksekliği · 100–200 litre · barkod 6972934050502",ratedFlowLph:1200,powerW:18,recommendedMinL:100,recommendedMaxL:200,sourceUrl:"https://atakanpetshop.com/jingye-dalgic-filtre-pompasi-beyaz-18w-1200lh-jy-920",verifiedAt:"2026-09-09"},
  {id:"jingye-jy925",category:"other",brand:"Jingye",model:"JY-925",specifications:"Dalgıç filtre/üst hazne pompası · 1600 L/saat · 25 W",ratedFlowLph:1600,powerW:25,sourceUrl:"https://atakanpetshop.com/jingye-dalgic-filtre-pompasi-beyaz-25w-1600lh-jy-925",verifiedAt:"2026-08-24"},
  {id:"jingye-jy825",category:"other",brand:"Jingye",model:"JY-825",specifications:"Dalgıç filtre pompası · 2500 L/saat · 35 W · 1,8 m basma yüksekliği",ratedFlowLph:2500,powerW:35,sourceUrl:"https://atakanpetshop.com/jingye-825-dalgic-filtre-pompasi-beyaz-35w-2500ls",verifiedAt:"2026-08-24"},
  {id:"jingye-810f",category:"filter",brand:"Jingye",model:"810F",specifications:"Üst/tepe filtre · 800 L/saat",ratedFlowLph:800,sourceUrl:"https://atakanpetshop.com/jingye-810f-tepe-filtre-800ls",verifiedAt:"2026-10-30"},
  {id:"jingye-815f",category:"filter",brand:"Jingye",model:"815F",specifications:"Üst/tepe filtre · 1200 L/saat",ratedFlowLph:1200,sourceUrl:"https://atakanpetshop.com/jingye-815f-tepe-filtre-1200ls",verifiedAt:"2026-10-30"},
  {id:"jingye-820f",category:"filter",brand:"Jingye",model:"820F",specifications:"Üst/tepe filtre · 1800 L/saat",ratedFlowLph:1800,sourceUrl:"https://atakanpetshop.com/jingye-820f-tepe-filtre-1800ls",verifiedAt:"2026-10-30"},
  {id:"jingye-ye12",category:"air_pump",brand:"Jingye",model:"YE-12",specifications:"Tek çıkışlı hava motoru · 3,5 L/dakika · 3 W",ratedFlowLph:210,powerW:3,sourceUrl:"https://atakanpetshop.com/jingye-ye-12-tek-cikisli-hava-motoru-gri-3w-35lmin",verifiedAt:"2026-10-30"},
  {id:"jingye-ye22",category:"air_pump",brand:"Jingye",model:"YE-22",specifications:"Çift çıkışlı hava motoru · hava debisi mağaza sayfasında çelişkili (başlık 2 × 4 L/dakika, açıklama her çıkıştan 2 L/dakika) · 5 W",powerW:5,capacityDataNote:"Kabul edilen mağaza sayfasının başlığı ile açıklaması hava debisini farklı yazıyor (2 × 4 L/dakika ve her çıkıştan 2 L/dakika). Debi otomatik hesapta kullanılmaz.",sourceUrl:"https://atakanpetshop.com/jingye-ye-22-cift-cikisli-hava-motoru-gri-5w-2x4lmin",verifiedAt:"2026-10-30"},
  {id:"jingye-611",category:"air_pump",brand:"Jingye",model:"611",specifications:"Tek çıkışlı hava motoru · 3 L/dakika · 3 W",ratedFlowLph:180,powerW:3,sourceUrl:"https://atakanpetshop.com/jingye-611-tek-cikisli-hava-motoru-beyaz-3w-3lmin",verifiedAt:"2026-10-30"},
  {id:"jingye-cd100",category:"air_pump",brand:"Jingye",model:"CD100",specifications:"Şarjlı tek çıkışlı hava motoru · 1,5 L/dakika · 1,5 W",ratedFlowLph:90,powerW:1.5,sourceUrl:"https://atakanpetshop.com/jingye-tek-cikisli-sarjli-hava-motoru-beyaz-15w-ye-cd100",verifiedAt:"2026-08-24"},
  {id:"jingye-cd300",category:"air_pump",brand:"Jingye",model:"CD300",specifications:"Şarjlı çift çıkışlı hava motoru · hava debisi mağaza sayfasında çelişkili (başlık 2 × 1,5 L/dakika, açıklama toplam 2 L/dakika) · 3 W · 2600 mAh",powerW:3,capacityDataNote:"Kabul edilen mağaza sayfasının başlığı ile açıklaması hava debisini farklı yazıyor (2 × 1,5 L/dakika ve toplam 2 L/dakika). Debi otomatik hesapta kullanılmaz.",sourceUrl:"https://atakanpetshop.com/jingye-cd300-cift-cikisli-sarjli-hava-motoru-beyaz-3w-2x15lmin",verifiedAt:"2026-10-30"},
  {id:"jingye-cd400",category:"air_pump",brand:"Jingye",model:"CD400",specifications:"Şarjlı çift çıkışlı hava motoru · her çıkış 2 L/dakika · toplam 4 L/dakika · 3,5 W · barkod 6972934052735",ratedFlowLph:240,powerW:3.5,sourceUrl:"https://atakanpetshop.com/jingye-cift-cikisli-sarjli-hava-motoru-beyaz-35w-ye-cd400",verifiedAt:"2026-09-09"},
  {id:"jingye-yecc1",category:"other",brand:"Jingye",model:"YE-CC1",specifications:"Yüzer mıknatıslı cam sileceği · kazıyıcı aparat · 6 mm cama kadar · barkod 6972934050984",sourceUrl:"https://atakanpetshop.com/jingye-miknatisli-cam-silecegi-kaziyici-aparatli-ye-cc1",verifiedAt:"2026-09-09"},
  {id:"jingye-cleaning-kit-5in1",category:"other",brand:"Jingye",model:"JY-5X Akvaryum Temizleme Seti 5'li",specifications:"Değiştirilebilir uçlu beş işlevli akvaryum bakım ve temizlik seti · 48 cm · barkod 6972934052605",sourceUrl:"https://atakanpetshop.com/jingye-akvaryum-temizleme-seti-5li-jy-5x",verifiedAt:"2026-09-09"},
];

const accessoryEquipment:EquipmentProfile[]=[
  {id:"liya-ly1009h",category:"other",brand:"Liya",model:"LY-1009H",specifications:"95 cm üçgen keçeli cam sileceği",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-ly1820",category:"other",brand:"Liya",model:"LY-1820",specifications:"Kare yemleme aparatı",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-dx6",category:"other",brand:"Liya",model:"D-X6",specifications:"12–16 mm hortum ve ısıtıcı için vantuz",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-hose-brush-30",category:"other",brand:"Liya",model:"Esnek Hortum Fırçası 30 cm",specifications:"Esnek akvaryum hortumu temizleme fırçası · 30 cm",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-lcd-thermometer",category:"other",brand:"Liya",model:"LCD Yapıştırmalı Termometre",specifications:"Akvaryum camına yapıştırılan LCD termometre",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-lcd-thermometer-long",category:"other",brand:"Liya",model:"LCD Uzun Termometre",specifications:"Uzun tip yapıştırmalı LCD akvaryum termometresi",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-glass-thermometer",category:"other",brand:"Liya",model:"Tombul Cam Termometre",specifications:"Cam akvaryum termometresi",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-air-stone-cylinder",category:"other",brand:"Liya",model:"Silindir Hava Taşı",specifications:"Silindir biçimli akvaryum hava taşı",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-air-stone-round-25",category:"other",brand:"Liya",model:"Yuvarlak Hava Taşı 25 mm",specifications:"Yuvarlak akvaryum hava taşı · 25 mm",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-air-stone-20",category:"other",brand:"Liya",model:"Hava Taşı 20 cm",specifications:"Çubuk akvaryum hava taşı · 20 cm",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  {id:"liya-air-stone-50",category:"other",brand:"Liya",model:"Hava Taşı 50 cm",specifications:"Çubuk akvaryum hava taşı · 50 cm",sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt},
  ...[3,4,5,6].map(size=>({id:`liya-net-${size}`,category:"other" as const,brand:"Liya",model:`Balık Kepçesi ${size} inç`,specifications:`Balık yakalama kepçesi · ${size} inç`,sourceUrl:"https://www.akvaryumexpress.com/liya",verifiedAt})),
  {id:"liya-fn10",category:"other",brand:"Liya",model:"FN-10 Çelik Saplı Kepçe",specifications:"Çelik saplı akvaryum kepçesi · 120 cm",sourceUrl:"https://atakanpetshop.com/liya",verifiedAt:"2026-08-24"},
  {id:"liya-hose-brush-20",category:"other",brand:"Liya",model:"Hortum Temizleme Fırçası 20 cm",specifications:"Akvaryum hortumu temizleme fırçası · 20 cm",sourceUrl:"https://atakanpetshop.com/liya",verifiedAt:"2026-08-24"},
  {id:"liya-hose-brush-160",category:"other",brand:"Liya",model:"Esnek Hortum Temizleme Harbisi 160 cm",specifications:"Akvaryum hortum ve boruları için esnek temizleme fırçası · 160 cm",sourceUrl:"https://atakanpetshop.com/liya",verifiedAt:"2026-08-24"},
  {id:"liya-hose-bend-guard",category:"other",brand:"Liya",model:"LY-1822 Hortum Kırılma Önleyici",specifications:"Dış filtre hortumunun akvaryum kenarında bükülmesini ve debi kaybını önleyen kılavuz",sourceUrl:"https://atakanpetshop.com/liya-hortum-kirilma-onleyici",verifiedAt:"2026-08-24"},
  {id:"liya-feeding-ring-round",category:"other",brand:"Liya",model:"Yuvarlak Yem Toplama Aparatı",specifications:"Yüzen yemleri belirli bir alanda tutan yuvarlak yemleme halkası",sourceUrl:"https://atakanpetshop.com/liya",verifiedAt:"2026-08-24"},
  {id:"liya-breeder-4701b",category:"other",brand:"Liya",model:"4701B Küçük Tül Yavruluk",specifications:"Akvaryum içine asılan küçük tül yavruluk ve balık ayırma aparatı",sourceUrl:"https://atakanpetshop.com/liya",verifiedAt:"2026-08-24"},
  {id:"liya-breeder-4702b",category:"other",brand:"Liya",model:"4702B Büyük Tül Yavruluk",specifications:"Akvaryum içine asılan tül yavruluk · 26 × 15 × 15 cm",sourceUrl:"https://atakanpetshop.com/liya-4702b-buyuk-tul-yavruluk",verifiedAt:"2026-08-24"},
  {id:"liya-air-divider-v82",category:"other",brand:"Liya",model:"LY-V8/2 İkili Metal Hava Dağıtıcısı",specifications:"Ayrı ayarlanabilir iki çıkışlı, krom kaplı metal hava dağıtıcısı",sourceUrl:"https://atakanpetshop.com/liya-ikili-metal-hava-dagiticisi-ly-v82",verifiedAt:"2026-08-24"},
  {id:"liya-glass-divider-suction",category:"other",brand:"Liya",model:"Vantuzlu Cam Bölme Aparatı 2'li",specifications:"Akvaryum bölme camını sabitlemek için iki vantuzlu aparat",sourceUrl:"https://atakanpetshop.com/liya",verifiedAt:"2026-08-24"},
  ...[7.5,10,12.5].map(size=>({id:`liya-round-air-stone-${String(size).replace(".","-")}`,category:"other" as const,brand:"Liya",model:`Yuvarlak Hava Taşı ${String(size).replace(".",",")} cm`,specifications:`Yuvarlak akvaryum hava taşı · ${String(size).replace(".",",")} cm`,sourceUrl:"https://atakanpetshop.com/liya-yuvarlak-havatasi-75cm-ly28-3",verifiedAt:"2026-08-24"})),
  {id:"liya-airline-connector-t3",category:"other",brand:"Liya",model:"LY-T3 Hava Hortumu Eki 2'li",specifications:"Standart akvaryum hava hortumuyla uyumlu bağlantı ve çoğaltma eki · 2'li paket",sourceUrl:"https://atakanpetshop.com/liya-hava-hortumu-eki-2li-paket-ly-t3",verifiedAt:"2026-08-24"},
  {id:"nubios-kdsm01-mini",category:"other",brand:"Nubios",model:"KDSM01 Mini",specifications:"Mıknatıslı nano akvaryum cam sileceği · 3 × 3 cm · 2–6 mm cam · ürün kodu 771-KDSM01 · barkod 2900000990104",sourceUrl:"https://atakanpetshop.com/nubios-miknatisli-akvaryum-cam-silecegi-mini-771-kdsm01",verifiedAt:"2026-09-09"},
  {id:"nubios-kdsm02-small",category:"other",brand:"Nubios",model:"KDSM02 Small",specifications:"Mıknatıslı küçük akvaryum cam sileceği · ürün kodu 771-KDSM02 · barkod 2900000990111",sourceUrl:"https://atakanpetshop.com/nubios-miknatisli-akvaryum-cam-silecegi-small-771-kdsm02",verifiedAt:"2026-09-09"},
  {id:"nubios-cl02",category:"other",brand:"Nubios",model:"CL-02",specifications:"Mıknatıslı ve kazıyıcılı akvaryum cam sileceği",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-24"},
  {id:"nubios-cl03",category:"other",brand:"Nubios",model:"CL-03",specifications:"Mıknatıslı ve kazıyıcılı akvaryum cam sileceği",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-24"},
  {id:"nubios-cl04",category:"other",brand:"Nubios",model:"CL-04",specifications:"Mıknatıslı ve kazıyıcılı akvaryum cam sileceği",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-24"},
  {id:"nubios-fpd51a",category:"other",brand:"Nubios",model:"FPD-51A 5in1",specifications:"58 cm beş fonksiyonlu akvaryum temizlik seti · ürün kodu 771-FPD51A · barkod 6500322990514",sourceUrl:"https://atakanpetshop.com/nubios-5in1-akvaryum-cam-temizleme-ve-bakim-kiti-58cm-771-fpd51a",verifiedAt:"2026-09-09"},
  {id:"nubios-fpd51b",category:"other",brand:"Nubios",model:"FPD51B 5in1",specifications:"67 cm beş parçalı akvaryum bakım kiti",sourceUrl:"https://atakanpetshop.com/nubios-5in1-akvaryum-cam-temizleme-ve-bakim-kiti-67cm-771-fpd51b",verifiedAt},
  {id:"nubios-fpd51t",category:"other",brand:"Nubios",model:"FPD51-T 5in1 Teleskopik",specifications:"Uzatılabilir saplı beş işlevli akvaryum bakım seti · yosun kazıyıcı, balık ağı, bitki maşası, kum düzleştirici ve sünger · ürün kodu 670-FPD51-T · barkod 6500249152514",sourceUrl:"https://atakanpetshop.com/nubios-5in1-teleskopik-akvaryum-cam-temizleme-ve-bakim-kiti",verifiedAt:"2026-09-09"},
  {id:"nubios-nb002-siphon",category:"other",brand:"Nubios",model:"NB-002 Pompalı Dip Sifonu",specifications:"Elle pompalı akvaryum dip temizleme ve su değişim sifonu · ürün kodu 771-S0002 · barkod 6500322990026",sourceUrl:"https://atakanpetshop.com/nubios-nb-002-pompali-dip-sifonu-771-s0002",verifiedAt:"2026-09-09"},
  {id:"nubios-xy1038",category:"other",brand:"Nubios",model:"XY1038 Filtre Süngeri",specifications:"Siyah biyolojik filtre süngeri · 45 × 45 × 5 cm",sourceUrl:"https://atakanpetshop.com/nubios-filtre-sungeri-siyah-45x45x5-cm-771-xy1038",verifiedAt},
  {id:"nubios-nw-450f",category:"filter",brand:"Nubios",model:"NW-450F",specifications:"Üç işlevli iç filtre · 450 L/saat · 4 W · 0,6 m azami basma yüksekliği",ratedFlowLph:450,powerW:4,sourceUrl:"https://www.ozumakvaryum.com.tr/nubios-nw-450f-4w",verifiedAt:"2026-08-29"},
  {id:"nubios-nw-600f",category:"filter",brand:"Nubios",model:"NW-600F",specifications:"Üç işlevli iç filtre · 600 L/saat · 6 W · 0,8 m azami basma yüksekliği",ratedFlowLph:600,powerW:6,sourceUrl:"https://www.ozumakvaryum.com.tr/nubios-nw-600f-6w",verifiedAt:"2026-08-29"},
  {id:"nubios-nw-800f",category:"filter",brand:"Nubios",model:"NW-800F",specifications:"Üç işlevli iç filtre · 800 L/saat · 15 W · 1 m azami basma yüksekliği",ratedFlowLph:800,powerW:15,sourceUrl:"https://www.ozumakvaryum.com.tr/nubios-nw-800f-15w",verifiedAt:"2026-08-29"},
  {id:"nubios-nb-800f",category:"filter",brand:"Nubios",model:"NB-800F",specifications:"Üç işlevli iç filtre · 800 L/saat · 15 W",ratedFlowLph:800,powerW:15,sourceUrl:"https://www.mascoteriachile.cl/docs/CAT%C3%81LOGO-ACUARISTICA-24%2BOCTUBRE%2B2024.pdf",verifiedAt:"2026-08-18"},
  ...([["MY03",300,3,50],["MY05",450,5,100],["MY07",600,7,150],["MY10",800,10,250]] as const).map(([model,flow,power,maxL])=>({id:`nubios-${model.toLowerCase()}`,category:"filter" as const,brand:"Nubios",model,specifications:`Üç aşamalı kompakt iç filtre · ${flow} L/saat · ${power} W · ${maxL} litreye kadar`,ratedFlowLph:flow,powerW:power,recommendedMaxL:maxL,sourceUrl:"https://creatureculture.co.nz/products/nubios-internal-filter",verifiedAt:"2026-08-25"})),
  {id:"nubios-nw-1500f",category:"filter",brand:"Nubios",model:"NW-1500F",specifications:"Üç işlevli iç filtre · 1500 L/saat · 20 W · 1,2 m azami basma yüksekliği",ratedFlowLph:1500,powerW:20,sourceUrl:"https://www.ozumakvaryum.com.tr/nubios-nw-1500f-20w",verifiedAt:"2026-08-29"},
  {id:"nubios-nb-1500f",category:"filter",brand:"Nubios",model:"NB-1500F",specifications:"Üç işlevli iç filtre · 1500 L/saat · 20 W · 1,2 m azami basma yüksekliği",ratedFlowLph:1500,powerW:20,sourceUrl:"https://www.ozumakvaryum.com.tr/nubios-nb-1500f-20w",verifiedAt:"2026-08-29"},
  {id:"nubios-n201",category:"filter",brand:"Nubios",model:"N-201 Mini Pipo",specifications:"Fanus ve nano akvaryumlar için biyolojik sünger/pipo filtre · hava motoruyla çalışır",requiresAirPump:true,sourceUrl:"https://aquarubi.com/nubios-n-201-hava-ile-calisan-faunus-ic-filtresi",verifiedAt:"2026-08-25"},
  {id:"nubios-yu001",category:"filter",brand:"Nubios",model:"YU-001 Büyük Pipo",specifications:"Büyük boy sünger/pipo üretim filtresi · hava motoruyla çalışır",requiresAirPump:true,sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-18"},
  {id:"nubios-yu002",category:"filter",brand:"Nubios",model:"YU-002 Orta Pipo",specifications:"Orta boy sünger/pipo üretim filtresi · hava motoruyla çalışır",requiresAirPump:true,sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-18"},
  {id:"nubios-yu003",category:"filter",brand:"Nubios",model:"YU-003 Küçük Pipo",specifications:"Küçük boy sünger/pipo üretim filtresi · hava motoruyla çalışır",requiresAirPump:true,sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-18"},
  {id:"nubios-yu118c",category:"filter",brand:"Nubios",model:"YU-118C",specifications:"Kendi motorlu, ince gözenekli tekli sünger/pipo üretim filtresi · ürün kodu 771-YU118C1 · 5 W · yavru akvaryumları için emniyetli emiş · vantuzlu · debi yayımlanmamış",powerW:5,capacityDataNote:"25 Eylül 2026 denetiminde güvenilir model kaynağında debi yine bulunamadı. YU-118C başlığı altında başka marka XY-2900'un 450 L/saat verisini yayımlayan hatalı satıcı metni reddedildi; yaklaşık değer veren isimsiz OEM ilanı da Nubios modele aktarılmadı. Kayıt otomatik filtrasyon hesabına katılmaz.",sourceUrl:"https://www.ozelyem.com/nubios-yu-118c-tekli-motorlu-sunger-pipo-filitre",verifiedAt:"2026-09-25"},
  {id:"nubios-yu119c",category:"filter",brand:"Nubios",model:"YU-119C",specifications:"Kendi motorlu, ince gözenekli tekli sünger/pipo üretim filtresi · ürün kodu 771-YU119C · 5 W · yavru akvaryumları için emniyetli emiş · vantuzlu · 11 × 27 cm · debi yayımlanmamış",powerW:5,capacityDataNote:"25 Eylül 2026 denetiminde güvenilir model kaynağında debi yine bulunamadı. Yaklaşık değer veren isimsiz OEM ilanı Nubios modele aktarılmadı; kayıt otomatik filtrasyon hesabına katılmaz.",sourceUrl:"https://atakanpetshop.com/nubios-filtre-malzemeli-motorlu-pipo-filtre-small-771-yu119c",verifiedAt:"2026-09-25"},
  {id:"nubios-ch-729",category:"other",brand:"Nubios",model:"CH-729 Elektrikli Dip Süpürgesi",specifications:"USB veya 2 × AAA pil ile çalışan dip şifonu ve kum temizleyici · 45–75 cm · 520 L/saat",ratedFlowLph:520,sourceUrl:"https://aquarubi.com/nubios-elektrikli-dip-supurgesi-seti-45-75cm",verifiedAt:"2026-08-25"},
  {id:"nubios-nano-easy-4-5",category:"other",brand:"Nubios",model:"Nano Easy Tank 4,5 L",specifications:"Dahili çift filtrasyonlu masaüstü nano akvaryum seti · 180 L/saat pompa · 3 W pompa · 3 W LED · 4,5 L",ratedFlowLph:180,powerW:3,recommendedMaxL:4.5,sourceUrl:"https://aquarubi.com/nubios-nano-easy-tank-4-5-l-beyaz",verifiedAt:"2026-08-25"},
  {id:"nubios-desktop-set-12",category:"other",brand:"Nubios",model:"Masaüstü Akvaryum Seti 12 L",specifications:"Dahili pompalı ve LED aydınlatmalı masaüstü set · 250 L/saat · 2,5 W pompa · 6,5 W LED · 12 L",ratedFlowLph:250,powerW:2.5,recommendedMaxL:12,sourceUrl:"https://aquarubi.com/nubios-masaustu-akvaryum-seti-12lt",verifiedAt:"2026-08-25"},
  {id:"nubios-desktop-bowl-set-12",category:"other",brand:"Nubios",model:"Masaüstü Akvaryum Seti Fanus 12 L",specifications:"Dahili pompalı ve LED aydınlatmalı yuvarlak masaüstü set · 150 L/saat · 2,5 W pompa · 6,5 W LED · yaklaşık 12 L",ratedFlowLph:150,powerW:2.5,recommendedMaxL:12,sourceUrl:"https://aquarubi.com/nubios-masaustu-akvaryum-seti-fanus",verifiedAt:"2026-08-25"},
  {id:"nubios-nb150-betta-habitat",category:"other",brand:"Nubios",model:"NB-150 Betta Habitat Nano Tank",specifications:"Betta balıkları için kompakt akrilik masaüstü nano akvaryum",sourceUrl:"https://aquarubi.com/nubios-betta-habitat-nano-tank",verifiedAt:"2026-08-25"},
  {id:"nubios-desktop-cube-5l",category:"other",brand:"Nubios",model:"Masaüstü Plastik Akvaryum Seti 5 L Küp",specifications:"Havalandırma kanallı kapaklı, şeffaf dayanıklı plastik masaüstü mini akvaryum seti · 5 L",sourceUrl:"https://www.cikletistpetshop.com/nubios-masasustu-plastik-akvaryum-seti-5-l-kup-7990",verifiedAt:"2026-08-27"},
  {id:"nubios-desktop-faunus-3-7l",category:"other",brand:"Nubios",model:"Masaüstü Plastik Akvaryum Seti 3,7 L Faunus",specifications:"Havalandırma kanallı kapaklı, şeffaf dayanıklı plastik masaüstü mini akvaryum seti · 3,7 L",sourceUrl:"https://www.cikletistpetshop.com/nubios-masasustu-plastik-akvaryum-seti-37l-faunus-7991",verifiedAt:"2026-08-27"},
  {id:"nubios-turtle-garden-white-46",category:"other",brand:"Nubios",model:"ZHDG-02-B Kaplumbağa Bahçesi Beyaz 46 cm",specifications:"Filtreleme sistemi ve ısıtma lambasıyla sunulan plastik su kaplumbağası yaşam alanı · 46 × 23 × 24 cm · ürün kodu 670-ZHDG-02-B · barkod 1670000197742 · filtre ve lamba güçleri yayımlanmamış",sourceUrl:"https://atakanpetshop.com/nubios-plastik-kaplumbaga-bahcesi-filtreli-isitma-lambali-beyaz-46x23x24-cm",verifiedAt:"2026-09-09"},
  {id:"nubios-turtle-garden-white-66",category:"other",brand:"Nubios",model:"ZHDG-03-B Kaplumbağa Bahçesi Beyaz 66 cm",specifications:"Filtreleme sistemi ve ısıtma lambasıyla sunulan plastik su kaplumbağası yaşam alanı · 66 × 33 × 28 cm · ürün kodu 670-ZHDG-03-B · barkod 1670000197766 · filtre ve lamba güçleri yayımlanmamış",sourceUrl:"https://atakanpetshop.com/nubios-plastik-kaplumbaga-bahcesi-filtreli-isitma-lambali-beyaz-66x33x28-cm",verifiedAt:"2026-09-09"},
  {id:"nubios-turtle-garden-green-46",category:"other",brand:"Nubios",model:"ZHDG-02-Y Kaplumbağa Bahçesi Yeşil 46 cm",specifications:"Filtreleme sistemi ve ısıtma lambasıyla sunulan plastik su kaplumbağası yaşam alanı · 46 × 23 × 24 cm · ürün kodu 670-ZHDG-02-Y · barkod 1670000197759 · filtre ve lamba güçleri yayımlanmamış",sourceUrl:"https://atakanpetshop.com/nubios-plastik-kaplumbaga-bahcesi-filtreli-isitma-lambali-yesil-46x23x24-cm",verifiedAt:"2026-09-09"},
  {id:"nubios-nano-inca-black",category:"other",brand:"Nubios",model:"NB-A20-INCA-S Nano Akvaryum Inca Siyah",specifications:"Kullanıma hazır ekipman yapılı kompakt nano akvaryum seti · 20 × 22 × 29 cm",sourceUrl:"https://aquarubi.com/nubios-nano-akvaryum-inca-siyah",verifiedAt:"2026-08-27"},
  {id:"nubios-da-l25-cube-13-5l",category:"other",brand:"Nubios",model:"DA-L25 Masaüstü Akvaryum Seti 13,5 L Küp",specifications:"Pleksi masaüstü akvaryum seti · 13,5 L · 25 × 25 × 22 cm",sourceUrl:"https://atakanpetshop.com/nubios-masasustu-akvaryum-seti-135lt-l-kup-670-da-l25",verifiedAt:"2026-08-27"},
  {id:"nubios-shrimp-net-square-7",category:"other",brand:"Nubios",model:"Karides Kepçesi Kare 7 × 7 cm",specifications:"Karides ve küçük akvaryum canlıları için kare bakım kepçesi · 7 × 7 cm",sourceUrl:"https://www.cikletistpetshop.com/nubios-karides-kepcesi-kare-7x7-5238",verifiedAt:"2026-08-27"},
  {id:"nubios-thermo-hygrometer-combo",category:"other",brand:"Nubios",model:"Dijital Kombo Termometre-Higrometre",specifications:"Dijital LCD ekranlı sıcaklık ve bağıl nem ölçer · pil ile çalışır",sourceUrl:"https://www.cikletistpetshop.com/nubios-kombo-olcer-termometre-higrometre-7993",verifiedAt:"2026-08-27"},
  {id:"nubios-hose-clear-12-16-1m",category:"other",brand:"Nubios",model:"Şeffaf Dış Filtre Hortumu 12/16 mm 1 m",specifications:"Dış filtre bağlantıları için şeffaf 12/16 mm hortum · 1 metre",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-25"},
  {id:"nubios-hose-clear-16-22-1m",category:"other",brand:"Nubios",model:"Şeffaf Dış Filtre Hortumu 16/22 mm 1 m",specifications:"Dış filtre bağlantıları için şeffaf 16/22 mm hortum · 1 metre",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-25"},
  {id:"nubios-hose-12-16-1m",category:"other",brand:"Nubios",model:"Dış Filtre Hortumu 12/16 mm 1 m",specifications:"Dış filtre bağlantıları için 12/16 mm hortum · 1 metre",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-25"},
  {id:"nubios-hose-12-16-10m",category:"other",brand:"Nubios",model:"Dış Filtre Hortumu 12/16 mm 10 m",specifications:"Dış filtre bağlantıları için 12/16 mm hortum · 10 metre",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-25"},
  {id:"nubios-hose-16-22-1m",category:"other",brand:"Nubios",model:"Dış Filtre Hortumu 16/22 mm 1 m",specifications:"Dış filtre bağlantıları için 16/22 mm hortum · 1 metre",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-25"},
  {id:"nubios-hose-16-22-10m",category:"other",brand:"Nubios",model:"Dış Filtre Hortumu 16/22 mm 10 m",specifications:"Dış filtre bağlantıları için 16/22 mm hortum · 10 metre",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-25"},
  {id:"nubios-siphon-small",category:"other",brand:"Nubios",model:"Pompalı Dip Sifonu Küçük",specifications:"Küçük akvaryumlar için elle pompalı dip temizleme sifonu",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-25"},
  {id:"nubios-siphon-large-valve",category:"other",brand:"Nubios",model:"Pompalı Vanalı Dip Sifonu Büyük",specifications:"Büyük akvaryumlar için elle pompalı ve akış vanalı dip temizleme sifonu",sourceUrl:"https://www.ozelyem.com/nubios",verifiedAt:"2026-08-25"},
  {id:"aquapro-smart-bubble-counter",category:"co2",brand:"Aquapro",model:"Smart Bubble Counter",specifications:"Hortum giriş-çıkışlı akıllı CO₂ damla sayacı",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-bubble-counter",category:"co2",brand:"Aquapro",model:"Bubble Counter",specifications:"Hortum giriş-çıkışlı CO₂ damla sayacı",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-metal-check-valve",category:"co2",brand:"Aquapro",model:"Alüminyum Metal Check Valve 4/6 mm",specifications:"CO₂ sistemi için alüminyum geri dönüşsüz valf · 4/6 mm hortum",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-co2-diffuser-medium",category:"co2",brand:"Aquapro",model:"CO₂ Diffuser Medium",specifications:"Orta boy CO₂ difüzörü",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-co2-diffuser-large",category:"co2",brand:"Aquapro",model:"CO₂ Diffuser Large",specifications:"Büyük boy CO₂ difüzörü",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-nano-air-diffuser-large",category:"other",brand:"Aquapro",model:"Nano Air Diffuser Large",specifications:"Mikro gözenekli seramik hava difüzörü · 90–150 cm akvaryumlar",recommendedTankLengthCm:[90,150],sourceUrl:"https://atakanpetshop.com/aquapro-nano-air-difuzor-large-hava-tasi",verifiedAt},
  {id:"aquapro-lily-pipe-glass-9",category:"other",brand:"Aquapro",model:"Lily Pipe Glass 9 mm",specifications:"Dış filtre için cam emiş ve basış takımı · 9 mm",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-lily-pipe-glass-16",category:"other",brand:"Aquapro",model:"Lily Pipe Glass 16 mm",specifications:"Dış filtre için cam emiş ve basış takımı · 16 mm",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-lily-flow-s-12",category:"other",brand:"Aquapro",model:"Lily Flow S 12 mm",specifications:"Dış filtre için akışı yumuşatan şeffaf çıkış borusu · 12 mm",sourceUrl:"https://atakanpetshop.com/aquapro-lily-flow-s-12mm-6975017512171",verifiedAt},
  {id:"aquapro-inlet-strainer-12",category:"other",brand:"Aquapro",model:"Inlet Emiş Borusu Süzgeci 12 mm",specifications:"Çok ince gözenekli, yavru ve karides korumalı dış filtre emiş borusu süzgeci · 12 mm",sourceUrl:"https://atakanpetshop.com/aquapro-inlet-emis-borusu-suzgeci-12mm",verifiedAt:"2026-08-25"},
  {id:"aquapro-inlet-strainer-16",category:"other",brand:"Aquapro",model:"Inlet Emiş Borusu Süzgeci 16 mm",specifications:"Çok ince gözenekli, yavru ve karides korumalı dış filtre emiş borusu süzgeci · 16 mm",sourceUrl:"https://atakanpetshop.com/aquapro-inlet-emis-borusu-suzgeci-16mm",verifiedAt:"2026-08-25"},
  {id:"aquapro-inlet-12",category:"other",brand:"Aquapro",model:"Inlet 12 mm Emiş Süzgeç",specifications:"Şeffaf PETG · Yavru ve karides korumalı dış filtre emiş süzgeci · 12 mm",sourceUrl:"https://atakanpetshop.com/aquapro-inlet-12mm-emis-suzgec-6975017512225",verifiedAt:"2026-08-25"},
  {id:"aquapro-inlet-16",category:"other",brand:"Aquapro",model:"Inlet 16 mm Emiş Süzgeç",specifications:"Şeffaf PETG · Yavru ve karides korumalı dış filtre emiş süzgeci · 16 mm",sourceUrl:"https://atakanpetshop.com/aquapro-inlet-16mm-emis-suzgec-6975017512546",verifiedAt:"2026-08-25"},
  {id:"aquapro-inout-16-22",category:"other",brand:"Aquapro",model:"Emiş Basış Takımı 16/22 mm",specifications:"Yüzey temizleyicili ve 0,8 mm yavru korumalı dış filtre emiş-basış takımı · 16/22 mm",sourceUrl:"https://atakanpetshop.com/aquapro-emis-basis-takimi-1622-mm-6975017511709",verifiedAt},
  {id:"aquapro-mini-pro-16-22",category:"other",brand:"Aquapro",model:"Mini Pro 16/22 mm",specifications:"Paslanmaz çelik dış filtre emiş ve basış takımı · 16/22 mm",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-pipe-holder-s",category:"other",brand:"Aquapro",model:"Metal Pipe Holder S 12–16 mm",specifications:"Alüminyum filtre hortumu tutucu · 12–16 mm",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-pipe-holder-l",category:"other",brand:"Aquapro",model:"Metal Pipe Holder L 16–22 mm",specifications:"Alüminyum filtre hortumu tutucu · 16–22 mm",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-pipe-brush-150",category:"other",brand:"Aquapro",model:"Pipe Brush 150 cm",specifications:"Dış filtre hortumu temizleme fırçası · 150 cm",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt},
  {id:"aquapro-co2-diffuser-small",category:"co2",brand:"Aquapro",model:"CO₂ Diffuser Small",specifications:"Küçük akvaryumlar için mikro gözenekli seramik CO₂ difüzörü",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt:"2026-08-24"},
  {id:"aquapro-co2-diffuser-hang-small",category:"co2",brand:"Aquapro",model:"CO₂ Diffuser Hang Small",specifications:"Küçük bitkili akvaryumlar için kırılmaz akrilik, asma tip seramik CO₂ difüzörü",sourceUrl:"https://atakanpetshop.com/aquapro-co2-difuzoru-hang-small",verifiedAt:"2026-08-24"},
  {id:"aquapro-co2-diffuser-hang-medium",category:"co2",brand:"Aquapro",model:"CO₂ Diffuser Hang Medium",specifications:"Asma tip kırılmaz akrilik seramik CO₂ difüzörü · 125–300 litre",recommendedMinL:125,recommendedMaxL:300,sourceUrl:"https://atakanpetshop.com/aquapro-co2-difuzoru-hang-medium",verifiedAt:"2026-08-24"},
  {id:"aquapro-pipe-holder-xs",category:"other",brand:"Aquapro",model:"Pipe Holder XS 12–16 mm",specifications:"Dış filtre hortumu ve borularını sabitleyen kompakt tutucu · 12–16 mm",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt:"2026-08-24"},
  {id:"aquapro-lily-flow-m-16",category:"other",brand:"Aquapro",model:"Lily Flow M 16 mm",specifications:"Dış filtre için akışı yumuşatan şeffaf çıkış borusu · 16 mm",sourceUrl:"https://atakanpetshop.com/aquapro",verifiedAt:"2026-08-24"},
  {id:"aquapro-inout-12-16",category:"other",brand:"Aquapro",model:"Emiş Basış Takımı 12/16 mm",specifications:"PETG akrilik, yüzey temizleyicili ve 0,8 mm yavru korumalı dış filtre emiş-basış takımı · 12/16 mm",sourceUrl:"https://atakanpetshop.com/aquapro-emis-basis-takimi-1216-mm-6975017511693",verifiedAt:"2026-08-24"},
  {id:"aquapro-lily-pipe-glass-12",category:"other",brand:"Aquapro",model:"Lily Pipe Glass 12 mm",specifications:"Dış filtre için borosilikat cam emiş ve basış takımı · 12 mm",sourceUrl:"https://atakanpetshop.com/aquapro-lily-pipe-glass-12mm-cam-emis-basis-takimi",verifiedAt:"2026-08-24"},
  {id:"aquapro-lily-pipe-premium-12",category:"other",brand:"Aquapro",model:"Lily Pipe Glass Premium 12 mm",specifications:"Ayarlanabilir yüzey emişli borosilikat cam dış filtre emiş ve basış takımı · 12 mm",sourceUrl:"https://atakanpetshop.com/aquapro-lily-pipe-glass-premium-12mm-yuzey-emisli-cam-emis-basis-takimi",verifiedAt:"2026-08-24"},
  {id:"aquapro-lily-pipe-premium-16",category:"other",brand:"Aquapro",model:"Lily Pipe Glass Premium 16 mm",specifications:"Ayarlanabilir yüzey emişli borosilikat cam dış filtre emiş ve basış takımı · 16 mm",sourceUrl:"https://atakanpetshop.com/aquapro-lily-pipe-glass-premium-16mm-yuzey-emisli-cam-emis-basis-takimi",verifiedAt:"2026-08-24"},
  {id:"aquapro-glass-plant-pot",category:"other",brand:"Aquapro",model:"Glass Plant Pot",specifications:"Çift vantuzlu, su akış delikli şeffaf cam akvaryum bitki saksısı · 7 × 7 × 6 cm",sourceUrl:"https://atakanpetshop.com/aquapro-glass-plant-pot-cam-bitki-saksisi",verifiedAt:"2026-08-24"},
];

const waterbearEquipment:EquipmentProfile[]=[
  {id:"waterbear-wb-g04",category:"filter",brand:"WaterBear",model:"WB-G04",specifications:"Biyo-tekerlekli askı filtre · 250 L/saat · 3 W",ratedFlowLph:250,powerW:3,sourceUrl:"https://atakanpetshop.com/waterbear-wb-g04-aski-filtre-3w-250ls",verifiedAt},
  {id:"waterbear-wb-g220",category:"filter",brand:"WaterBear",model:"WB-G220",specifications:"Ayarlanabilir, yüzey skimmerli üç aşamalı biyo-tekerlek askı filtre · Türkiye modeli 500 L/saat · 8 W · 19 × 11,5 × 15 cm",ratedFlowLph:500,powerW:8,adjustableFlow:true,sourceUrl:"https://aquarubi.com/waterbear-wb-g220-akvaryum-aski-selale-filtre",verifiedAt:"2026-08-25"},
  ...([['Q418',120,4,'Tek çıkış · 1 × 2 L/dakika'],['Q428',420,6,'Çift çıkış · 2 × 3,5 L/dakika'],['Q448',840,10,'Dört çıkış · 4 × 3,5 L/dakika'],['Q458',1200,12,'Dört çıkış · 4 × 5 L/dakika'],['Q708',60,undefined,'Tek çıkış · 1 L/dakika'],['Q718',90,undefined,'Tek çıkış · 1,5 L/dakika']] as const).map(([model,ratedFlowLph,powerW,detail])=>({id:`waterbear-${model.toLowerCase()}`,category:"air_pump" as const,brand:"WaterBear",model,specifications:`${detail} hava motoru · ${ratedFlowLph} L/saat${powerW ? ` · ${powerW} W` : ''}`,ratedFlowLph,...(powerW ? {powerW} : {}),sourceUrl:"https://akvaryumbalikavm.com.tr/waterbear",verifiedAt:"2026-08-24"})),
  ...[["880F",650,undefined,"https://atakanpetshop.com/waterbear-880f-akvaryum-tepe-filtresi-15w-650ls"],["1880F",880,undefined,"https://atakanpetshop.com/waterbear-1880f-akvaryum-tepe-filtresi-25w-880ls"],["2880F",1800,undefined,"https://atakanpetshop.com/waterbear-2880f-akvaryum-tepe-filtresi-30w-1800ls"],["3880F",2500,40,"https://atakanpetshop.com/waterbear-3880f-akvaryum-tepe-filtresi-40w-2500ls"]].map(([model,ratedFlowLph,powerW,sourceUrl])=>({id:`waterbear-${String(model).toLowerCase()}`,category:"filter" as const,brand:"WaterBear",model:String(model),specifications:`Tepe filtre · ${ratedFlowLph} L/saat · ${powerW?`${powerW} W`:"güç mağaza sayfasında çelişkili (teknik tablo ile açıklamadaki 40 W farklı)"}`,ratedFlowLph:Number(ratedFlowLph),...(powerW?{powerW:Number(powerW)}:{}),sourceUrl:String(sourceUrl),verifiedAt:"2026-10-30"})),
  ...[["WB-177",500,8],["WB-277",900,12],["WB-377",1200,18],["WB-477",1600,25],["WB-1771",500,8],["WB-2771",900,12],["WB-3771",1200,18],["WB-4771",1600,25]].map(([model,ratedFlowLph,powerW])=>({id:`waterbear-${String(model).toLowerCase()}`,category:"other" as const,brand:"WaterBear",model:String(model),specifications:`Dalgıç/sump pompası · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),sourceUrl:"https://akvaryumbalikavm.com.tr/waterbear",verifiedAt:model === "WB-477" ? "2026-11-09" : "2026-08-24"})),
  ...[["WB-1770",500,8],["WB-2770",800,12],["WB-3770",1200,18],["WB-4770",1600,25]].map(([model,ratedFlowLph,powerW])=>({id:`waterbear-${String(model).toLowerCase()}`,category:"filter" as const,brand:"WaterBear",model:String(model),specifications:`İç filtre · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),sourceUrl:"https://akvaryumbalikavm.com.tr/waterbear",verifiedAt:"2026-08-24"})),
  ...[["WB-D303",2500,30],["WB-D305",3300,60],["WB-D307",4000,90]].map(([model,ratedFlowLph,powerW])=>({id:`waterbear-${String(model).toLowerCase()}`,category:"other" as const,brand:"WaterBear",model:String(model),specifications:`Dalgıç/sump pompası · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),sourceUrl:"https://akvaryumbalikavm.com.tr/waterbear",verifiedAt:"2026-08-24"})),
  ...[["WB-Z601",3000,3],["WB-Z602",7000,10]].map(([model,ratedFlowLph,powerW])=>({id:`waterbear-${String(model).toLowerCase()}`,category:"other" as const,brand:"WaterBear",model:String(model),specifications:`Dalga motoru · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),sourceUrl:"https://akvaryumbalikavm.com.tr/waterbear",verifiedAt:"2026-08-24"})),
  {id:"waterbear-wb-g800",category:"filter",brand:"WaterBear",model:"WB-G800",specifications:"Zaman ayarlı UV modüllü iç filtre · 800 L/saat · 10 W",ratedFlowLph:800,powerW:10,sourceUrl:"https://akvaryumbalikavm.com.tr/filtreler",verifiedAt:"2026-08-24"},
  {id:"waterbear-wb-g810",category:"filter",brand:"WaterBear",model:"WB-G810",specifications:"Zaman ayarlı UV modüllü iç filtre · 900 L/saat · 15 W",ratedFlowLph:900,powerW:15,sourceUrl:"https://akvaryumbalikavm.com.tr/filtreler",verifiedAt:"2026-08-24"},
  {id:"waterbear-c3m",category:"other",brand:"WaterBear",model:"C3M",specifications:"10 mm cama kadar üç parçalı yüzer mıknatıslı cam temizleyici",sourceUrl:"https://akvaryumbalikavm.com.tr/waterbear",verifiedAt:"2026-08-24"},
  {id:"waterbear-sd01",category:"filter",brand:"WaterBear",model:"SD-01",specifications:"Hava ile çalışan pipo filtre",requiresAirPump:true,sourceUrl:"https://atakanpetshop.com/waterbear-sd-01-pipo-filtresi",verifiedAt:"2026-10-30"},
  {id:"waterbear-sd02",category:"filter",brand:"WaterBear",model:"SD-02",specifications:"Motorlu pipo filtre · 200 L/saat · 2 W",ratedFlowLph:200,powerW:2,sourceUrl:"https://atakanpetshop.com/waterbear-sd-02-motorlu-pipo-filtresi-2w-200ls",verifiedAt:"2026-10-30"},
];

const regentAirPumpTableSource="https://hydroponic.co.za/hydroponics/air-pumps/";
const regentEquipment:EquipmentProfile[]=[
  {id:"regent-5500",category:"air_pump",brand:"Regent",model:"5500",specifications:"Tek çıkışlı hava motoru · 80 L/saat · 2 W",ratedFlowLph:80,powerW:2,adjustableFlow:false,sourceUrl:"https://hydroponic.co.za/size/regent-5500/",additionalSourceUrls:[regentAirPumpTableSource],verifiedAt:"2026-09-11"},
  {id:"regent-6500",category:"air_pump",brand:"Regent",model:"6500",specifications:"Tek çıkışlı hava motoru · 100 L/saat · Türkiye ürün etiketi 2,4 W · Ürün kodu 200-RE6500 · Barkod 6938104012923 · 5 × 12,2 × 6,2 cm (uluslararası tabloda 2,5 W ve düşük/yüksek kademe; yerel varyant için akış ayarı varsayılmaz)",ratedFlowLph:100,powerW:2.4,adjustableFlow:false,sourceUrl:regentAirPumpTableSource,additionalSourceUrls:["https://atakanpetshop.com/regent-6500-tek-cikisli-hava-motoru-2-4w"],verifiedAt:"2026-09-23"},
  {id:"regent-7500",category:"air_pump",brand:"Regent",model:"7500",specifications:"Çift çıkışlı hava motoru · 150 L/saat · 3 W · Ürün kodu 200-RE7500 · Barkod 6938104012930 · 5,8 × 14,5 × 8 cm (uluslararası tabloda düşük/yüksek kademe; yerel varyant için akış ayarı varsayılmaz)",ratedFlowLph:150,powerW:3,adjustableFlow:false,sourceUrl:regentAirPumpTableSource,additionalSourceUrls:["https://atakanpetshop.com/regent-7500-cift-cikisli-hava-motoru-3w"],verifiedAt:"2026-09-23"},
  {id:"regent-8500",category:"air_pump",brand:"Regent",model:"8500",specifications:"Çift çıkışlı hava motoru · 210 L/saat · Türkiye ürün etiketi 4 W · Ürün kodu 200-RE8500 · Barkod 6938104012947 · 8 × 17 × 9 cm (uluslararası tabloda 3,5 W ve düşük/yüksek kademe; yerel varyant için akış ayarı varsayılmaz)",ratedFlowLph:210,powerW:4,adjustableFlow:false,sourceUrl:regentAirPumpTableSource,additionalSourceUrls:["https://atakanpetshop.com/regent-8500-cift-cikisli-hava-motoru-4w","https://www.alfapetshop.com.tr/regent-8500-hava-motoru-cift-cikis"],verifiedAt:"2026-09-23"},
  {id:"regent-9500",category:"air_pump",brand:"Regent",model:"9500",specifications:"Ayarlanabilir çift çıkışlı hava motoru · 240 L/saat · Türkiye ürün etiketi 4 W · Ürün kodu 200-RE9500 · Barkod 6938104012954 · 8 × 17 × 9 cm (bağımsız ürün sayfası 3,1–4 W; Malawi İzmir 5 W yayımladığı için 5 W otomatik değerlendirmeye alınmaz)",ratedFlowLph:240,powerW:4,adjustableFlow:true,sourceUrl:regentAirPumpTableSource,additionalSourceUrls:["https://atakanpetshop.com/regent-9500-cift-cikisli-hava-motoru-4w","https://www.akwa.co.za/product/regent-9500-double-flow-control-240-l-h/","https://malawiizmir.com/regent-9500-hava-motoru"],verifiedAt:"2026-09-23"},
];
regentEquipment.push({id:"regent-calm-rc-006",category:"air_pump",brand:"Regent",model:"Calm RC-006",specifications:"Çift çıkışlı hava motoru · 180 L/saat · 3 W · 200 litreye kadar",ratedFlowLph:180,powerW:3,recommendedMaxL:200,adjustableFlow:true,sourceUrl:"https://rozetka.com.ua/kwzone_6938104010394/p16905500/",verifiedAt:"2026-08-18"});

const sharkEquipment:EquipmentProfile[]=[
  ["Shark Pro 500",530,4],["Shark Pro 700",720,7],["Shark Pro 900",910,10],
].map(([model,ratedFlowLph,powerW])=>({id:`sicce-${String(model).toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"filter",brand:"Shark (Sicce)",model:String(model),specifications:`Ayarlanabilir modüler iç filtre · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),adjustableFlow:true,sourceUrl:"https://us.sicce.com/en/products/filters/shark-pro.html",verifiedAt}));
sharkEquipment.push(
  ...([["Shark ADV 400",400,6.5],["Shark ADV 600",600,8.2],["Shark ADV 800",800,8.6]] as const).map(([model,ratedFlowLph,powerW])=>({
    id:`sicce-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"filter" as const,brand:"Shark (Sicce)",model,
    specifications:`Manyetik hızlı bağlantılı, ayarlanabilir modüler iç filtre · ${ratedFlowLph} L/saat · ${powerW} W`,
    ratedFlowLph,powerW,adjustableFlow:true,sourceUrl:"https://www.sicce.com/en/products/filters/shark-adv-internal.html",verifiedAt:"2026-08-24",
  })),
  {id:"sicce-shark-pro-nano-250",category:"filter",brand:"Shark (Sicce)",model:"Shark PRO NANO 250",specifications:"Dikey/yatay kullanılabilen ayarlanabilir nano iç filtre · 250 L/saat · 3,5 W · 40–60 L",ratedFlowLph:250,powerW:3.5,recommendedMinL:40,recommendedMaxL:60,adjustableFlow:true,sourceUrl:"https://us.sicce.com/media/wysiwyg/ISTRUZIONI/80N821-A_-_SHARK_PRO_NANO_istruzioni_PRINT.pdf",verifiedAt:"2026-08-24"},
  {id:"sicce-shark-pro-nano-320",category:"filter",brand:"Shark (Sicce)",model:"Shark PRO NANO 320",specifications:"Dikey/yatay kullanılabilen ayarlanabilir nano iç filtre · 320 L/saat · 4 W · 60–100 L",ratedFlowLph:320,powerW:4,recommendedMinL:60,recommendedMaxL:100,adjustableFlow:true,sourceUrl:"https://us.sicce.com/media/wysiwyg/ISTRUZIONI/80N821-A_-_SHARK_PRO_NANO_istruzioni_PRINT.pdf",verifiedAt:"2026-08-24"},
);

const armaturkSource="https://www.armaturk.com.tr/tatli-su-armaturleri-81/";
const armaturkEquipment:EquipmentProfile[]=[
  {model:"Nano Türk",lengthCm:20,series:"Nano"},
  {model:"Plant Nano20",lengthCm:20,series:"Plant Nano"},
  {model:"Plant Nano25",lengthCm:25,series:"Plant Nano"},
  ...[30,40,50,60,70,80,90,100].map(lengthCm=>({model:`Eko ${lengthCm} cm`,lengthCm,series:"Eko"})),
  ...[["1030L",30],["1040L",40],["1050L",50],["1060L",60],["1070L",70],["1080L",80],["1090L",90],["1100L",100],["1200L",120],["1300L",130],["1500L",150]].map(([model,lengthCm])=>({model:String(model),lengthCm:Number(lengthCm),series:"L"})),
  ...[["1030H",30],["2040H",40],["2050H",50],["2060H",60],["2070H",70],["2080H",80],["2090H",90],["2100H",100],["2200H",120],["2300H",130],["2500H",150]].map(([model,lengthCm])=>({model:String(model),lengthCm:Number(lengthCm),series:"H"})),
  ...[40,60,100].map(lengthCm=>({model:`Premium ${lengthCm} cm`,lengthCm,series:"Premium"})),
  {model:"Fanus ve Beta Kabı Aydınlatma Seti",lengthCm:0,series:"Nano"},
].map(({model,lengthCm,series})=>({
  id:`armaturk-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"lighting" as const,brand:"Armatürk",model,
  specifications:lengthCm?`${series} serisi akvaryum LED armatürü · ${lengthCm} cm gövde`:`${series} sınıfı fanus ve beta kabı LED aydınlatma seti`,
  ...(lengthCm?{recommendedTankLengthCm:[lengthCm,lengthCm+14] as [number,number]}:{}),sourceUrl:armaturkSource,verifiedAt:"2026-08-24",
}));

armaturkEquipment.push(
  {
    id:"armaturk-2040t",category:"lighting",brand:"Armatürk",model:"2040T Tuzlu Su 40 cm",
    specifications:"Tuzlu su ve LPS mercanlar için LED armatür · 48 W · 13.000 K · 5.400 lm · 450–490 nm · 40 cm gövde",
    powerW:48,recommendedTankLengthCm:[39,54],
    sourceUrl:"https://www.armaturk.com.tr/armaturk-40cm-tuzlu-su-armaturu-P1571",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-2060t",category:"lighting",brand:"Armatürk",model:"2060T Tuzlu Su 60 cm",
    specifications:"Tuzlu su ve LPS mercanlar için LED armatür · 72 W · 13.000 K · 10.000 lm · 450–490 nm · teknik ölçü bloğunda 60 cm gövde; açıklamadaki tek bir cümlede 50 cm yazım farkı var",
    powerW:72,recommendedTankLengthCm:[59,74],
    sourceUrl:"https://www.armaturk.com.tr/armaturk-60cm-tuzlu-su-armaturu-2060t-P1572",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-2070t",category:"lighting",brand:"Armatürk",model:"2070T Tuzlu Su 70 cm",
    specifications:"Tuzlu su ve LPS mercanlar için LED armatür · 84 W · 13.000 K · 12.000 lm · 450–490 nm · 70 cm gövde",
    powerW:84,recommendedTankLengthCm:[69,84],
    sourceUrl:"https://www.armaturk.com.tr/armaturk-70-cm-tuzlu-su-armaturu-2070t-P1573",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-2080t",category:"lighting",brand:"Armatürk",model:"2080T Tuzlu Su 80 cm",
    specifications:"Tuzlu su LED armatürü · resmî ürün başlığı 2080T, açıklama gövdesinde 2080H yazım çelişkisi var; teknik değerler otomatik uygunluk hesabına aktarılmadı",
    sourceUrl:"https://www.armaturk.com.tr/armaturk-80-cm-tuzlu-su-armaturu-2080t-P1575",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-cooling-fan-1",category:"other",brand:"Armatürk",model:"1'li Akvaryum Soğutucu Fan",
    specifications:"Otomatik dijital termostat · 1 fan · 0–30 °C ayar · 180° hareket · 10 mm'ye kadar cam · 13 × 13 × 4 cm",
    recommendedMaxL:50,sourceUrl:"https://www.armaturk.com.tr/1l-fanli-akvaryum-sogutucu-1li-fan-P477",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-cooling-fan-2",category:"other",brand:"Armatürk",model:"2'li Akvaryum Soğutucu Fan",
    specifications:"Otomatik dijital termostat · 2 fan · 0–30 °C ayar · 180° hareket · 13 mm'ye kadar cam · 24 × 14 × 3 cm",
    recommendedMaxL:120,sourceUrl:"https://www.armaturk.com.tr/2li-akvaryum-sogutucu-fan-2li-fan-P231",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-cooling-fan-3",category:"other",brand:"Armatürk",model:"3'lü Akvaryum Soğutucu Fan",
    specifications:"Otomatik dijital termostat · 3 fan · 0–30 °C ayar · 180° hareket · 13 mm'ye kadar cam · 32 × 14 × 3 cm",
    recommendedMinL:150,recommendedMaxL:250,sourceUrl:"https://www.armaturk.com.tr/3-lu-akvaryum-sogutucu-fan-3-lu-fan-P229",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-cooling-fan-4",category:"other",brand:"Armatürk",model:"4'lü Akvaryum Soğutucu Fan",
    specifications:"Otomatik dijital termostat · 4 fan · 12 V DC · 0–30 °C ayar · NTC10K sensör · 40 × 13 × 4 cm",
    recommendedMaxL:350,sourceUrl:"https://www.armaturk.com.tr/4-lu-akvaryum-sogutucu-fan-4-lu-fan-P230",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-spare-light-foot",category:"other",brand:"Armatürk",model:"Armatür Yedek Ayak",
    specifications:"Armatürk armatürleri için 6 mm pleksi yedek ayak · 10 cm yükseklik · 20 cm uzunluk",
    sourceUrl:"https://www.armaturk.com.tr/armaturk-yedek-ayak-armatur-ayak-P298",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-pipe-holder",category:"other",brand:"Armatürk",model:"Pipe Holder Dış Filtre Boru Tutucu",
    specifications:"İkili takım · 6 mm ve 18 mm dış çaptaki borular için",
    sourceUrl:"https://www.armaturk.com.tr/pipe-holder-dis-filtre-boru-tutucu-P1576",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-canister-suction-cup-12-16",category:"other",brand:"Armatürk",model:"12/16 mm Kelepçeli Dış Filtre Vantuzu",
    specifications:"12/16 mm dış filtre hortumu için kelepçeli vantuz",
    sourceUrl:"https://www.armaturk.com.tr/12-16-mm-kelepceli-dis-filtre-vantuzu-P1577",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-canister-hose-12-16",category:"other",brand:"Armatürk",model:"Dış Filtre Hortumu 12×16 mm / 1 m",
    specifications:"12×16 mm dış filtre hortumu · 1 metre",
    sourceUrl:"https://www.armaturk.com.tr/dis-filtre-hortumu-12x16mm-1-metre-1564-P1564",verifiedAt:"2026-08-27",
  },
  {
    id:"armaturk-canister-hose-16-22",category:"other",brand:"Armatürk",model:"Dış Filtre Hortumu 16×22 mm / 1 m",
    specifications:"16×22 mm dış filtre hortumu · 1 metre",
    sourceUrl:"https://www.armaturk.com.tr/dis-filtre-hortumu-16x22-mm-1-metre-1565-P1565",verifiedAt:"2026-08-27",
  },
);

const mecEquipment:EquipmentProfile[]=[
  {id:"mec-heater-suction-cup",category:"other",brand:"Meç",model:"İsıtıcı Vantuzu",specifications:"İsıtıcı sabitleme vantuzu · 5'li paket · 3 cm çap"},
  {id:"mec-heater-suction-cup-black",category:"other",brand:"Meç",model:"Siyah Isıtıcı Vantuzu",specifications:"Siyah ısıtıcı sabitleme vantuzu · tekli"},
  {id:"mec-airline-t-splitter",category:"other",brand:"Meç",model:"Hava Hortumu T Dağıtıcı",specifications:"Hava hortumu T bağlantısı · 10'lu paket"},
  {id:"mec-airline-valve",category:"other",brand:"Meç",model:"Hava Hortumu Musluğu",specifications:"Hava hortumu akış vanası · 10'lu paket"},
  {id:"mec-airline-suction-cup",category:"other",brand:"Meç",model:"Hava Hortumu Vantuzu",specifications:"Hava hortumu sabitleme vantuzu · 10'lu paket"},
  {id:"mec-brine-shrimp-net",category:"other",brand:"Meç",model:"Artemia Süzgeci 9 cm",specifications:"Artemia çıkartma süzgeci/kepçesi"},
].map((item):EquipmentProfile=>({...item,category:"other",sourceUrl:"https://atakanpetshop.com/mec",verifiedAt}));

const mecAirDrivenFilters:EquipmentProfile[]=[
  {id:"mec-pipo-5",model:"Pipo 5",specifications:"Küçük boy sünger pipo filtre · yaklaşık 9 × 16 cm",sourceUrl:"https://cukurovapet.com.tr/urun/mec-akvaryum-pi%CC%87po-fi%CC%87ltre-kucuk-boy-5-3015"},
  {id:"mec-pipo-10",model:"Pipo 10",specifications:"Orta boy sünger pipo filtre",sourceUrl:"https://emirakvaryum.com/index.php?path=109&route=product%2Fcategory"},
  {id:"mec-pipo-15",model:"Pipo 15",specifications:"Büyük boy sünger pipo filtre",sourceUrl:"https://emirakvaryum.com/index.php?path=109&route=product%2Fcategory"},
  {id:"mec-hamburg-pipo",model:"Modüler Hamburg Pipo Filtre",specifications:"Modüler biyolojik Hamburg tipi sünger filtre · model kaynakta ve kabul edilen mağazalarda bulunamadı; doğrulanamadı",sourceUrl:"https://cukurovapet.com.tr/marka/mec"},
  {id:"mec-turbo-pipo",model:"Turbo Pipo Filtre",specifications:"Biyolojik sünger pipo filtre · 25 cm gövde",sourceUrl:"https://www.trendyol.com/mec/mec-turbo-pipo-filtre-nostaljik-p-802855493"},
  {id:"mec-f002",model:"F002 Tekli Pipo Filtre",specifications:"Tek süngerli biyolojik pipo filtre",sourceUrl:"https://www.cmticaret.com/filtreler-motorlar-ve-isiticilar/"},
  {id:"mec-f003",model:"F003 Çiftli Pipo Filtre",specifications:"Çift süngerli biyolojik pipo filtre",sourceUrl:"https://www.cmticaret.com/filtreler-motorlar-ve-isiticilar/"},
  {id:"mec-f008",model:"F008 Box Filtre",specifications:"Üretim ve yavru akvaryumları için kutu filtre",sourceUrl:"https://www.cmticaret.com/filtreler-motorlar-ve-isiticilar/"},
].map((item):EquipmentProfile=>({
  ...item,category:"filter",brand:"Meç",requiresAirPump:true,verifiedAt:"2026-08-18",
}));

const netleaPumpSource="https://atakanpetshop.com/netlea";
const netleaPumps:EquipmentProfile[]=[
  {id:"netlea-s1500",category:"other",brand:"Netlea",model:"S1500",specifications:"20 kademeli ayarlanabilir DC kafa motoru · 420–1500 L/saat · 12 W · 1,4–3,5 m basma yüksekliği",ratedFlowLph:1500,powerW:12,adjustableFlow:true,sourceUrl:"https://aquazonefish.vn/products/may-bom-nuoc-netlea-cao-cap",verifiedAt:"2026-08-25"},
  {id:"netlea-s3000",category:"other",brand:"Netlea",model:"S3000",specifications:"20 kademeli ayarlanabilir DC kafa motoru · 820–3000 L/saat · 20 W · 1,9–3,8 m basma yüksekliği",ratedFlowLph:3000,powerW:20,adjustableFlow:true,sourceUrl:"https://aquazonefish.vn/products/may-bom-nuoc-netlea-cao-cap",verifiedAt:"2026-08-25"},
  {id:"netlea-s4000",category:"other",brand:"Netlea",model:"S4000",specifications:"20 kademeli ayarlanabilir DC kafa motoru · 1650–4000 L/saat · 25 W · 2,2–4,5 m basma yüksekliği",ratedFlowLph:4000,powerW:25,adjustableFlow:true,sourceUrl:"https://aquazonefish.vn/products/may-bom-nuoc-netlea-cao-cap",verifiedAt:"2026-08-25"},
  {id:"netlea-s1500-c",category:"other",brand:"Netlea",model:"C1500",specifications:"Ayarlanabilir DC kafa motoru · 600–1500 L/saat · 2–12 W · 1,4–3,5 m basma yüksekliği",ratedFlowLph:1500,powerW:12,adjustableFlow:true,sourceUrl:"https://aquazonefish.vn/products/may-bom-nuoc-netlea-cao-cap",verifiedAt:"2026-08-25"},
  {id:"netlea-c4000",category:"other",brand:"Netlea",model:"C4000",specifications:"Altı kademeli ayarlanabilir DC kafa motoru · 4000 L/saat · 3–25 W · 4 m basma yüksekliği",ratedFlowLph:4000,powerW:25,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/netlea-c4000-debi-ayarli-kafa-motoru-25w-4000lh-4-metre-6949625020212",verifiedAt},
  {id:"netlea-c5000",category:"other",brand:"Netlea",model:"C5000",specifications:"Ayarlanabilir DC kafa motoru · 5000 L/saat · 35 W · 4,5 m basma yüksekliği",ratedFlowLph:5000,powerW:35,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/netlea-c5000-debi-ayarli-kafa-motoru-35w-5000lh-45-metre-6949625020229",verifiedAt},
  {id:"netlea-c6000",category:"other",brand:"Netlea",model:"C6000",specifications:"Ayarlanabilir DC kafa motoru · 6000 L/saat · 40 W · 5 m basma yüksekliği",ratedFlowLph:6000,powerW:40,adjustableFlow:true,sourceUrl:netleaPumpSource,verifiedAt},
  {id:"netlea-c7000",category:"other",brand:"Netlea",model:"C7000",specifications:"Ayarlanabilir DC kafa motoru · 7000 L/saat · 50 W · 5 m · 1400 litreye kadar",ratedFlowLph:7000,powerW:50,recommendedMaxL:1400,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/netlea-c7000-dc-debi-ayarli-kafa-motoru-50w-7000ls-5m",verifiedAt},
  {id:"netlea-sg2500",category:"other",brand:"Netlea",model:"SG2500",specifications:"Bluetooth kontrollü DC kafa motoru · 2500 L/saat · 22 W · 3,8 m basma yüksekliği",ratedFlowLph:2500,powerW:22,adjustableFlow:true,sourceUrl:netleaPumpSource,verifiedAt},
  {id:"netlea-sg5000",category:"other",brand:"Netlea",model:"SG5000",specifications:"Bluetooth kontrollü DC kafa motoru · 5000 L/saat · 35 W · 4,5 m basma yüksekliği",ratedFlowLph:5000,powerW:35,adjustableFlow:true,sourceUrl:netleaPumpSource,verifiedAt},
  {id:"netlea-s5500",category:"other",brand:"Netlea",model:"S5500",specifications:"20 kademeli ayarlanabilir DC kafa motoru · 2200–5500 L/saat · 35 W · 2,4–4,6 m basma yüksekliği",ratedFlowLph:5500,powerW:35,adjustableFlow:true,sourceUrl:"https://aquazonefish.vn/products/may-bom-nuoc-netlea-cao-cap",verifiedAt:"2026-08-25"},
];

const netleaFilters:EquipmentProfile[]=[
  {id:"netlea-no1-dc-canister",category:"filter",brand:"Netlea",model:"No.1 DC Canister Filter",specifications:"Ayarlanabilir DC dış filtre · 980 L/saat azami debi",ratedFlowLph:980,adjustableFlow:true,sourceUrl:"https://topickaquarium.com/collections/filterations/products/netlea-external-canister-filter-dc-pump",verifiedAt:"2026-08-25"},
  {id:"netlea-no2-dc-canister",category:"filter",brand:"Netlea",model:"No.2 DC Canister Filter",specifications:"Ayarlanabilir DC dış filtre · 1500 L/saat azami debi",ratedFlowLph:1500,adjustableFlow:true,sourceUrl:"https://topickaquarium.com/collections/filterations/products/netlea-external-canister-filter-dc-pump",verifiedAt:"2026-08-25"},
  {id:"netlea-no2v-dc-canister",category:"filter",brand:"Netlea",model:"No.2V DC Canister Filter",specifications:"10 kademeli ayarlanabilir DC dış filtre · 500–1500 L/saat · 3,5–28 W · 9 L filtre malzemesi · 60–300 L",ratedFlowLph:1500,powerW:28,recommendedMinL:60,recommendedMaxL:300,recommendedTankLengthCm:[60,120],adjustableFlow:true,sourceUrl:"https://www.aquazones.in/netlea-external-filter-no-2v/",verifiedAt:"2026-08-25"},
  {id:"netlea-aquatic-time-no1-canister",category:"filter",brand:"Netlea",model:"Aquatic Time No.1 Variable Canister Filter",specifications:"Ayarlanabilir dış filtre · 400–960 L/saat · 14 W · 4 L filtre malzemesi hacmi",ratedFlowLph:960,powerW:14,adjustableFlow:true,sourceUrl:"https://www.smzdm.com/p/138819390/",verifiedAt:"2026-08-25"},
  {id:"netlea-2fl-complete",category:"filter",brand:"Netlea",model:"2F-L Complete",specifications:"Dış filtre sistemi · 1100 L/saat",ratedFlowLph:1100,sourceUrl:"https://jafaraquatics.com/Product/Details/2179",verifiedAt:"2026-08-25"},
  {id:"netlea-no2s-hang-on",category:"filter",brand:"Netlea",model:"No.2S Hang-on Back Filter",specifications:"Debi ayarlı askı filtre · yüzey emici ve CO₂ girişi · 600 L/saat · 7 W · 25–60 cm akvaryum",ratedFlowLph:600,powerW:7,recommendedTankLengthCm:[25,60],adjustableFlow:true,sourceUrl:"https://www.aquazones.in/netlea-hang-on-back-no-2s/",verifiedAt:"2026-08-25"},
  {id:"netlea-g1-prefilter",category:"filter",brand:"Netlea",model:"G1 Prefilter",specifications:"Pompasız pasif ön filtre · 3,8 L hazne · 80.042 mm² filtre yüzeyi · 16 mm bağlantı",passiveComponent:true,capacityDataNote:"Pasif ön filtre kendi pompasına sahip değildir; ana filtrenin debisi ayrıca değerlendirilir ve otomatik filtrasyon hesabına tek başına katılmaz.",sourceUrl:"https://aquarockscolorado.com/products/netlea-prefilter",verifiedAt:"2026-08-25"},
  {id:"netlea-g2-prefilter",category:"filter",brand:"Netlea",model:"G2 Prefilter",specifications:"Pompasız pasif ön filtre · 6,9 L hazne · 171.449 mm² filtre yüzeyi · 22 mm bağlantı",passiveComponent:true,capacityDataNote:"Pasif ön filtre kendi pompasına sahip değildir; ana filtrenin debisi ayrıca değerlendirilir ve otomatik filtrasyon hesabına tek başına katılmaz.",sourceUrl:"https://aquarockscolorado.com/products/netlea-prefilter",verifiedAt:"2026-08-25"},
];

const netleaAirPumpSource="https://aquazonefish.vn/products/may-sui-oxy-sieu-em-cao-cap-2-voi-netlea";
const netleaAirPumpTableSource="https://shopee.co.th/Netlea-Air-Pump-NO.2B-NO.3B-NO.4B-i.826328.26858731364";
const netleaAirPumpFamilySource="https://www.sxi.com.tw/product/%E5%B0%BC%E7%89%B9%E5%88%A9Netle%E7%A9%BA%E6%B0%A3%E6%B3%B5%E6%97%97%E8%89%A6%E7%B4%9A";
const netleaCurrentEquipment:EquipmentProfile[]=[
  {id:"netlea-v1500",category:"other",brand:"Netlea",model:"V1500",specifications:"Değişken hızlı, sessiz DC su/kafa motoru · su içinde veya dışında kullanılabilir",adjustableFlow:true,sourceUrl:"https://www.sxi.com.tw/product/%E5%B0%BC%E7%89%B9%E5%88%A9Netlea%E6%B0%B4%E9%99%B8%E9%A6%AC%E9%81%94",verifiedAt:"2026-08-27"},
  {id:"netlea-v3000",category:"other",brand:"Netlea",model:"V3000",specifications:"Değişken hızlı, sessiz DC su/kafa motoru · su içinde veya dışında kullanılabilir",adjustableFlow:true,sourceUrl:"https://www.sxi.com.tw/product/%E5%B0%BC%E7%89%B9%E5%88%A9Netlea%E6%B0%B4%E9%99%B8%E9%A6%AC%E9%81%94",verifiedAt:"2026-08-27"},
  {id:"netlea-v4000",category:"other",brand:"Netlea",model:"V4000",specifications:"Değişken hızlı, sessiz DC su/kafa motoru · su içinde veya dışında kullanılabilir",adjustableFlow:true,sourceUrl:"https://www.sxi.com.tw/product/%E5%B0%BC%E7%89%B9%E5%88%A9Netlea%E6%B0%B4%E9%99%B8%E9%A6%AC%E9%81%94",verifiedAt:"2026-08-27"},
  {id:"netlea-c2500s",category:"other",brand:"Netlea",model:"C2500S",specifications:"Değişken hızlı, sessiz DC su/kafa motoru · su içinde veya dışında kullanılabilir",adjustableFlow:true,sourceUrl:"https://www.sxi.com.tw/product/%E5%B0%BC%E7%89%B9%E5%88%A9Netlea%E6%B0%B4%E9%99%B8%E9%A6%AC%E9%81%94",verifiedAt:"2026-08-27"},
  {id:"netlea-c5000s",category:"other",brand:"Netlea",model:"C5000S",specifications:"Değişken hızlı, sessiz DC su/kafa motoru · su içinde veya dışında kullanılabilir",adjustableFlow:true,sourceUrl:"https://www.sxi.com.tw/product/%E5%B0%BC%E7%89%B9%E5%88%A9Netlea%E6%B0%B4%E9%99%B8%E9%A6%AC%E9%81%94",verifiedAt:"2026-08-27"},
  {id:"netlea-c9000s",category:"other",brand:"Netlea",model:"C9000S",specifications:"Değişken hızlı, sessiz DC su/kafa motoru · su içinde veya dışında kullanılabilir",adjustableFlow:true,sourceUrl:"https://www.sxi.com.tw/product/%E5%B0%BC%E7%89%B9%E5%88%A9Netlea%E6%B0%B4%E9%99%B8%E9%A6%AC%E9%81%94",verifiedAt:"2026-08-27"},
  {id:"netlea-no2b-air-pump",category:"air_pump",brand:"Netlea",model:"No.2B Bluetooth Air Pump",specifications:"Bluetooth ve uygulama kontrollü, Type-C şarjlı hava motoru · 10 L/dakika (600 L/saat) · azami giriş 6,5 W · 2 çıkış · 0,020 MPa · 3550 mAh / 17,75 Wh batarya",ratedFlowLph:600,powerW:6.5,adjustableFlow:true,sourceUrl:netleaAirPumpSource,additionalSourceUrls:[netleaAirPumpTableSource,netleaAirPumpFamilySource],verifiedAt:"2026-08-29"},
  {id:"netlea-no3b-air-pump",category:"air_pump",brand:"Netlea",model:"No.3B Bluetooth Air Pump",specifications:"Bluetooth ve uygulama kontrollü, Type-C şarjlı hava motoru · 12 L/dakika (720 L/saat) · azami giriş 9,5 W · 2 çıkış · 0,024 MPa · 9750 mAh / 48,75 Wh batarya",ratedFlowLph:720,powerW:9.5,adjustableFlow:true,sourceUrl:netleaAirPumpSource,additionalSourceUrls:[netleaAirPumpTableSource,netleaAirPumpFamilySource],verifiedAt:"2026-08-29"},
  {id:"netlea-no4b-q2-air-pump",category:"air_pump",brand:"Netlea",model:"No.4B Q2/4 Bluetooth Air Pump",specifications:"Bluetooth ve uygulama kontrollü, Type-C şarjlı hava motoru · 16 L/dakika (960 L/saat) · azami giriş 9,5 W · 2 çıkış · 0,027 MPa · 14600 mAh / 73 Wh batarya",ratedFlowLph:960,powerW:9.5,adjustableFlow:true,sourceUrl:netleaAirPumpTableSource,additionalSourceUrls:[netleaAirPumpFamilySource],verifiedAt:"2026-08-29"},
  {id:"netlea-no4b-q9-air-pump",category:"air_pump",brand:"Netlea",model:"No.4B Q9/4 Bluetooth Air Pump",specifications:"Bluetooth ve uygulama kontrollü, Type-C şarjlı hava motoru · 14 L/dakika (840 L/saat) · azami giriş 9,5 W · 2 çıkış · 0,022 MPa · 14600 mAh / 73 Wh batarya",ratedFlowLph:840,powerW:9.5,adjustableFlow:true,sourceUrl:netleaAirPumpTableSource,additionalSourceUrls:[netleaAirPumpFamilySource],verifiedAt:"2026-08-29"},
  {id:"netlea-no1-sf",category:"filter",brand:"Netlea",model:"No.1 SF Stainless Canister Filter",specifications:"Pozitif basınçlı paslanmaz dış filtre · 5 L hazne · ayarlanabilir 105–290 US gal/saat (yaklaşık 397–1098 L/saat) · 15 W",ratedFlowLph:1098,powerW:15,adjustableFlow:true,sourceUrl:"https://www.aquaelva.com/product/netlea-stainless-steel-canister-filter/",verifiedAt:"2026-08-27"},
  {id:"netlea-no2-sf",category:"filter",brand:"Netlea",model:"No.2 SF Stainless Canister Filter",specifications:"Pozitif basınçlı paslanmaz dış filtre · 5 L hazne · ayarlanabilir 145–396 US gal/saat (yaklaşık 549–1499 L/saat) · 28 W",ratedFlowLph:1499,powerW:28,adjustableFlow:true,sourceUrl:"https://www.aquaelva.com/product/netlea-stainless-steel-canister-filter/",verifiedAt:"2026-08-27"},
  {id:"netlea-no3-sf",category:"filter",brand:"Netlea",model:"No.3 SF Stainless Canister Filter",specifications:"Pozitif basınçlı paslanmaz dış filtre · ayarlanabilir 211–713 US gal/saat (yaklaşık 799–2699 L/saat) · 35 W",ratedFlowLph:2699,powerW:35,adjustableFlow:true,sourceUrl:"https://www.aquaelva.com/product/netlea-stainless-steel-canister-filter/",verifiedAt:"2026-08-27"},
  {id:"netlea-no4-sf",category:"filter",brand:"Netlea",model:"No.4 SF Stainless Canister Filter",specifications:"Pozitif basınçlı paslanmaz dış filtre · ayarlanabilir 211–834 US gal/saat (yaklaşık 799–3157 L/saat) · 40 W",ratedFlowLph:3157,powerW:40,adjustableFlow:true,sourceUrl:"https://www.aquaelva.com/product/netlea-stainless-steel-canister-filter/",verifiedAt:"2026-08-27"},
  {id:"netlea-flower-prefilter",category:"filter",brand:"Netlea",model:"Flower Cartridge Prefilter 16/22",specifications:"Şeffaf gövdeli, 16/22 mm bağlantılı, değiştirilebilir filtre pamuklu pasif ön filtre",passiveComponent:true,capacityDataNote:"Pasif ön filtre kendi pompasına sahip değildir; ana filtrenin debisi ayrıca değerlendirilir ve otomatik filtrasyon hesabına tek başına katılmaz.",sourceUrl:"https://www.sxi.com.tw/product/%E5%B0%BC%E7%89%B9%E5%88%A9Netlea%E5%89%8D%E7%BD%AE%E8%8F%8A%E8%8A%B1%E6%A1%B6",verifiedAt:"2026-08-27"},
  {id:"netlea-l-single-arm-stand",category:"other",brand:"Netlea",model:"L-Type Single-Arm Light Stand",specifications:"Netlea aydınlatmaları için L tipi tek kollu montaj ayağı",sourceUrl:"https://www.netlea.com/cpzx-szyp.html",verifiedAt:"2026-08-27"},
  {id:"netlea-light-panel-connector",category:"other",brand:"Netlea",model:"Light Panel Connector",specifications:"Uyumlu Netlea aydınlatma panellerini birleştirme aksesuarı",sourceUrl:"https://www.netlea.com/cpzx-szyp.html",verifiedAt:"2026-08-27"},
  {id:"netlea-light-panel-stand",category:"other",brand:"Netlea",model:"Dedicated Light Panel Stand",specifications:"Netlea ışık panelleri için özel montaj standı",sourceUrl:"https://www.netlea.com/cpzx-szyp.html",verifiedAt:"2026-08-27"},
];

const soboSource="https://atakanpetshop.com/sobo";
const soboExpressSource="https://www.akvaryumexpress.com/sobo/sayfa/3?sort=isimaz";
const soboExpressFilterSource="https://www.akvaryumexpress.com/akvaryum-filtreleri/sayfa/10";
const soboExpressHangOnSource="https://www.akvaryumexpress.com/askili-selale-filtre";
const soboExpandedEquipment:EquipmentProfile[]=[
  {id:"sobo-wp-190f-uv",category:"filter",brand:"Sobo",model:"WP-190F UV",specifications:"UV lambalı iç filtre · 500 L/saat · 12 W",ratedFlowLph:500,powerW:12,sourceUrl:"https://atakanpetshop.com/sobo-190f-uv-lambali-ic-filtre-12w-500l-s-beyaz",verifiedAt:"2026-10-30"},
  {id:"sobo-909f-uv",category:"filter",brand:"Sobo",model:"909F UV",specifications:"UV lambalı dış filtre · 1800 L/saat · 9 W UV",ratedFlowLph:1800,integratedUvcW:9,sourceUrl:"https://atakanpetshop.com/sobo-909f-uv-lambali-dis-filtre-9w-1800ls",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-1300f",category:"filter",brand:"Sobo",model:"WP-1300F",specifications:"İç filtre · 600 L/saat · 10 W",ratedFlowLph:600,powerW:10,sourceUrl:"https://atakanpetshop.com/sobo-wp-1300f-ic-filtre-10w-600lh",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-1301f",category:"filter",brand:"Sobo",model:"WP-1301F",specifications:"İç filtre · 600 L/saat · 10 W",ratedFlowLph:600,powerW:10,sourceUrl:"https://atakanpetshop.com/sobo-wp-1301f-ic-filtre-10w-600lh",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-310f",category:"filter",brand:"Sobo",model:"WP-310F",specifications:"İç filtre · 300 L/saat · 3 W",ratedFlowLph:300,powerW:3,sourceUrl:"https://atakanpetshop.com/sobo-wp-310f-ic-filtre-3w-300lh",verifiedAt:"2026-10-30"},
  {id:"sobo-aq-500f",category:"filter",brand:"Sobo",model:"AQ-500F",specifications:"Kompakt iç filtre · 500 L/saat · 6 W · 60 cm ve altı akvaryumlar",ratedFlowLph:500,powerW:6,recommendedTankLengthCm:[20,60],sourceUrl:"https://www.karacaakvaryum.com/urun/sobo-aq-500f-ic-filtre/",verifiedAt:"2026-08-18"},
  {id:"sobo-wp-950f",category:"filter",brand:"Sobo",model:"WP-950F",specifications:"İç filtre · 500 L/saat · 6 W",ratedFlowLph:500,powerW:6,sourceUrl:"https://www.amigospet.com.tr/gallery/AM%C4%B0GOS%20KATALOG22.pdf",verifiedAt:"2026-08-18"},
  {id:"sobo-wp-1000f",category:"filter",brand:"Sobo",model:"WP-1000F",specifications:"İç filtre · 650 L/saat · 15 W · 200 litreye kadar",ratedFlowLph:650,powerW:15,recommendedMaxL:200,sourceUrl:"https://www.sobo.com.tr/sobo-akvaryum-ic-filtre-wp-1000f",verifiedAt:"2026-08-18"},
  {id:"sobo-wp-4001",category:"filter",brand:"Sobo",model:"WP-4001",specifications:"İç filtre · 30 W · 200 litreye kadar · Türkiye distribütörü debiyi saat birimi olmadan yazdığı için debi kullanılmaz",powerW:30,recommendedMaxL:200,sourceUrl:"https://www.sobo.com.tr/sobo-akvaryum-ic-filtre-wp-4001",additionalSourceUrls:["https://www.amigospet.com.tr/gallery/AM%C4%B0GOS%20KATALOG22.pdf"],verifiedAt:"2026-11-12"},
  {id:"sobo-wp-6001",category:"filter",brand:"Sobo",model:"WP-6001",specifications:"Sessiz iç filtre · 2800 L/saat · 40 W · 380 litreye kadar",ratedFlowLph:2800,powerW:40,recommendedMaxL:380,sourceUrl:"https://www.sobo.com.tr/sobo-akvaryum-ic-filtre-wp-6001",verifiedAt:"2026-08-18"},
  {id:"sobo-wp-280f",category:"filter",brand:"Sobo",model:"WP-280F",specifications:"Şelale aparatlı kompakt iç filtre · 500 L/saat · 5 W",ratedFlowLph:500,powerW:5,sourceUrl:"https://www.sobo.com.tr/sobo-akvaryum-selale-aparatli-ic-filtre-wp-280f",verifiedAt:"2026-08-18"},
  {id:"sobo-aq-16h",category:"filter",brand:"Sobo",model:"AQ-16H",specifications:"Biyolojik medya hazneli askı şelale filtre · 400 L/saat · 4 W",ratedFlowLph:400,powerW:4,sourceUrl:"https://www.sobo.com.tr/selale-filtreler",verifiedAt:"2026-08-18"},
  {id:"sobo-aq-17h",category:"filter",brand:"Sobo",model:"AQ-17H",specifications:"Biyolojik medya hazneli askı şelale filtre · 500 L/saat · 6 W",ratedFlowLph:500,powerW:6,sourceUrl:"https://www.sobo.com.tr/selale-filtreler",verifiedAt:"2026-08-18"},
  {id:"sobo-aq-18h",category:"filter",brand:"Sobo",model:"AQ-18H",specifications:"Biyolojik medya hazneli askı şelale filtre · 500 L/saat · 6 W",ratedFlowLph:500,powerW:6,sourceUrl:"https://www.sobo.com.tr/selale-filtreler",verifiedAt:"2026-08-18"},
  {id:"sobo-motorized-sponge-350",category:"filter",brand:"Sobo",model:"Motorlu Pipo Filtre 350",specifications:"Motorlu biyolojik pipo filtre · 350 L/saat · 3 W · 70 litreye kadar",ratedFlowLph:350,powerW:3,recommendedMaxL:70,sourceUrl:"https://atakanpetshop.com/sobo-pompali-pipo-filtre-350lh-3w",verifiedAt},
  {id:"sobo-sf-2000",category:"other",brand:"Sobo",model:"SF-2000",specifications:"Debi kontrollü DC kafa/sump pompası · 1800 L/saat · 18 W · 3 m basma yüksekliği",ratedFlowLph:1800,powerW:18,adjustableFlow:true,sourceUrl:"https://atakanpetshop.com/sobo-debi-kontrollu-dc-pompa-18w-1800lh-3m",verifiedAt},
  {id:"sobo-wp-4000-pump",category:"other",brand:"Sobo",model:"WP-4000",specifications:"Sump motoru · 2000 L/saat · 40 W · 2 m basma yüksekliği",ratedFlowLph:2000,powerW:40,sourceUrl:"https://atakanpetshop.com/sobo-wp-4000-sump-motoru-40w-2000lh-2-m",additionalSourceUrls:["https://atakanpetshop.com/sobo"],verifiedAt:"2026-11-10"},
  {id:"sobo-wp-500d",category:"other",brand:"Sobo",model:"WP-500D",specifications:"Alttan emişli sump motoru · 4500 L/saat · 55 W",ratedFlowLph:4500,powerW:55,sourceUrl:soboSource,verifiedAt},
  {id:"sobo-wp-700d",category:"other",brand:"Sobo",model:"WP-700D",specifications:"Alttan emişli sump motoru · 5500 L/saat · 110 W",ratedFlowLph:5500,powerW:110,sourceUrl:soboSource,verifiedAt},
  {id:"sobo-wp-880f",category:"filter",brand:"Sobo",model:"WP-880F",specifications:"Tepe filtre · 650 L/saat · 15 W",ratedFlowLph:650,powerW:15,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-880-akvaryum-tepe-filtre-650-l-h-15-w",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-505c",category:"filter",brand:"Sobo",model:"WP-505C",specifications:"Köşe iç filtre · 500 L/saat · 5 W",ratedFlowLph:500,powerW:5,sourceUrl:"https://www.akvaryumexpress.com/sobo-kose-ic-filtre-500l-h-5w-wp-505c",verifiedAt:"2026-10-30"},
  {id:"sobo-fg-1202",category:"filter",brand:"Sobo",model:"FG-1202",specifications:"İç filtre · 880 L/saat · 12 W",ratedFlowLph:880,powerW:12,sourceUrl:"https://www.akvaryumexpress.com/sobo-fg-1202-ic-filtre-880-lt-h-12-w",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-909c",category:"filter",brand:"Sobo",model:"WP-909C",specifications:"Köşe iç filtre · 1600 L/saat · 28 W",ratedFlowLph:1600,powerW:28,sourceUrl:"https://www.akvaryumexpress.com/sobo-kose-ic-filtre-1600l-h-28w-wp-909c",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-300f",category:"filter",brand:"Sobo",model:"WP-300F",specifications:"Mini iç filtre · 2 W · 5–10 litre için · debi yayımlanmamış",powerW:2,recommendedMinL:5,recommendedMaxL:10,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-300f-akvaryum-mini-ic-filtre-2w",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-308h",category:"filter",brand:"Sobo",model:"WP-308H",specifications:"Askı şelale filtre · 580 L/saat · 5,8 W",ratedFlowLph:580,powerW:5.8,sourceUrl:"https://www.akvaryumexpress.com/sobo-selale-aski-filtre-58w-580-lt-saat-wp-308h",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-1108f",category:"filter",brand:"Sobo",model:"WP-1108F",specifications:"İç filtre · 700 L/saat · 8 W",ratedFlowLph:700,powerW:8,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-1108f-ic-filtre-700-lt-h-8-w",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-508h",category:"filter",brand:"Sobo",model:"WP-508H",specifications:"Askı şelale filtre · 680 L/saat · 6,8 W",ratedFlowLph:680,powerW:6.8,sourceUrl:"https://www.akvaryumexpress.com/sobo-selale-aski-filtre-68w-680-lt-saat-wp-508h",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-606h",category:"filter",brand:"Sobo",model:"WP-606H",specifications:"Askı şelale filtre · 500 L/saat · 10 W",ratedFlowLph:500,powerW:10,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-606h-midi-aski-filitre-500lt-h-10w",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-628h",category:"filter",brand:"Sobo",model:"WP-628H",specifications:"Askı şelale filtre · 400 L/saat · 6 W",ratedFlowLph:400,powerW:6,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-628h-askili-selale-filitre-400lt-h-6w",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-808c",category:"filter",brand:"Sobo",model:"WP-808C",specifications:"Köşe iç filtre · 800 L/saat · 15 W",ratedFlowLph:800,powerW:15,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-808c-kose-ic-filtre-800l-h-15w",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-707c",category:"filter",brand:"Sobo",model:"WP-707C",specifications:"Köşe iç filtre · 650 L/saat · 12 W",ratedFlowLph:650,powerW:12,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-707c-kose-ic-filtre-650l-h-12w",verifiedAt:"2026-10-30"},
  {id:"sobo-sf-350f",category:"filter",brand:"Sobo",model:"SF-350F",specifications:"Askı şelale filtre · 300 L/saat · 5 W",ratedFlowLph:300,powerW:5,sourceUrl:"https://www.akvaryumexpress.com/sobo-sf-350f-dis-filtre-300-lt-h-5-w-askili",verifiedAt:"2026-10-30"},
  {id:"sobo-sf-150f",category:"filter",brand:"Sobo",model:"SF-150F",specifications:"Askı şelale filtre · 260 L/saat · güç bilgisi satıcı sayfasında 4 W / 7,4 W olarak çelişkili yayımlanmış",ratedFlowLph:260,sourceUrl:"https://www.akvaryumexpress.com/sf-150f-sobo-aski-dis-filtre-74w-260l-h",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-618h",category:"filter",brand:"Sobo",model:"WP-618H",specifications:"Askı şelale filtre · 280 L/saat · 5 W",ratedFlowLph:280,powerW:5,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-618h-mini-askili-selale-filitre-280lt-h-5w",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-206h",category:"filter",brand:"Sobo",model:"WP-206H",specifications:"Askı şelale filtre · 250 L/saat · 3 W",ratedFlowLph:250,powerW:3,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-206h-mini-aski-filitre-250lt-h-3w",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-638h",category:"filter",brand:"Sobo",model:"WP-638H",specifications:"Askı şelale filtre · 500 L/saat · 6,8 W",ratedFlowLph:500,powerW:6.8,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-638h-askili-selale-filtre-500lt-h-68w",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-408h",category:"filter",brand:"Sobo",model:"WP-408H",specifications:"Askı şelale filtre · 600 L/saat · 6 W",ratedFlowLph:600,powerW:6,sourceUrl:"https://www.akvaryumexpress.com/sobo-selale-aski-filtre-6w-600-lt-saat-wp-408h",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-200d",category:"other",brand:"Sobo",model:"WP-200D",specifications:"Alttan emişli sump pompası · 1800 L/saat · 25 W",ratedFlowLph:1800,powerW:25,sourceUrl:soboExpressSource,verifiedAt:"2026-08-25"},
  {id:"sobo-wp-100d",category:"other",brand:"Sobo",model:"WP-100D",specifications:"Alttan emişli sump pompası · 560 L/saat · 7 W",ratedFlowLph:560,powerW:7,sourceUrl:soboExpressSource,verifiedAt:"2026-08-25"},
  {id:"sobo-pd-1",category:"other",brand:"Sobo",model:"PD-1",specifications:"DC kafa pompası · 200 L/saat · 1 W",ratedFlowLph:200,powerW:1,sourceUrl:soboExpressSource,verifiedAt:"2026-08-25"},
  {id:"sobo-pd-2",category:"other",brand:"Sobo",model:"PD-2",specifications:"DC kafa pompası · 200 L/saat · 1 W",ratedFlowLph:200,powerW:1,sourceUrl:soboExpressSource,verifiedAt:"2026-08-25"},
  {id:"sobo-pd-3",category:"other",brand:"Sobo",model:"PD-3",specifications:"DC kafa pompası · 200 L/saat · 1 W",ratedFlowLph:200,powerW:1,sourceUrl:soboExpressSource,verifiedAt:"2026-08-25"},
  {id:"sobo-aq-018",category:"other",brand:"Sobo",model:"AQ-018",specifications:"Kafa/sirkülasyon pompası · 600 L/saat · 8 W",ratedFlowLph:600,powerW:8,sourceUrl:soboExpressSource,verifiedAt:"2026-08-25"},
  {id:"sobo-aq-028",category:"other",brand:"Sobo",model:"AQ-028",specifications:"Kafa/sirkülasyon pompası · 800 L/saat · 10 W",ratedFlowLph:800,powerW:10,sourceUrl:soboExpressSource,verifiedAt:"2026-08-25"},
  {id:"sobo-aq-038",category:"other",brand:"Sobo",model:"AQ-038",specifications:"Kafa/sirkülasyon pompası · 1000 L/saat · 15 W",ratedFlowLph:1000,powerW:15,sourceUrl:soboExpressSource,verifiedAt:"2026-08-25"},
  {id:"sobo-wp-50m",category:"other",brand:"Sobo",model:"WP-50M",specifications:"Ayarlanabilir dalga motoru · 1000–3000 L/saat · 3 W",ratedFlowLph:3000,powerW:3,adjustableFlow:true,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-50m-dalga-motoru-3w-1000-3000-lt-h",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-3880f",category:"filter",brand:"Sobo",model:"WP-3880F",specifications:"Tepe filtre · 2500 L/saat · 40 W",ratedFlowLph:2500,powerW:40,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-3880f-tepe-filtre-40w-2500-lt-saat",verifiedAt:"2026-10-30"},
  {id:"sobo-wp-1105f",category:"filter",brand:"Sobo",model:"WP-1105F",specifications:"Şelale aparatlı iç filtre · 200 L/saat · 5 W · 30–40 litre",ratedFlowLph:200,powerW:5,recommendedMinL:30,recommendedMaxL:40,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-1105f-filtre-200-lt-h-5-w",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-377f",category:"filter",brand:"Sobo",model:"WP-377F",specifications:"Üç kademeli mekanik ve biyolojik iç filtre · 1500 L/saat · 20 W",ratedFlowLph:1500,powerW:20,sourceUrl:"https://www.cikletistpetshop.com/sobo-wp-377f-filtre-1500-lth-20-w-967",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-3200f",category:"filter",brand:"Sobo",model:"WP-3200F",specifications:"Mekanik ve biyolojik, oksijen çıkışlı iç filtre · 1200 L/saat · 25 W",ratedFlowLph:1200,powerW:25,sourceUrl:"https://www.sobo.com.tr/sobo-akvaryum-ic-filtre-wp-3200f",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-780f",category:"filter",brand:"Sobo",model:"WP-780F",specifications:"Mekanik ve biyolojik tepe filtre · 800 L/saat · 10 W",ratedFlowLph:800,powerW:10,sourceUrl:"https://www.akvaryumexpress.com/sobo-wp-780f-tepe-filtre-10w",verifiedAt:"2026-11-09"},
  {id:"sobo-wp-303h",category:"filter",brand:"Sobo",model:"WP-303H",specifications:"Ayarlanabilir, yüzey emişli askı şelale filtre · 280 L/saat · 5 W · 25–40 litre",ratedFlowLph:280,powerW:5,recommendedMinL:25,recommendedMaxL:40,adjustableFlow:true,sourceUrl:"https://manuals.plus/ae/4000786264971",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-607h",category:"filter",brand:"Sobo",model:"WP-607H",specifications:"Ayarlanabilir, yüzey emişli askı şelale filtre · 600 L/saat · 12 W",ratedFlowLph:600,powerW:12,adjustableFlow:true,sourceUrl:"https://manuals.plus/ae/4000786264971",verifiedAt:"2026-08-25"},
  {id:"sobo-sf-550f",category:"filter",brand:"Sobo",model:"SF-550F",specifications:"Üç litre filtre hacimli askı dış filtre · 500 L/saat · 7 W · 40–70 cm akvaryumlar",ratedFlowLph:500,powerW:7,recommendedTankLengthCm:[40,70],sourceUrl:"https://manuals.plus/ae/1005007865831973",verifiedAt:"2026-08-25"},
  {id:"sobo-fg-1204",category:"filter",brand:"Sobo",model:"FG-1204",specifications:"Dört filtre malzemeli, Venturi çıkışlı iç filtre · 880 L/saat · 12 W",ratedFlowLph:880,powerW:12,sourceUrl:"https://aquabornworld.com/product/filtro-interno-sumergible-sobo-fg-1204-880l-h-para-acuarios/",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-850f",category:"filter",brand:"Sobo",model:"WP-850F",specifications:"Kompakt iç filtre · 400 L/saat · 4 W",ratedFlowLph:400,powerW:4,sourceUrl:"https://aquarubi.com/sobo-wp-850f-ic-filtre",verifiedAt:"2026-08-25"},
  {id:"sobo-wp-330f",category:"filter",brand:"Sobo",model:"WP-330F",specifications:"Şelale aparatı ve sünger medyalı iç filtre · 600 L/saat · 12 W · 200 litreye kadar · 17 × 5 cm",ratedFlowLph:600,powerW:12,recommendedMaxL:200,sourceUrl:"https://www.sobo.com.tr/sobo-akvaryum-selale-aparatli-ic-filtre-wp-330f",verifiedAt:"2026-08-25"},
  {id:"sobo-sb-848",category:"air_pump",brand:"Sobo",model:"SB-848",specifications:"Ayarlanabilir çift çıkışlı hava motoru · 2 × 4,5 L/dakika (540 L/saat toplam) · 12 W",ratedFlowLph:540,powerW:12,adjustableFlow:true,sourceUrl:"https://www.sobo.com.tr/sobo-ultra-sessiz-ayarlanabilir-cift-cikisli-akvaryum-hava-motoru-sb-848",additionalSourceUrls:["https://manuals.plus/ae/1005007988043520"],verifiedAt:"2026-11-12"},
  {id:"sobo-sb-3330",category:"filter",brand:"Sobo",model:"SB-3330 Pipo Filtre",specifications:"Büyük boy biyolojik sünger/pipo filtre · hava motoruyla çalışır · 12 × 10 cm sünger · borusuz 14 cm, toplam 22 cm",requiresAirPump:true,sourceUrl:"https://www.akvaryumexpress.com/sobo-sb-3330-pipo-filtre-buyuk-boy",verifiedAt:"2026-08-25"},
  {id:"sobo-sb-8808",category:"air_pump",brand:"Sobo",model:"SB-8808",specifications:"Ayarlanabilir çift çıkışlı hava motoru · 2 × 6 L/dakika · toplam 720 L/saat · 10 W",ratedFlowLph:720,powerW:10,adjustableFlow:true,sourceUrl:"https://www.sobo.com.tr/sobo-ayarlanabilir-cift-cikisli-akvaryum-sessiz-hava-motoru-sb-8808",verifiedAt:"2026-11-09"},
  {id:"sobo-aq-7500",category:"other",brand:"Sobo",model:"AQ7500",specifications:"Kafa/sump motoru · 5000 L/saat · 100 W",ratedFlowLph:5000,powerW:100,sourceUrl:"https://www.akvaryumexpress.com/yeni-urunler/sayfa",verifiedAt:"2026-08-25"},
];

const sunsunHblSource="https://www.sunsun-china.com/product/aquarium-equipment/hang-on-filter/hbl-series-hang-on-filter.html";
const sunsunHangOnFilters:EquipmentProfile[]=[
  ["HBL-301",300,2],["HBL-501",400,5],["HBL-701",600,8],["HBL-302",350,3],["HBL-303",350,3],
  ["HBL-402",300,2],["HBL-403",400,5],["HBL-502",500,4],["HBL-702",800,7],
].map(([model,ratedFlowLph,powerW])=>({id:`sunsun-${String(model).toLowerCase()}`,category:"filter",brand:"SunSun",model:String(model),specifications:`Askı şelale filtre · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),sourceUrl:sunsunHblSource,verifiedAt}));

const sunsunHw700Source="https://www.sunsun-china.com/product/aquarium-equipment/out-side-filter/hw-series-out-side-filter.html";
const sunsunHw700Filters:EquipmentProfile[]=[
  ["HW-702A",1000,24,0],["HW-702B",1000,24,9],["HW-703A",1400,30,0],
  ["HW-703B",1400,30,9],["HW-704A",2000,45,0],["HW-704B",2000,45,9],
].map(([model,ratedFlowLph,powerW,uvW])=>({id:`sunsun-${String(model).toLowerCase()}`,category:"filter",brand:"SunSun",model:String(model),specifications:`${uvW?"UV'li ":""}dış filtre · ${ratedFlowLph} L/saat · ${powerW} W${uvW?` + ${uvW} W UV`:""}`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),...(uvW?{integratedUvcW:Number(uvW)}:{}),sourceUrl:sunsunHw700Source,verifiedAt}));

const sunsunCompactFilters:EquipmentProfile[]=[
  {id:"sunsun-503b",category:"filter",brand:"SunSun",model:"503B",specifications:"Kompakt dış filtre · 600 L/saat · 6 W",ratedFlowLph:600,powerW:6,sourceUrl:"https://atakanpetshop.com/sunsun-503b-dis-filtre-600lh-6w",verifiedAt},
  {id:"sunsun-602b",category:"filter",brand:"SunSun",model:"602B",specifications:"Kompakt dış filtre · 400 L/saat · 6 W",ratedFlowLph:400,powerW:6,sourceUrl:"https://atakanpetshop.com/sunsun-603b-dis-filtre-400-lt-h-6w",verifiedAt},
  {id:"sunsun-603b",category:"filter",brand:"SunSun",model:"603B",specifications:"Kompakt dış filtre · 400 L/saat · 6 W · 80 litreye kadar",ratedFlowLph:400,powerW:6,recommendedMaxL:80,sourceUrl:"https://atakanpetshop.com/sunsun-603b-dis-filtre-400-lt-h-6w",verifiedAt},
];

const sunsunFiltrationPumpSource="https://www.sunsun-china.com/product/aquarium-equipment/multi-function-submersible-filtration-pump/hj-series-multi-function-submersible-filtration-pump-2.html";
const sunsunInternalFilters:EquipmentProfile[]=[
  ["HJ-111B",200,2],["HJ-311B",300,2],["HJ-411B",300,2],["HJ-611B",450,6],["HJ-532",350,5],
  ["HJ-732",550,8],["HJ-752",600,10],["HJ-952",800,16],["HJ-1152",1200,22],
].map(([model,ratedFlowLph,powerW])=>({id:`sunsun-${String(model).toLowerCase()}`,category:"filter",brand:"SunSun",model:String(model),specifications:`Çok işlevli iç filtre · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),sourceUrl:sunsunFiltrationPumpSource,verifiedAt}));

const sunsunPumpSource="https://www.sunsun-china.com/product/aquarium-equipment/multi-function-submersible-pump/hj-series-multi-function-submersible-pump-2.html";
const sunsunWaterPumps:EquipmentProfile[]=[
  ["HJ-500",500,7],["HJ-600",600,8],["HJ-1100",900,20],["HJ-1500",1500,25],["HJ-2200",2000,35],
  ["HJ-2500",2500,45],["HJ-3000",3000,55],["HJ-4500",5000,80],["HJ-5500",6000,100],["HJ-6000",6800,150],
].map(([model,ratedFlowLph,powerW])=>({id:`sunsun-${String(model).toLowerCase()}`,category:"other",brand:"SunSun",model:String(model),specifications:`Çok işlevli dalgıç pompa · ${ratedFlowLph} L/saat · ${powerW} W`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),sourceUrl:sunsunPumpSource,verifiedAt:model === "HJ-4500" ? "2026-11-09" : verifiedAt}));

const sunsunUvSource="https://www.sunsun-china.com/product/aquarium-equipment/uv-filtration-pump/jup-series-uv-filtration-pump.html";
const sunsunUvFilters:EquipmentProfile[]=[
  ["JUP-01",800,8,9],["JUP-02",500,5,5],["JUP-21",800,8,7],["JUP-22",800,8,9],["JUP-23",800,8,13],
].map(([model,ratedFlowLph,powerW,integratedUvcW])=>({id:`sunsun-${String(model).toLowerCase()}`,category:"filter",brand:"SunSun",model:String(model),specifications:`UV sterilizasyonlu iç filtre · ${ratedFlowLph} L/saat · ${powerW} W pompa + ${integratedUvcW} W UV`,ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),integratedUvcW:Number(integratedUvcW),sourceUrl:sunsunUvSource,verifiedAt:model === "JUP-22" ? "2026-11-09" : verifiedAt}));

const sunsunTurkeyVerifiedAt="2026-08-27";
const sunsunTurkeyCurrentExtras:EquipmentProfile[]=[
  {id:"sunsun-16-22-outlet-set",category:"other",brand:"SunSun",model:"16/22 mm Dış Filtre Basış Seti",specifications:"16/22 mm dış filtre basış borusu seti",sourceUrl:"https://malawiizmir.com/sunsun-16-22mm-dis-filtre-basis-seti",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-16-22-inlet-set",category:"other",brand:"SunSun",model:"16/22 mm Dış Filtre Emiş Seti",specifications:"16/22 mm dış filtre emiş borusu seti",sourceUrl:"https://malawiizmir.com/sunsun-16-22mm-dis-filtre-emis-seti",verifiedAt:"2026-11-09"},
  {id:"sunsun-502",category:"filter",brand:"SunSun",model:"502",specifications:"Dış filtre · 320 L/saat · 5 W",ratedFlowLph:320,powerW:5,sourceUrl:"https://www.sunsun-china.com/product/aquarium-equipment/hw-series-out-side-filter-2.html",additionalSourceUrls:["https://e-catalog.com/SUNSUN-HW-502.htm","https://manuals.plus/ae/1005007451551630","https://malawiizmir.com/sunsun-502-dis-filtre"],verifiedAt:"2026-11-12"},
  {id:"sunsun-503",category:"filter",brand:"SunSun",model:"503",specifications:"Dış filtre · 350 L/saat · 5 W · 600 L/saat ve 6 W'lık 503B ayrı kayıttır",ratedFlowLph:350,powerW:5,sourceUrl:"https://www.sunsun-china.com/product/aquarium-equipment/hw-series-out-side-filter-2.html",additionalSourceUrls:["https://www.aquashop.com.tr/urunler/sunsun-dis-filtre-600-lt-h-6w","https://www.trendyol.com/sunsun/503-dis-filtre-600l-h-6w-p-1144414509","https://malawiizmir.com/sunsun-503-dis-filtre"],verifiedAt:"2026-11-12"},
  {id:"sunsun-604b",category:"filter",brand:"SunSun",model:"604B",specifications:"Kompakt dış filtre · 800 L/saat · 14 W",ratedFlowLph:800,powerW:14,sourceUrl:"https://cdn.malawiizmir.com/pdf/sunsun_602-603-604_tr.pdf",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-ad260",category:"lighting",brand:"SunSun",model:"AD260",specifications:"Dokunmatik kontrollü LED akvaryum aydınlatması · 8,5 W",powerW:8.5,sourceUrl:"https://malawiizmir.com/sunsun-8-5w-led-aydinlatma-ad260-dokunmatik-panel",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-aco006",category:"air_pump",brand:"SunSun",model:"ACO-006",specifications:"Yüksek basınçlı hava motoru · 85 L/dakika (5100 L/saat) · 105 W",ratedFlowLph:5100,powerW:105,sourceUrl:"https://malawiizmir.com/sunsun-aco-006-yuksek-basincli-hava-motoru-105w-85-l-dk",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-ad200",category:"lighting",brand:"SunSun",model:"AD200",specifications:"Dokunmatik kontrollü LED akvaryum armatürü · 12 W",powerW:12,sourceUrl:"https://malawiizmir.com/sunsun-ad200-12w-dokunmatik-led-armatur",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-ya-4l-white",category:"other",brand:"SunSun",model:"4 L Beyaz Akvaryum",specifications:"Dört litrelik beyaz nano akvaryum · 29 × 15 × 26,5 cm",sourceUrl:"https://malawiizmir.com/sunsun-akvaryum-4-l-beyaz-29-cm-x-15-cm-x-26-5-cm",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-ya-4l-pink",category:"other",brand:"SunSun",model:"4 L Pembe Akvaryum",specifications:"Dört litrelik pembe nano akvaryum · 29 × 15 × 26,5 cm",sourceUrl:"https://malawiizmir.com/sunsun-akvaryum-4-l-pembe-29-cm-x-15-cm-x-26-5-cm",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-ya-6l-white",category:"other",brand:"SunSun",model:"6 L Beyaz Akvaryum",specifications:"Altı litrelik beyaz nano akvaryum · 34,5 × 31,6 × 16,5 cm",sourceUrl:"https://malawiizmir.com/sunsun-akvaryum-6-l-beyaz-34-5x31-6x16-5-cm",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-ya-6l-pink",category:"other",brand:"SunSun",model:"6 L Pembe Akvaryum",specifications:"Altı litrelik pembe nano akvaryum · 34,5 × 31,6 × 16,5 cm",sourceUrl:"https://malawiizmir.com/sunsun-akvaryum-6-l-pembe-34-5x31-6x16-5-cm",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-ad120",category:"lighting",brand:"SunSun",model:"AD120",specifications:"Dokunmatik kontrollü LED akvaryum aydınlatması · 3 W",powerW:3,sourceUrl:"https://malawiizmir.com/sunsun-dokunmatik-led-lamba-3w-ad120",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-hjs312",category:"other",brand:"SunSun",model:"HJS-312",specifications:"Jiletli akvaryum cam temizleyicisi · 52 cm",sourceUrl:"https://malawiizmir.com/sunsun-hjs-312-jiletli-akvaryum-cam-temizleyicisi-52-cm",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-hkl250",category:"other",brand:"SunSun",model:"HKL-250",specifications:"15 litrelik kompakt akvaryum",sourceUrl:"https://malawiizmir.com/sunsun-hkl-250-akvaryum-15-lt",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-hw602-603-outlet-set",category:"other",brand:"SunSun",model:"HW 602/603 B Basış Seti",specifications:"HW-602B ve HW-603B dış filtreler için basış borusu seti",sourceUrl:"https://malawiizmir.com/sunsun-hw-602-603-b-basis-seti",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-hw602-603-inlet-set",category:"other",brand:"SunSun",model:"HW 602/603 B Emiş Seti",specifications:"HW-602B ve HW-603B dış filtreler için emiş borusu seti",sourceUrl:"https://malawiizmir.com/sunsun-hw-602-603-b-emis-seti",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-jf002",category:"other",brand:"SunSun",model:"JF-002",specifications:"Akvaryum yüzeyini soğutmak için tekli fan",sourceUrl:"https://malawiizmir.com/sunsun-jf---002-tekli-fan",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-jp022f",category:"filter",brand:"SunSun",model:"JP-022F",specifications:"İç filtre · 600 L/saat · 8 W",ratedFlowLph:600,powerW:8,sourceUrl:"https://malawiizmir.com/sunsun-jp-022f-ic-filtre-600-l-h-8w",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-jp025f",category:"filter",brand:"SunSun",model:"JP-025F",specifications:"İç filtre · 1600 L/saat · 35 W · 120–600 litre · 2,5 m azami basma yüksekliği",ratedFlowLph:1600,powerW:35,recommendedMinL:120,recommendedMaxL:600,sourceUrl:"https://malawiizmir.com/sunsun-jp-025f-ic-filtre-1600-l-h-35w",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-jp094",category:"filter",brand:"SunSun",model:"JP-094",specifications:"İç filtre · 650 L/saat · güç ve önerilen hacim yayımlanmamış",ratedFlowLph:650,sourceUrl:"https://malawiizmir.com/sunsun-jp-094-ic-filtre-650-l-h",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-jvp102b",category:"other",brand:"SunSun",model:"JVP-102B",specifications:"Mıknatıslı dalga motoru · debi ve güç satıcı sayfasında yayımlanmamış",sourceUrl:"https://malawiizmir.com/sunsun-jvp-102-b-wave-maker-miknatisli",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-jvp102a",category:"other",brand:"SunSun",model:"JVP-102A",specifications:"Sirkülasyon ve dalga motoru · 5000 L/saat · 12 W · tatlı suda 100–300 litre, deniz akvaryumunda 150–350 litre",ratedFlowLph:5000,powerW:12,sourceUrl:"https://malawiizmir.com/sunsun-jvp-102a-dalga-motoru-5000lt-h",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-jvp201",category:"other",brand:"SunSun",model:"JVP-201",specifications:"Çift kafalı dalga motoru · 6000 L/saat · 12 W · 158 × 80 × 100 mm",ratedFlowLph:6000,powerW:12,sourceUrl:"https://malawiizmir.com/sunsun-jvp-201-dalga-motoru-6000lt-saat",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-jvp202a",category:"other",brand:"SunSun",model:"JVP-202A",specifications:"Dalga motoru · satıcı sayfasında debi ve güç yayımlanmamış",sourceUrl:"https://malawiizmir.com/sunsun-jvp-202-a-wave-maker",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-jvp402",category:"other",brand:"SunSun",model:"JVP-402",specifications:"Dalga motoru · satıcı sayfasında debi ve güç yayımlanmamış",sourceUrl:"https://malawiizmir.com/sunsun-jvp-402-wave-maker",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-pg180",category:"air_pump",brand:"SunSun",model:"PG-180",specifications:"Blower hava motoru · 26 m³/saat (26.000 L/saat)",ratedFlowLph:26000,sourceUrl:"https://malawiizmir.com/sunsun-pg-180-blower-26-m3-h",verifiedAt:sunsunTurkeyVerifiedAt},
  {id:"sunsun-pg250",category:"air_pump",brand:"SunSun",model:"PG-250",specifications:"Blower hava motoru · 35 m³/saat (35.000 L/saat)",ratedFlowLph:35000,sourceUrl:"https://malawiizmir.com/sunsun-pg-250-blower-35-m3-h",verifiedAt:sunsunTurkeyVerifiedAt},
];

const resunKingSource="https://okosgazdi.hu/index.php/resun-king-fejszettes-vizpumpa-sorozat";
const resunWaterPumps:EquipmentProfile[]=[
  ["KING-1",380,5],["KING-1A",700,10],["KING-2",1000,20],["KING-3",2300,40],
  ["KING-5",6200,100],["KING-6",8200,150],
].map(([model,ratedFlowLph,powerW])=>
  // 2026-11-15 tarih yenileme 2: okosgazdi.hu kabul edilen bir kaynak değil (DATA_SOURCES) ve sayfa KING-3/5/6 için artık başka debi ve güç yazıyor;
  // bu üçünün değerleri çekildi (karar 0019; eski değerler bu tabloda belge olarak durur). Üreticide doğrulanırsa geri gelir.
  ["KING-3","KING-5","KING-6"].includes(String(model))
    ?{id:`resun-${String(model).toLowerCase()}`,category:"other" as const,brand:"Resun",model:String(model),specifications:"Dalgıç kafa/devirdaim pompası · debi ve güç doğrulanamadı",sourceUrl:resunKingSource,verifiedAt:"2026-08-18"}
    :{
  id:`resun-${String(model).toLowerCase()}`,category:"other" as const,brand:"Resun",model:String(model),
  specifications:`Dalgıç kafa/devirdaim pompası · ${ratedFlowLph} L/saat · ${powerW} W`,
  ratedFlowLph:Number(ratedFlowLph),powerW:Number(powerW),sourceUrl:resunKingSource,verifiedAt:"2026-08-18",
});
resunWaterPumps.push(
  {id:"resun-sp-5000",category:"other",brand:"Resun",model:"SP-5000",specifications:"Tatlı ve tuzlu su için seramik milli dalgıç devirdaim pompası · 2500 L/saat · 35 W · 2,2 m azami basma yüksekliği",ratedFlowLph:2500,powerW:35,sourceUrl:"https://www.smilepetshop.com/product/366/resun-sp-5000%E0%B8%9B%E0%B8%B1%E0%B9%8A%E0%B8%A1%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%AA%E0%B8%B3%E0%B8%AB%E0%B8%A3%E0%B8%B1%E0%B8%9A%E0%B8%97%E0%B8%B3%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%9A%E0%B8%81%E0%B8%A3%E0%B8%AD%E0%B8%87-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%9E%E0%B8%B8-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%95%E0%B8%81-%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%A8%E0%B8%B9%E0%B8%99%E0%B8%A2%E0%B9%8C-resun-%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%A8%E0%B9%84%E0%B8%97%E0%B8%A2-%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B9%81%E0%B8%A3%E0%B8%87-2500-l-hr",verifiedAt:"2026-08-25"},
  {id:"resun-sp-6000",category:"other",brand:"Resun",model:"SP-6000",specifications:"Tatlı ve tuzlu su için seramik milli dalgıç devirdaim pompası · 2800 L/saat · 40 W · 2,5 m azami basma yüksekliği",ratedFlowLph:2800,powerW:40,sourceUrl:"https://www.akouashop.com/pompes-d-aquarium/pompes-universelles-aquarium/resun-sp-6000-pompe-d-aquarium-universelle-avec-debit-fixe-de-2800-l-h.html",verifiedAt:"2026-08-25"},
  {id:"resun-sp-7800s",category:"other",brand:"Resun",model:"SP-7800S",specifications:"Dalgıç devirdaim pompası · 3000 L/saat · 75 W · 3,5 m azami basma yüksekliği",ratedFlowLph:3000,powerW:75,sourceUrl:"https://www.ecer.com/corp/uuu67nz-xc1989/gu1d5b0-plastic-velocity-water-pump.html",verifiedAt:"2026-08-25"},
  {id:"resun-sp-9000as",category:"other",brand:"Resun",model:"SP-9000AS",specifications:"Dalgıç devirdaim pompası · 3800 L/saat · 120 W · 4,5 m azami basma yüksekliği",ratedFlowLph:3800,powerW:120,sourceUrl:"https://okmarts.com/resun-water-pump-sp-9000as.html",verifiedAt:"2026-08-25"},
  {id:"resun-sp-9000s",category:"other",brand:"Resun",model:"SP-9000S",specifications:"Dalgıç devirdaim pompası · 4500 L/saat · 130 W · 4,5 m azami basma yüksekliği",ratedFlowLph:4500,powerW:130,sourceUrl:"https://okmarts.com/resun-water-pump-sp-9000s.html",verifiedAt:"2026-08-25"},
  {id:"resun-sp-10000s",category:"other",brand:"Resun",model:"SP-10000S",specifications:"Dalgıç devirdaim pompası · 5500 L/saat · 160 W · 5,5 m azami basma yüksekliği",ratedFlowLph:5500,powerW:160,sourceUrl:"https://www.ecer.com/corp/details-uuu67nz-puhmzrh-resun-sp-10000s-160w-high-lift-and-large-outlet-submersible-pump-silent-flow-circulation-pump-for-fish-pond.html",verifiedAt:"2026-08-25"},
);

const resunFilters:EquipmentProfile[]=[
  {id:"resun-mini",category:"filter",brand:"Resun",model:"Mini Filter",specifications:"Kompakt iç filtre · 200 L/saat · güç mağaza sayfasında yayımlanmamış",ratedFlowLph:200,sourceUrl:"https://atakanpetshop.com/resun-mini-filtre",verifiedAt:"2026-10-30"},
  {id:"resun-sf-400",category:"filter",brand:"Resun",model:"SF-400",specifications:"Askı filtre · 400 L/saat · 5 W · 60 litreye kadar",ratedFlowLph:400,powerW:5,recommendedMaxL:60,sourceUrl:"https://produto.mercadolivre.com.br/MLB-2901672634-filtro-resun-hang-on-sf-400-360h-5w-para-aquarios-ate-60lt-_JM",verifiedAt:"2026-08-18"},
  {id:"resun-cx-400",category:"filter",brand:"Resun",model:"CX-400 ClearMax",specifications:"Alçak su seviyesine uygun biyolojik ve mekanik iç filtre · 340 L/saat · 5,5 W · 38–57 litre",ratedFlowLph:340,powerW:5.5,recommendedMinL:38,recommendedMaxL:57,sourceUrl:"https://www.resun-china.com/h-pd-131.html",additionalSourceUrls:["https://malawiizmir.com/resun-cx---400-clear-max-biyolojik-ic-filtre-340-litre-saat"],verifiedAt:"2026-08-29"},
  {id:"resun-uv07-11w",category:"uv",brand:"Resun",model:"UV-07 11 W",specifications:"Hat üstü UV-C sterilizatör · 11 W",powerW:11,integratedUvcW:11,sourceUrl:"https://www.cikletistpetshop.com/resun-uv-filtre-11-wt-100-uv07-11w-566",verifiedAt:"2026-08-18"},
  {id:"resun-uv07-24w",category:"uv",brand:"Resun",model:"UV-07 24 W",specifications:"Hat üstü UV-C sterilizatör · 24 W",powerW:24,integratedUvcW:24,sourceUrl:"https://www.cikletistpetshop.com/uv-filtreler-140",verifiedAt:"2026-08-18"},
];

const resunOfficialFilterSpecs:Record<string,{ratedFlowLph:number;powerW:number;recommendedMinL?:number;recommendedMaxL?:number;integratedUvcW?:number}>={
  BC300:{ratedFlowLph:300,powerW:4.5,recommendedMinL:20,recommendedMaxL:40},
  BC450:{ratedFlowLph:450,powerW:5.5,recommendedMinL:40,recommendedMaxL:80},
  BC650:{ratedFlowLph:650,powerW:8.5,recommendedMinL:60,recommendedMaxL:120},
  EFC300:{ratedFlowLph:300,powerW:4},EFC550:{ratedFlowLph:550,powerW:10},
  GF400:{ratedFlowLph:360,powerW:4},GF800:{ratedFlowLph:820,powerW:7},
  "CX-200 ClearMax":{ratedFlowLph:180,powerW:3,recommendedMinL:8,recommendedMaxL:30},
  CS400:{ratedFlowLph:400,powerW:6,recommendedMinL:40,recommendedMaxL:80},
  CS700:{ratedFlowLph:700,powerW:10,recommendedMinL:70,recommendedMaxL:140},
  CS1000:{ratedFlowLph:1000,powerW:15,recommendedMinL:100,recommendedMaxL:200},
  CS1500:{ratedFlowLph:1500,powerW:25,recommendedMinL:150,recommendedMaxL:300},
  CS2000:{ratedFlowLph:2000,powerW:30,recommendedMinL:200,recommendedMaxL:400},
  MAGI200:{ratedFlowLph:208,powerW:5,recommendedMinL:20,recommendedMaxL:40},
  MAGI380:{ratedFlowLph:380,powerW:7,recommendedMinL:40,recommendedMaxL:80},
  MAGI700:{ratedFlowLph:606,powerW:10,recommendedMinL:60,recommendedMaxL:120},
  MAGI1000:{ratedFlowLph:852,powerW:20,recommendedMinL:80,recommendedMaxL:200},
  HS300:{ratedFlowLph:300,powerW:4,recommendedMinL:40,recommendedMaxL:120},
  CY20:{ratedFlowLph:200,powerW:3,recommendedMaxL:60},
  BF80:{ratedFlowLph:260,powerW:5.5,recommendedMaxL:80},
  BF100:{ratedFlowLph:300,powerW:5.8,recommendedMaxL:100},
  BF200:{ratedFlowLph:550,powerW:10,recommendedMaxL:200},
  EVF600:{ratedFlowLph:600,powerW:6.5},EVF900:{ratedFlowLph:900,powerW:10},EVF1200:{ratedFlowLph:1200,powerW:17.5},
  EF1600:{ratedFlowLph:1600,powerW:35},EF1600U:{ratedFlowLph:1600,powerW:35,integratedUvcW:11},
  EF2800:{ratedFlowLph:2800,powerW:60},EF2800U:{ratedFlowLph:2800,powerW:60,integratedUvcW:11},
};

const resunOfficialFilterSeries:EquipmentProfile[]=(
  [
    ["BC300",128,"BioClear beş aşamalı iç filtre"],["BC450",128,"BioClear beş aşamalı iç filtre"],["BC650",128,"BioClear beş aşamalı iç filtre"],
    ["EFC300",395,"Edge Flow köşe filtresi"],["EFC550",395,"Edge Flow köşe filtresi"],
    ["GF400",132,"Üç aşamalı ayarlanabilir köşe filtresi"],["GF800",132,"Üç aşamalı ayarlanabilir köşe filtresi"],
    ["CX-200 ClearMax",131,"Üç aşamalı biyolojik ve mekanik iç filtre"],
    ["CS400",133,"Cruiser iç filtre"],["CS700",133,"Cruiser iç filtre"],["CS1000",133,"Cruiser iç filtre"],["CS1500",133,"Cruiser iç filtre"],["CS2000",133,"Cruiser iç filtre"],
    ["MAGI200",135,"Karbon kutulu kimyasal ve biyolojik iç filtre"],["MAGI380",135,"Karbon kutulu kimyasal ve biyolojik iç filtre"],["MAGI700",135,"Karbon kutulu kimyasal ve biyolojik iç filtre"],["MAGI1000",135,"Karbon kutulu kimyasal ve biyolojik iç filtre"],
    ["HS300",299,"Hydro Sweep yüzey yağ tabakası filtresi"],
    ["CY20",134,"Cyclone mini dış filtre"],
    ["BF80",129,"Aqua Bio üç aşamalı iç filtre"],["BF100",129,"Aqua Bio üç aşamalı iç filtre"],["BF200",129,"Aqua Bio üç aşamalı iç filtre"],
    ["EVF600",141,"EVO dış filtre"],["EVF900",141,"EVO dış filtre"],["EVF1200",141,"EVO dış filtre"],
    ["EF1600",138,"Xtreme orta boy dış filtre"],["EF1600U",138,"UV yuvalı Xtreme orta boy dış filtre"],
    ["EF2800",140,"Xtreme büyük dış filtre"],["EF2800U",140,"UV yuvalı Xtreme büyük dış filtre"],
  ] as Array<[string,number,string]>
).map(([model,page,description])=>{
  const capacity=resunOfficialFilterSpecs[model];
  const volume=capacity.recommendedMinL&&capacity.recommendedMaxL
    ?` · ${capacity.recommendedMinL}–${capacity.recommendedMaxL} litre`
    :capacity.recommendedMaxL?` · ${capacity.recommendedMaxL} litreye kadar`:"";
  return {
    id:`resun-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}`,
    category:"filter",brand:"Resun",model,
    specifications:`${description} · ${capacity.ratedFlowLph} L/saat · ${capacity.powerW} W${capacity.integratedUvcW?` + ${capacity.integratedUvcW} W UV`:""}${volume}`,
    ...capacity,sourceUrl:`https://www.resun-china.com/h-pd-${page}.html`,verifiedAt:"2026-08-29",
  };
});

const resunOfficialUvClarifiers:EquipmentProfile[]=(
  [["U2",142],["Terminator 11",144],["Terminator 18",144],["Terminator 36",144],["Terminator 56",144]] as Array<[string,number]>
).map(([model,page])=>({
  id:`resun-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,category:"uv",brand:"Resun",model,
  specifications:"Üreticinin güncel UV berraklaştırıcı serisi · güç ve akış tablosu metin olarak yayımlanmadığı için değer tahmin edilmedi",
  sourceUrl:`https://www.resun-china.com/h-pd-${page}.html`,verifiedAt:"2026-08-26",
}));

const resunOfficialCurrentWaterPumps:EquipmentProfile[]=(
  [
    ["SP500 / SP55",118,"Ayarlanabilir kompakt heykel/masaüstü pompası"],["SP600 / SP65",118,"Ayarlanabilir kompakt heykel/masaüstü pompası"],["SP650 / SP80",118,"Ayarlanabilir kompakt heykel/masaüstü pompası"],["SP980 / SP130",118,"Ayarlanabilir kompakt heykel/masaüstü pompası"],["SP800 / SP75",118,"Ayarlanabilir kompakt heykel/masaüstü pompası"],["SP880 / SP98",118,"Ayarlanabilir kompakt heykel/masaüstü pompası"],
    ["FLOW700 / KING160",126,"Küçük Flow dalgıç su pompası"],["FLOW1000 / KING290",126,"Küçük Flow dalgıç su pompası"],["FLOW1500 / KING400",126,"Küçük Flow dalgıç su pompası"],["FLOW2400 / KING590",126,"Küçük Flow dalgıç su pompası"],
    ["FLOW4000 / KING1000",125,"Büyük Flow dalgıç su pompası"],["FLOW4800 / KING1340",125,"Büyük Flow dalgıç su pompası"],["FLOW6000 / KING1630",125,"Büyük Flow dalgıç su pompası"],["FLOW8500 / KING2160",125,"Büyük Flow dalgıç su pompası"],
    ["S400",127,"Submarine küçük dalgıç su pompası"],["S700",127,"Submarine küçük dalgıç su pompası"],["S1000",127,"Submarine küçük dalgıç su pompası"],["S1500",127,"Submarine küçük dalgıç su pompası"],["S2000",127,"Submarine küçük dalgıç su pompası"],
    ["S3000",117,"Submarine büyük dalgıç su pompası"],["S4500",117,"Submarine büyük dalgıç su pompası"],["S7000",117,"Submarine büyük dalgıç su pompası"],["S10000",117,"Submarine büyük dalgıç su pompası"],
    ["BDP250",124,"10 mm su seviyesine kadar çalışan Bottom Draw pompa"],["BDP550",124,"10 mm su seviyesine kadar çalışan Bottom Draw pompa"],["BDP750",124,"10 mm su seviyesine kadar çalışan Bottom Draw pompa"],
    ["SP1100",121,"Ayarlanabilir akışlı SP power head"],["SP1200",121,"Ayarlanabilir akışlı SP power head"],["SP2500",121,"Ayarlanabilir akışlı SP power head"],["SP3800",121,"Ayarlanabilir akışlı SP power head"],
    ["PENGUIN2400",123,"Dikey düşük seviye su pompası"],["PENGUIN3200",123,"Dikey düşük seviye su pompası"],["PENGUIN4500",123,"Dikey düşük seviye su pompası"],["PENGUIN8500",123,"Dikey düşük seviye su pompası"],
    ["SP9500",120,"Dikey düşük seviye su pompası"],["SP9600",120,"Dikey düşük seviye su pompası"],["SP9500S",120,"Dikey düşük seviye su pompası"],["SP9600S",120,"Dikey düşük seviye su pompası"],
    ["HWM2000",296,"Mıknatıslı dalga motoru"],["HWM4000",296,"Mıknatıslı dalga motoru"],["HWM6000",296,"Mıknatıslı dalga motoru"],
  ] as Array<[string,number,string]>
).map(([model,page,description])=>({
  id:`resun-current-pump-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}`,
  category:"other",brand:"Resun",model,
  specifications:`${description} · üreticinin güncel seri sayfasında model doğrulandı; debi, güç ve basma yüksekliği tablosu metin olarak yayımlanmamış`,
  sourceUrl:`https://www.resun-china.com/h-pd-${page}.html`,verifiedAt:"2026-08-26",
}));

const resunOfficialAirPumpSpecs:Record<string,{ratedFlowLph:number;powerW?:number;recommendedMaxL?:number;adjustableFlow?:boolean}>={
  HCB1000:{ratedFlowLph:60,powerW:1.5},HCB4000:{ratedFlowLph:360,powerW:3.5,adjustableFlow:true},
  HCA1000:{ratedFlowLph:60,powerW:1.5},HCA2000:{ratedFlowLph:140,powerW:2.8},HCA3000:{ratedFlowLph:360,powerW:3.5},HCA4000:{ratedFlowLph:360,powerW:3.5,adjustableFlow:true},
  AP72:{ratedFlowLph:72,powerW:2},AP108:{ratedFlowLph:108,powerW:2.5},AP180:{ratedFlowLph:180,powerW:3},AP216:{ratedFlowLph:216,powerW:3},
  "HLP-4000":{ratedFlowLph:3600,powerW:28},"HLP-8000":{ratedFlowLph:7200,powerW:28},
  DC120:{ratedFlowLph:120,recommendedMaxL:80},DC160:{ratedFlowLph:160,recommendedMaxL:120},
  PLP40:{ratedFlowLph:3600,powerW:30},PLP60:{ratedFlowLph:4500,powerW:40},PLP100:{ratedFlowLph:9000,powerW:70},
  NLP20:{ratedFlowLph:1500,powerW:17},NLP40:{ratedFlowLph:3000,powerW:35},NLP60:{ratedFlowLph:4200,powerW:50},NLP100:{ratedFlowLph:8400,powerW:100},NLP200:{ratedFlowLph:14000,powerW:230},
  QSW70:{ratedFlowLph:42,powerW:1.5},QSB70:{ratedFlowLph:42,powerW:1.5},
};

const resunOfficialCurrentAirPumps:EquipmentProfile[]=(
  [
    ["HCB1000",396,"Silent Flow çift katmanlı sessiz hava motoru"],["HCB4000",396,"Ayarlanabilir Silent Flow çift çıkışlı hava motoru"],
    ["HCA1000",300,"Hush Charm çift katmanlı sessiz hava motoru"],["HCA2000",300,"Hush Charm sessiz hava motoru"],["HCA3000",300,"Çift çıkışlı Hush Charm sessiz hava motoru"],["HCA4000",300,"Ayarlanabilir Hush Charm çift çıkışlı hava motoru"],
    ["AP72",145,"Titreşim azaltıcı ayaklı hava motoru"],["AP108",145,"Titreşim azaltıcı ayaklı hava motoru"],["AP180",145,"Titreşim azaltıcı ayaklı hava motoru"],["AP216",145,"Titreşim azaltıcı ayaklı hava motoru"],
    ["HLP-4000",301,"Akü destekli AC/DC düşük sesli hava motoru"],["HLP-8000",284,"Dijital ekranlı akü destekli AC/DC hava motoru"],
    ["DC120",148,"Pilli taşınabilir hava motoru"],["DC160",148,"Pilli taşınabilir hava motoru"],
    ["PLP40",146,"PLP üretim tipi hava motoru"],["PLP60",146,"PLP üretim tipi hava motoru"],["PLP100",146,"PLP üretim tipi hava motoru"],
    ["NLP20",397,"Alüminyum gövdeli NLP havuz hava motoru"],["NLP40",397,"Alüminyum gövdeli NLP havuz hava motoru"],["NLP60",397,"Alüminyum gövdeli NLP havuz hava motoru"],["NLP100",397,"Alüminyum gövdeli NLP havuz hava motoru"],["NLP200",397,"Alüminyum gövdeli NLP havuz hava motoru"],
    ["QSW70",151,"Süper mini sessiz hava motoru"],["QSB70",151,"Süper mini sessiz hava motoru"],
  ] as Array<[string,number,string]>
).map(([model,page,description])=>{
  const capacity=resunOfficialAirPumpSpecs[model];
  return {
    id:`resun-current-air-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`,
    category:"air_pump",brand:"Resun",model,
    specifications:`${description} · ${capacity.ratedFlowLph} L/saat${capacity.powerW?` · ${capacity.powerW} W`:""}${capacity.recommendedMaxL?` · ${capacity.recommendedMaxL} litreye kadar`:""}`,
    ...capacity,sourceUrl:`https://www.resun-china.com/h-pd-${page}.html`,verifiedAt:"2026-08-29",
  };
});

const resunHeaterProfile=(model:string,powerW:number,page:number,description:string,recommendedMaxL?:number,recommendedMinL?:number):EquipmentProfile=>({
  id:`resun-current-heater-${model.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}`,
  category:"heater",brand:"Resun",model,
  specifications:`${description} · ${powerW} W${recommendedMinL&&recommendedMaxL?` · ${recommendedMinL}–${recommendedMaxL} litre`:recommendedMaxL?` · ${recommendedMaxL} litreye kadar`:""}`,
  powerW,...(recommendedMinL?{recommendedMinL}:{}),...(recommendedMaxL?{recommendedMaxL}:{}),
  sourceUrl:`https://www.resun-china.com/h-pd-${page}.html`,verifiedAt:"2026-08-29",
});
const resunOfficialCurrentHeaters:EquipmentProfile[]=[
  ...([[25,20],[50,40],[75,60],[100,100],[150,160],[200,200],[250,240],[300,300]] as const).map(([power,maxL])=>resunHeaterProfile(`SUNLIKE${power}`,power,157,"Ayarlanabilir, kırılmaya dayanıklı kuvars camlı Sunlike ısıtıcı",maxL)),
  ...([[100,75],[150,110],[200,170],[300,245]] as const).map(([power,maxL])=>resunHeaterProfile(`DSH${power}`,power,283,"Kuru çalışma korumalı, dijital ekranlı akıllı kuvars ısıtıcı",maxL)),
  ...([[25,20],[50,40],[100,75],[150,110],[200,170],[300,245]] as const).map(([power,maxL])=>resunHeaterProfile(`TM${power}`,power,158,"Ayarlanabilir, kırılmaya dayanıklı kuvars camlı Thermo ısıtıcı",maxL)),
  ...([[25,20],[50,40],[75,60],[100,100],[150,160],[200,200],[250,240],[300,300]] as const).map(([power,maxL])=>resunHeaterProfile(`RH9000 ${power}W`,power,156,"Spiral elemanlı, eşit ısı dağılımlı Rising Heat ısıtıcı",maxL)),
  ...([[50,20,50],[100,50,100],[150,100,150],[200,100,200],[300,200,300]] as const).map(([power,minL,maxL])=>resunHeaterProfile(`DT${power}`,power,154,"Kuru çalışma korumalı, 25 °C ön ayarlı Delta ısıtıcı",maxL,minL)),
  resunHeaterProfile("HT10",10,153,"26 °C ön ayarlı, sert plastik korumalı mini ısıtıcı; tabloda 10 L'de kapaklı 6 °C ve 20 L'de 4 °C sıcaklık artışı",20),
  resunHeaterProfile("HT25",25,153,"26 °C ön ayarlı, sert plastik korumalı mini ısıtıcı; tabloda 20 L'de kapaklı 8 °C ve 40 L'de 5 °C sıcaklık artışı",40),
  resunHeaterProfile("MH75",7.5,155,"Tatlı ve tuzlu suya uygun kompakt MH mini ısıtıcı; tabloda 5–10 L için 6–4 °C sıcaklık artışı",10),
  resunHeaterProfile("MH150",15,155,"Tatlı ve tuzlu suya uygun kompakt MH mini ısıtıcı; tabloda 20–40 L için 4–2 °C sıcaklık artışı",40),
  resunHeaterProfile("MH250",25,155,"Tatlı ve tuzlu suya uygun kompakt MH mini ısıtıcı; tabloda 30–60 L için 5–3 °C sıcaklık artışı",60),
];

const resunOfficialCurrentLighting:EquipmentProfile[]=[
  {id:"resun-slm-series",category:"lighting",brand:"Resun",model:"SLM Super Slim LED Series",specifications:"Dokunmatik gündüz/ay ışığı modlu, uzatılabilir alüminyum gövdeli LED armatür · güç ve uzunluk seçenekleri metin olarak yayımlanmamış",sourceUrl:"https://www.resun-china.com/h-pd-94.html",verifiedAt:"2026-08-27"},
  {id:"resun-wifi-super-slim-series",category:"lighting",brand:"Resun",model:"Wi-Fi Super Slim LED Series",specifications:"Uygulama kontrollü zamanlayıcı, gün doğumu ve gün batımı simülasyonlu uzatılabilir LED armatür · güç ve uzunluk seçenekleri metin olarak yayımlanmamış",sourceUrl:"https://www.resun-china.com/h-pd-91.html",verifiedAt:"2026-08-27"},
  {id:"resun-flexible-led-bubble-wand",category:"lighting",brand:"Resun",model:"Flexible LED Bubble Wand Series",specifications:"Tatlı ve deniz akvaryumlarına uygun, bükülebilir LED'li hava perdesi · boy ve güç seçenekleri metin olarak yayımlanmamış",sourceUrl:"https://www.resun-china.com/h-pd-86.html",verifiedAt:"2026-08-27"},
  {id:"resun-ldc-01",category:"lighting",brand:"Resun",model:"LDC-01 LED Controller",specifications:"24 saat dijital saatli gün doğumu/gün batımı ve bakım hatırlatıcılı LED kontrolcüsü · DC 10–20 V · en fazla 3 A · 41 × 20 × 95 mm",sourceUrl:"https://www.resun-china.com/h-pd-87.html",verifiedAt:"2026-08-27"},
];

const resunOfficialCurrentChillers:EquipmentProfile[]=[
  {id:"resun-icecore-chiller-series",category:"other",brand:"Resun",model:"IceCore Chiller Series",specifications:"Dijital kontrollü, güç kesintisi hafızalı, titanyum ısı eşanjörlü akvaryum soğutucu serisi · model ve kapasite tablosu metin olarak yayımlanmamış",sourceUrl:"https://www.resun-china.com/h-pd-398.html",verifiedAt:"2026-08-27"},
  ...["CL200","CL280"].map((model):EquipmentProfile=>({id:`resun-${model.toLowerCase()}`,category:"other",brand:"Resun",model,specifications:"Macro dijital kontrollü, titanyum ısı eşanjörlü akvaryum soğutucusu · soğutma kapasitesi metin olarak yayımlanmamış",sourceUrl:"https://www.resun-china.com/h-pd-161.html",verifiedAt:"2026-08-27"})),
  ...["MINI200","MINI300","MINI650"].map((model):EquipmentProfile=>({id:`resun-${model.toLowerCase()}`,category:"other",brand:"Resun",model,specifications:"Mini dijital kontrollü, titanyum ısı eşanjörlü akvaryum soğutucusu · soğutma kapasitesi metin olarak yayımlanmamış",sourceUrl:"https://www.resun-china.com/h-pd-162.html",verifiedAt:"2026-08-27"})),
  {id:"resun-outdoor-chiller-series",category:"other",brand:"Resun",model:"Outdoor Chiller Series",specifications:"Kablolu uzaktan kontrollü, titanyum ısı eşanjörlü dış ortam akvaryum soğutucu serisi · model ve kapasite tablosu metin olarak yayımlanmamış",sourceUrl:"https://www.resun-china.com/h-pd-163.html",verifiedAt:"2026-08-27"},
];

const resunOfficialCurrentAccessories:EquipmentProfile[]=[
  {id:"resun-ast410",category:"other",brand:"Resun",model:"AST410 FlexClean 3-in-1",specifications:"Uzatılabilir saplı, plastik/paslanmaz/ped kaplı değiştirilebilir başlıklı akvaryum cam kazıyıcı",sourceUrl:"https://www.resun-china.com/h-pd-399.html",verifiedAt:"2026-08-27"},
  {id:"resun-mct510",category:"other",brand:"Resun",model:"MCT510",specifications:"Değiştirilebilir dört temizleme başlıklı çok amaçlı akvaryum kazıyıcı · 50,8 cm",sourceUrl:"https://www.resun-china.com/h-pd-179.html",verifiedAt:"2026-08-27"},
  {id:"resun-mct180",category:"other",brand:"Resun",model:"MCT180",specifications:"Değiştirilebilir dört temizleme başlıklı çok amaçlı akvaryum kazıyıcı · 17,8 cm",sourceUrl:"https://www.resun-china.com/h-pd-179.html",verifiedAt:"2026-08-27"},
  {id:"resun-ack12",category:"other",brand:"Resun",model:"ACK12",specifications:"Metal bıçak, köşe süngeri ve düz nano sünger içeren akvaryum temizleme seti",sourceUrl:"https://www.resun-china.com/h-pd-166.html",verifiedAt:"2026-08-27"},
  {id:"resun-ack36",category:"other",brand:"Resun",model:"ACK36",specifications:"Metal bıçak, köşe süngeri ve düz nano sünger içeren akvaryum temizleme seti",sourceUrl:"https://www.resun-china.com/h-pd-166.html",verifiedAt:"2026-08-27"},
  {id:"resun-mwc01",category:"other",brand:"Resun",model:"MWC01 Mini Water Changer",specifications:"Nano ve betta akvaryumları için ölçekli mini su değiştirici · 30 ml · Ø50 × 283 mm",sourceUrl:"https://www.resun-china.com/h-pd-164.html",verifiedAt:"2026-08-27"},
  ...["VC1","VC3","VC3B"].map((model):EquipmentProfile=>({id:`resun-${model.toLowerCase()}`,category:"other",brand:"Resun",model,specifications:"Geniş ağızlı akvaryum çakıl ve dip temizleme sifonu",sourceUrl:"https://www.resun-china.com/h-pd-182.html",verifiedAt:"2026-08-27"})),
  {id:"resun-sc150",category:"other",brand:"Resun",model:"SC150 Mini Siphon Cleaner",specifications:"Tıkanma önleyici giriş ızgaralı kompakt akvaryum sifonu",sourceUrl:"https://www.resun-china.com/h-pd-174.html",verifiedAt:"2026-08-27"},
  {id:"resun-vc5",category:"other",brand:"Resun",model:"VC5 Easy Vac",specifications:"Ayarlanabilir akışlı, geri akış önleyicili ve kova klipsli akvaryum su değiştirici",sourceUrl:"https://www.resun-china.com/h-pd-170.html",verifiedAt:"2026-08-27"},
  {id:"resun-advanced-water-changer",category:"other",brand:"Resun",model:"Advanced Water Changer Series",specifications:"Kovasız, musluk adaptörlü, el vanasıyla ayarlanabilir büyük akvaryum su değiştirici",sourceUrl:"https://www.resun-china.com/h-pd-171.html",verifiedAt:"2026-08-27"},
  {id:"resun-bd06b",category:"lighting",brand:"Resun",model:"BD06B LED Bubble Ring",specifications:"Hava motoru gerektiren, daldırılabilir sabit renkli LED hava halkası",requiresAirPump:true,sourceUrl:"https://www.resun-china.com/h-pd-176.html",verifiedAt:"2026-08-27"},
  {id:"resun-bd06c",category:"lighting",brand:"Resun",model:"BD06C LED Bubble Ring",specifications:"Hava motoru gerektiren, otomatik renk değiştiren daldırılabilir LED hava halkası",requiresAirPump:true,sourceUrl:"https://www.resun-china.com/h-pd-176.html",verifiedAt:"2026-08-27"},
  {id:"resun-as301",category:"other",brand:"Resun",model:"AS301 Air Stone",specifications:"BD06 LED hava halkasıyla ayrı kullanılabilen hava taşı",requiresAirPump:true,sourceUrl:"https://www.resun-china.com/h-pd-176.html",verifiedAt:"2026-08-27"},
  {id:"resun-swh06",category:"other",brand:"Resun",model:"SWH06 Hydrometer",specifications:"Kabarcık etkisini azaltan patentli su kanallı deniz suyu hidrometresi · 148 × 112 × 35 mm",sourceUrl:"https://www.resun-china.com/h-pd-175.html",verifiedAt:"2026-08-27"},
  {id:"resun-swh05",category:"other",brand:"Resun",model:"SWH05 Hydrometer",specifications:"0,001 özgül ağırlık hassasiyetli deniz suyu hidrometresi · 100 × 100 mm",sourceUrl:"https://www.resun-china.com/h-pd-180.html",verifiedAt:"2026-08-27"},
  {id:"resun-swh04",category:"other",brand:"Resun",model:"SWH04 Hydrometer",specifications:"0,001 özgül ağırlık hassasiyetli deniz suyu hidrometresi · 85 × 110 mm",sourceUrl:"https://www.resun-china.com/h-pd-180.html",verifiedAt:"2026-08-27"},
  {id:"resun-fmc-mini",category:"other",brand:"Resun",model:"FMC-Mini",specifications:"Yüzen neodimyum mıknatıslı cam temizleyici · 45 × 25 × 42 mm · cam/akrilik 4 mm'ye kadar",sourceUrl:"https://www.resun-china.com/h-pd-302.html",verifiedAt:"2026-08-27"},
  {id:"resun-fmc-s",category:"other",brand:"Resun",model:"FMC-S",specifications:"Yüzen neodimyum mıknatıslı cam temizleyici · 63 × 33 × 52 mm · cam 8 mm'ye kadar",sourceUrl:"https://www.resun-china.com/h-pd-302.html",verifiedAt:"2026-08-27"},
  {id:"resun-fmc-m",category:"other",brand:"Resun",model:"FMC-M",specifications:"Yüzen neodimyum mıknatıslı cam temizleyici · 100 × 38 × 58 mm · cam 10 mm'ye kadar",sourceUrl:"https://www.resun-china.com/h-pd-302.html",verifiedAt:"2026-08-27"},
  {id:"resun-magblade-series",category:"other",brand:"Resun",model:"MagBlade Floating Cleaner Series",specifications:"Yüzen, plastik kazıyıcı bıçaklı mıknatıslı akvaryum cam temizleyici serisi · model seçenekleri metin olarak yayımlanmamış",sourceUrl:"https://www.resun-china.com/h-pd-400.html",verifiedAt:"2026-08-27"},
  {id:"resun-nf09-s",category:"other",brand:"Resun",model:"NF09-S",specifications:"Cam ve akrilik için değiştirilebilir pedli mıknatıslı temizleyici · 59 × 31 mm ped · 6 mm'ye kadar",sourceUrl:"https://www.resun-china.com/h-pd-169.html",verifiedAt:"2026-08-27"},
  {id:"resun-nf09-m",category:"other",brand:"Resun",model:"NF09-M",specifications:"Cam ve akrilik için değiştirilebilir pedli mıknatıslı temizleyici · 95 × 37 mm ped · 8 mm'ye kadar",sourceUrl:"https://www.resun-china.com/h-pd-169.html",verifiedAt:"2026-08-27"},
  {id:"resun-nf09-l",category:"other",brand:"Resun",model:"NF09-L",specifications:"Cam ve akrilik için değiştirilebilir pedli mıknatıslı temizleyici · 113 × 46 mm ped · 15 mm'ye kadar",sourceUrl:"https://www.resun-china.com/h-pd-169.html",verifiedAt:"2026-08-27"},
];

const resunLpAdditional:EquipmentProfile[]=[
  {id:"resun-lp20",category:"air_pump",brand:"Resun",model:"LP-20",specifications:"Düşük sesli üretim tipi hava motoru · 1500 L/saat · 17 W",ratedFlowLph:1500,powerW:17,sourceUrl:"https://www.isw.co.id/pompa-resun",verifiedAt:"2026-08-18"},
  {id:"resun-lp40",category:"air_pump",brand:"Resun",model:"LP-40",specifications:"Düşük sesli üretim tipi hava motoru · 3000 L/saat · 35 W",ratedFlowLph:3000,powerW:35,sourceUrl:"https://www.isw.co.id/pompa-resun",verifiedAt:"2026-08-18"},
];

const resunAutomaticFeeders:EquipmentProfile[]=[
  {id:"resun-af2003",category:"other",brand:"Resun",model:"AF2003",specifications:"Otomatik yemleme makinesi · granül, stick ve pul yemlerle uyumlu",sourceUrl:"https://atakanpetshop.com/resun-af2003-otomatik-yemleme-makinesi",verifiedAt:"2026-08-25"},
  {id:"resun-af2005",category:"other",brand:"Resun",model:"AF2005",specifications:"Otomatik yemleme makinesi · günde 4 öğüne kadar · 12/24 saat ayarı · 2 AA pil",sourceUrl:"https://atakanpetshop.com/resun-af2005-otomatik-yemleme-makinasi",verifiedAt:"2026-08-25"},
  {id:"resun-af2005d",category:"other",brand:"Resun",model:"AF2005D",specifications:"Dijital göstergeli otomatik yemleme makinesi · 2 adet AA pille çalışır",sourceUrl:"https://atakanpetshop.com/resun",verifiedAt:"2026-08-25"},
  {id:"resun-af2009d",category:"other",brand:"Resun",model:"AF2009D",specifications:"Dijital otomatik yemleme makinesi · günde 4 öğüne kadar programlama · LCD ekran",sourceUrl:"https://atakanpetshop.com/resun-af2009d-otomatik-yemleme-makinesi",verifiedAt:"2026-08-25"},
  {id:"resun-af2020",category:"other",brand:"Resun",model:"AF2020",specifications:"Otomatik yemleme makinesi · 3 otomatik besleme seçeneği · manuel besleme · USB veya pil",sourceUrl:"https://www.akvaryumexpress.com/resun-af2020-otomatik-yemleme-makinasi",verifiedAt:"2026-08-25"},
];

const resunCurrentCareAccessories:EquipmentProfile[]=[
  {id:"resun-manuel-dip-sifonu",category:"other",brand:"Resun",model:"Manuel Dip Sifonu",specifications:"Elle çalışan akvaryum dip temizleme sifonu",sourceUrl:"https://malawiizmir.com/resun-manuel-dip-sifonu",verifiedAt:"2026-08-26"},
  {id:"resun-mb-s",category:"other",brand:"Resun",model:"MB-S Mıknatıslı Cam Sileceği",specifications:"Küçük boy mıknatıslı akvaryum cam temizleyici",sourceUrl:"https://malawiizmir.com/resun-miknatisli-cam-silecek-mb-s",verifiedAt:"2026-08-26"},
  {id:"resun-mb-l",category:"other",brand:"Resun",model:"MB-L Mıknatıslı Cam Sileceği",specifications:"Büyük boy mıknatıslı akvaryum cam temizleyici",sourceUrl:"https://malawiizmir.com/resun-miknatisli-silecek-mb-l-large",verifiedAt:"2026-08-26"},
  {id:"resun-rst04",category:"other",brand:"Resun",model:"RST04 Cam Termometre",specifications:"Hassas cam termometre",sourceUrl:"https://malawiizmir.com/resun-rst04-akvaryum-cam-derece-hassas",verifiedAt:"2026-08-26"},
];

const eheimCurrentPumpsAndFeeding: EquipmentProfile[] = [
  ...([
    ["300",170,300,7,0.6,true],
    ["600",250,600,7,1,true],
    ["1000",400,1000,15,1.4,true],
    ["2100",1400,2100,38,2.4,true],
    ["3000",1800,3000,55,2.7,true],
    ["5000",5000,5000,70,3.6,false],
    ["9000",9000,9000,80,3.7,false],
    ["12000",12000,12000,110,4.2,false],
    ["16000",16000,16000,160,4.5,false],
  ] as const).map(([model,minFlow,maxFlow,powerW,headM,adjustableFlow]): EquipmentProfile => ({
    id:`eheim-compacton-${model}`,
    category:"other",
    brand:"Eheim",
    model:`compactON ${model}`,
    specifications:`Tatlı/deniz suyu sirkülasyon pompası · ${minFlow===maxFlow?`${maxFlow} L/saat`:`${minFlow}–${maxFlow} L/saat`} · ${powerW} W · ${headM} m azami basma yüksekliği${adjustableFlow?" · ayarlanabilir":""}`,
    ratedFlowLph:maxFlow,
    powerW,
    adjustableFlow,
    sourceUrl:`https://eheim.com/en_GB/aquatics/technology/pumps/compacton/compacton-${model}`,
    verifiedAt:"2026-09-27",
  })),
  ...([
    ["3500",1500,3500,2.5],
    ["6500",3500,6500,6],
    ["9500",6500,9500,12],
  ] as const).map(([model,minFlow,maxFlow,powerW]): EquipmentProfile => ({
    id:`eheim-streamon-plus-${model}`,
    category:"other",
    brand:"Eheim",
    model:`streamON+ ${model}`,
    specifications:`Tatlı/deniz suyu için ayarlanabilir sirkülasyon pompası · ${minFlow}–${maxFlow} L/saat · ${powerW} W · mıknatıslı 3D yönlendirme`,
    ratedFlowLph:maxFlow,
    powerW,
    adjustableFlow:true,
    sourceUrl:`https://eheim.com/en_GB/aquatics/technology/streaming-pumps/streamon/streamonplus-${model}`,
    verifiedAt:"2026-09-27",
  })),
  {
    id:"eheim-skim350",
    category:"filter",
    brand:"Eheim",
    model:"skim350",
    specifications:"Tatlı/deniz suyu için motorlu yüzey süpürücü · 5 W · 350 litreye kadar · üretici debi yayımlamıyor · ana biyolojik filtrenin yerine geçmez",
    powerW:5,
    recommendedMaxL:350,
    auxiliaryFiltration:true,
    sourceUrl:"https://eheim.com/en_GB/aquatics/accessories/cleaning/surface-skimmer/skim350",
    verifiedAt:"2026-09-27",
  },
  {
    id:"eheim-autofeeder",
    category:"other",
    brand:"Eheim",
    model:"autofeeder",
    specifications:"Pilli otomatik yemleyici · yaklaşık 100 ml havalandırmalı tek hazne · çift yemleme programı · düşük pil uyarısı",
    sourceUrl:"https://eheim.com/en_GB/aquatics/accessories/feeding/autofeeder/autofeeder",
    verifiedAt:"2026-09-27",
  },
  {
    id:"eheim-autofeeder-plus",
    category:"other",
    brand:"Eheim",
    model:"autofeeder+",
    specifications:"Wi-Fi kontrollü otomatik yemleyici · yaklaşık 125 ml havalandırmalı hazne · 3 W · yem seviyesi ve aşırı besleme koruması",
    powerW:3,
    sourceUrl:"https://eheim.com/en_GB/aquatics/accessories/feeding/autofeeder/eheim-autofeeder",
    verifiedAt:"2026-09-27",
  },
  {
    id:"eheim-twinfeeder",
    category:"other",
    brand:"Eheim",
    model:"TWINfeeder",
    specifications:"İki ayrı programlanabilir ve havalandırmalı yem haznesi · 2 × 80 ml · granül, stick, pellet ve pul yem uyumlu",
    sourceUrl:"https://eheim.com/en_GB/aquatics/accessories/feeding/",
    additionalSourceUrls:["https://eheim.com/media/13/1b/7b/1757670009/EHEIM_Haendlerkatalog_UK.pdf"],
    verifiedAt:"2026-09-27",
  },
  {
    id:"eheim-feedingstation",
    category:"other",
    brand:"Eheim",
    model:"feedingSTATION",
    specifications:"Yemi su altında sabit noktaya ileten pasif besleme istasyonu · autofeeder, turtlefeeder ve TWINfeeder uyumlu",
    passiveComponent:true,
    sourceUrl:"https://eheim.com/en_GB/aquatics/accessories/feeding/feedingstation/feedingstation",
    verifiedAt:"2026-09-27",
  },
];

const eheimCurrentSmartEquipment: EquipmentProfile[] = [
  ...([
    [150,200,300],
    [200,300,400],
    [250,400,600],
    [300,600,1000],
  ] as const).map(([powerW,recommendedMinL,recommendedMaxL]): EquipmentProfile => ({
    id:`eheim-thermocontrol-plus-e-${powerW}`,
    category:"heater",
    brand:"Eheim",
    model:`thermocontrol+ e ${powerW}`,
    specifications:`Wi-Fi kontrollü elektronik ısıtıcı · ${powerW} W · ${recommendedMinL}–${recommendedMaxL} L · 18–32 °C · ±0,5 °C kontrol · IPX8 · kuru çalışma koruması`,
    powerW,
    recommendedMinL,
    recommendedMaxL,
    sourceUrl:`https://eheim.com/en_GB/aquatics/technology/aquarium-heaters/thermocontrol-e/thermocontrol-e-${powerW}`,
    verifiedAt:"2026-09-27",
  })),
  ...([
    [500,11,300,500],
    [800,11,400,800],
    [1500,19,700,1500],
    [2000,24,1200,2000],
  ] as const).map(([model,powerW,recommendedMinL,recommendedMaxL]): EquipmentProfile => ({
    id:`eheim-reeflexuv-plus-e-${model}`,
    category:"uv",
    brand:"Eheim",
    model:`reeflexUV+e ${model}`,
    specifications:`Wi-Fi kontrollü UV berraklaştırıcı · ${powerW} W · ${recommendedMinL}–${recommendedMaxL} L · tatlı ve deniz suyu · reflektör teknolojisi · açılınca otomatik kapanma`,
    powerW,
    recommendedMinL,
    recommendedMaxL,
    sourceUrl:`https://eheim.com/en_GB/aquatics/technology/uv-sterilizer/reeflexuv-e/reeflexuv-e-${model}`,
    verifiedAt:"2026-09-27",
  })),
];

const eheimCurrentInternalAndHangOnFilters: EquipmentProfile[] = [
  ...([
    ["75",150,380,2.5,75,0.24,1],
    ["130",220,570,3,130,0.4,3],
    ["200",320,760,4,200,0.65,4],
  ] as const).map(([model,minFlow,maxFlow,powerW,recommendedMaxL,filterVolumeL,mediaCartridges]): EquipmentProfile => ({
    id:`eheim-liberty-${model}`,
    category:"filter",
    brand:"Eheim",
    model:`LiBERTY ${model}`,
    specifications:`Ayarlanabilir askı filtre · ${minFlow}–${maxFlow} L/saat · ${powerW} W · ${recommendedMaxL} litreye kadar · ${filterVolumeL} L filtre hacmi · ${mediaCartridges} filtre kartuşu`,
    ratedFlowLph:maxFlow,
    powerW,
    recommendedMaxL,
    adjustableFlow:true,
    sourceUrl:`https://eheim.com/en_GB/aquatics/technology/hang-on-filters/liberty/liberty-${model}`,
    additionalSourceUrls:["https://eheim.com/media/63/10/g0/1757671181/EHEIM_Haendlerkatalog_DE.pdf"],
    verifiedAt:String(model) === "75" ? "2026-11-09" : "2026-09-27",
  })),
  {
    id:"eheim-miniup",
    category:"filter",
    brand:"Eheim",
    model:"miniUP",
    specifications:"Nano akvaryum iç filtresi · 300 L/saat · 5 W · 25–30 L · 0,5 m azami basma yüksekliği · 78,9 cm³ filtre hacmi · tatlı/deniz suyu",
    ratedFlowLph:300,
    powerW:5,
    recommendedMinL:25,
    recommendedMaxL:30,
    sourceUrl:"https://eheim.com/en_GB/aquatics/technology/internal-filters/mini/miniup",
    additionalSourceUrls:["https://eheim.com/media/pdf/0d/57/32/EHEIM_Haendlerkatalog_GB_0823.pdf"],
    verifiedAt:"2026-09-27",
  },
  ...([
    ["60",160,300,30,60,0.16],
    ["160",210,440,60,160,0.24],
    ["200",210,440,100,200,0.32],
  ] as const).map(([model,minFlow,maxFlow,recommendedMinL,recommendedMaxL,filterVolumeL]): EquipmentProfile => ({
    id:`eheim-aqua-${model}`,
    category:"filter",
    brand:"Eheim",
    model:`aqua ${model}`,
    specifications:`Ayarlanabilir modüler köşe iç filtresi · ${minFlow}–${maxFlow} L/saat · ${recommendedMinL}–${recommendedMaxL} L · ${filterVolumeL} L filtre hacmi · tatlı/deniz suyu · güncel ürün sayfası 4 W, eski resmî bayi kataloğu ${model === "60" ? "4,5" : "4,7"} W yayımladığı için güç alanı kesinleştirilmedi`,
    ratedFlowLph:maxFlow,
    recommendedMinL,
    recommendedMaxL,
    adjustableFlow:true,
    sourceUrl:`https://eheim.com/en_GB/aquatics/technology/internal-filters/aqua/aqua-${model}`,
    additionalSourceUrls:["https://eheim.com/media/pdf/53/79/g0/EHEIM_Haendlerkatalog_GB.pdf"],
    verifiedAt:"2026-09-27",
  })),
  {
    id:"eheim-aquacorner-60",
    category:"filter",
    brand:"Eheim",
    model:"aquaCorner 60",
    specifications:"Karides ve yavru balık güvenliği için ayarlı emişli köşe iç filtresi · 200 L/saat · 5 W · 10–60 L · 0,4 m azami basma yüksekliği · 140 cm³ filtre hacmi · tatlı/deniz suyu",
    ratedFlowLph:200,
    powerW:5,
    recommendedMinL:10,
    recommendedMaxL:60,
    adjustableFlow:true,
    sourceUrl:"https://eheim.com/en_GB/aquatics/technology/internal-filters/aquacorner/aquacorner-60",
    additionalSourceUrls:["https://eheim.com/media/63/10/g0/1757671181/EHEIM_Haendlerkatalog_DE.pdf"],
    verifiedAt:"2026-09-27",
  },
  {
    id:"eheim-powerline-200",
    category:"filter",
    brand:"Eheim",
    model:"PowerLine 200",
    specifications:"Modüler güçlü iç filtre · 600 L/saat · 10 W · 100–200 L · 1,5 m azami basma yüksekliği · 0,39 L filtre hacmi · ayarlanabilir hava difüzörü · tatlı/deniz suyu",
    ratedFlowLph:600,
    powerW:10,
    recommendedMinL:100,
    recommendedMaxL:200,
    sourceUrl:"https://eheim.com/en_GB/aquatics/technology/internal-filters/powerline/powerline-200",
    verifiedAt:"2026-09-27",
  },
  {
    id:"eheim-powerline-xl",
    category:"filter",
    brand:"Eheim",
    model:"PowerLine XL",
    specifications:"Modüler güçlü iç filtre · 1200 L/saat · 28 W · 200 L ve üzeri · üretici üst hacim sınırı yayımlamıyor · 2 m azami basma yüksekliği · 0,7 L filtre hacmi · ayarlanabilir hava difüzörü · tatlı/deniz suyu",
    ratedFlowLph:1200,
    powerW:28,
    recommendedMinL:200,
    sourceUrl:"https://eheim.com/en_GB/aquatics/technology/internal-filters/powerline/powerline-xl",
    verifiedAt:"2026-09-27",
  },
  ...([
    ["40",20,40],
    ["60",30,60],
  ] as const).map(([model,recommendedMinL,recommendedMaxL]): EquipmentProfile => ({
    id:`eheim-aquacompact-${model}`,
    category:"filter",
    brand:"Eheim",
    model:`aquacompact ${model}`,
    specifications:`Küçük açık akvaryumlar için kendinden emişli kompakt dış filtre · ${recommendedMinL}–${recommendedMaxL} L · 6 mm'ye kadar cama asılır · ayarlanabilir/kapatılabilir akış · kaba, ince ve biyolojik medya dâhil · üreticinin güncel ürün sayfasında debi ve güç yayımlanmıyor`,
    recommendedMinL,
    recommendedMaxL,
    adjustableFlow:true,
    sourceUrl:`https://eheim.com/en_GB/aquatics/technology/external-filters/aquacompact/eheim-aquacompact-${model}`,
    verifiedAt:"2026-09-27",
  })),
  {
    id:"eheim-airfilter",
    category:"filter",
    brand:"Eheim",
    model:"Airfilter",
    specifications:"Harici hava motoruyla çalışan modüler iç filtre · tatlı/deniz suyu · üreticinin güncel ürün sayfasında debi, güç veya akvaryum hacmi yayımlanmıyor",
    requiresAirPump:true,
    sourceUrl:"https://eheim.com/en_GB/aquatics/technology/internal-filters/airfilter/",
    verifiedAt:"2026-09-27",
  },
  {
    id:"eheim-classicvario-plus-e-250",
    category:"filter",
    brand:"Eheim",
    model:"classicVARIO+e 250",
    specifications:"Wi-Fi kontrollü BLDC motorlu dış filtre · 510 L/saat azami pompa çıkışı · 1,7–9,8 W · 50–250 L · 3 L filtre hacmi · 1,8 m azami basma yüksekliği · tatlı/deniz suyu",
    ratedFlowLph:510,
    powerW:9.8,
    recommendedMinL:50,
    recommendedMaxL:250,
    adjustableFlow:true,
    sourceUrl:"https://eheim.com/ca_CA/aquatics/technology/external-filters/eheim-classicvario-e-250",
    verifiedAt:"2026-09-27",
  },
  {
    id:"eheim-professionel-4e-plus-350",
    category:"filter",
    brand:"Eheim",
    model:"Professionel 4e+ 350 (2274 · arşiv / stoklarla sınırlı)",
    specifications:"Elektronik dış filtre · 1500 L/saat azami pompa çıkışı · 10–35 W · 180–350 L · 5 L filtre hacmi · 7,4 L hazne · 2,2 m azami basma yüksekliği · üç filtre sepeti · 398 × 238 × 244 mm · 16/22 mm hortum · Eheim güncel yedek parça belgesinde pompa kafası stoklarla sınırlı olarak işaretli",
    ratedFlowLph:1500,
    powerW:35,
    recommendedMinL:180,
    recommendedMaxL:350,
    adjustableFlow:true,
    sourceUrl:"https://eheim.com/media/f2/c0/c3/1737846480/7992030_EHEIM_Haendlerkatalog_F_2019-20_0320.pdf",
    additionalSourceUrls:["https://eheim.com/media/pdf/bb/02/93/2274_prof_4e-_GB.pdf","https://eheim.com/media/55/3f/ed/1757694392/EHEIM_Ersatzteilliste_D.pdf"],
    verifiedAt:"2026-09-28",
  },
  ...([
    ["250T",950,12,120,250,3.5,"professionel-4plus-250t"],
    ["350T",1050,16,180,350,5,"professionel-4plus-350t"],
  ] as const).map(([model,ratedFlowLph,powerW,recommendedMinL,recommendedMaxL,filterVolumeL,path]): EquipmentProfile => ({
    id:`eheim-professionel-4plus-${model.toLowerCase()}`,
    category:"filter",
    brand:"Eheim",
    model:`Professionel 4+ ${model}`,
    specifications:`210 W entegre ısıtıcılı tatlı su dış filtresi · ${ratedFlowLph} L/saat · ${powerW} W pompa · ${recommendedMinL}–${recommendedMaxL} L · ${filterVolumeL} L filtre hacmi · Xtender · ayarlanabilir akış`,
    ratedFlowLph,
    powerW,
    integratedHeaterW:210,
    recommendedMinL,
    recommendedMaxL,
    adjustableFlow:true,
    sourceUrl:`https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-4/${path}`,
    verifiedAt:"2026-09-27",
  })),
  {
    id:"eheim-professionel-5e-600t",
    category:"filter",
    brand:"Eheim",
    model:"Professionel 5e 600T",
    specifications:"Wi-Fi kontrollü 210 W entegre ısıtıcılı tatlı su dış filtresi · 1850 L/saat azami pompa çıkışı · 10–35 W pompa · 300–600 L · 8 L filtre hacmi",
    ratedFlowLph:1850,
    powerW:35,
    integratedHeaterW:210,
    recommendedMinL:300,
    recommendedMaxL:600,
    adjustableFlow:true,
    sourceUrl:"https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/professionel-5e-600t",
    verifiedAt:"2026-09-27",
  },
];

const fluvalCurrentPSeriesHeaters: EquipmentProfile[] = ([
  [10,10],
  [25,25],
  [50,50],
] as const).map(([powerW,recommendedMaxL])=>({
  id:`fluval-p${powerW}`,category:"heater" as const,brand:"Fluval",model:`P${powerW}`,
  specifications:`24–26 °C ön ayarlı, kırılmaz polimer gövdeli tam dalgıç nano ısıtıcı · ${powerW} W · ${recommendedMaxL} litreye kadar · tatlı/deniz suyu`,
  powerW,recommendedMaxL,sourceUrl:"https://fluvalaquatics.com/us/shop/heating/heaters",verifiedAt:"2026-09-28",
}));

const fluvalCurrentPumpsAndSkimmers: EquipmentProfile[] = [
  ...([
    [1,1000,3.5,60],
    [2,1600,4,100],
    [3,2800,5,200],
    [4,5200,7,350],
  ] as const).map(([model,ratedFlowLph,powerW,recommendedMaxL])=>({
    id:`fluval-cp${model}`,category:"other" as const,brand:"Fluval",model:`CP${model} Circulation Pump`,
    specifications:`Tatlı/deniz suyu sirkülasyon pompası · ${ratedFlowLph} L/saat · ${powerW} W · ${recommendedMaxL} litreye kadar · 270° yönlendirilebilir akış · filtrasyon sağlamaz`,
    ratedFlowLph,powerW,recommendedMaxL,adjustableFlow:true,sourceUrl:"https://fluvalaquatics.com/us/shop/product/cp-series-pumps",verifiedAt:"2026-09-28",
  })),
  {id:"fluval-sk400",category:"filter",brand:"Fluval",model:"SK400 Surface Skimmer",specifications:"Motorlu yüzey süpürücü ve yardımcı ince sünger filtrasyonu · 3,3 W · 400 litreye kadar · ayarlanabilir debi ve emiş · ana biyolojik filtre yerine geçmez",powerW:3.3,recommendedMaxL:400,adjustableFlow:true,auxiliaryFiltration:true,sourceUrl:"https://fluvalaquatics.com/us/shop/product/sk400-surface-skimmer-up-to-105-us-gal-400-l",verifiedAt:"2026-09-28"},
  {id:"fluval-surface-skimmer-05-07",category:"other",brand:"Fluval",model:"Surface Skimmer — 05/06/07 Series",specifications:"Fluval 05/06/07 serisi dış filtrelere uyan yüzey süpürücü · suyu akvaryumun yüzeyinden çeker, yüzey filmini giderir · metal parça içermez",passiveComponent:true,sourceUrl:"https://fluvalaquatics.com/us/shop/product/surface-skimmer",verifiedAt:"2026-09-28"},
  {id:"fluval-ac-surface-skimmer-20-50",category:"other",brand:"Fluval",model:"Add-On Surface Skimmer — AC20/AC30/AC50",specifications:"Fluval AC ve AquaClear AC20/AC30/AC50 askı filtrelerine uyan yüzey süpürücü · filtrenin emiş borusuna geçirilerek takılır · filtrenin ek emişi olarak çalışır · kendinden seviyelenen şamandıra",passiveComponent:true,sourceUrl:"https://fluvalaquatics.com/us/shop/product/add-on-surface-skimmer-for-aquaclear-ac20-ac30-ac50-power-filter",verifiedAt:"2026-09-28"},
  {id:"fluval-ac-surface-skimmer-70-110",category:"other",brand:"Fluval",model:"Add-On Surface Skimmer — AC70/AC110",specifications:"Fluval AC ve AquaClear AC70/AC110 askı filtrelerine uyan yüzey süpürücü · filtrenin emiş borusuna geçirilerek takılır · filtrenin ek emişi olarak çalışır · kendinden seviyelenen şamandıra",passiveComponent:true,sourceUrl:"https://fluvalaquatics.com/us/shop/product/add-on-surface-skimmer-for-aquaclear-ac70-ac110-power-filter",verifiedAt:"2026-09-28"},
  {id:"fluval-sp4",category:"other",brand:"Fluval",model:"SP4 Aquarium Pump",specifications:"Tatlı/deniz suyu için içten veya dıştan tesisatlı Smart-Pump sump/devirdaim pompası · 7500 L/saat azami debi · 90 W · 3,6 m azami basma yüksekliği · filtrasyon sağlamaz",ratedFlowLph:7500,powerW:90,sourceUrl:"https://fluvalaquatics.com/us/shop/product/sp4-aquarium-pump-up-to-1822-us-gph-6900-lph",additionalSourceUrls:["https://fluvalaquatics.com/us/manuals/Fluval_14335-14337-14339_SP-Series_Pump_Manual.pdf"],verifiedAt:"2026-09-28"},
  {id:"fluval-sp6",category:"other",brand:"Fluval",model:"SP6 Aquarium Pump",specifications:"Tatlı/deniz suyu için içten veya dıştan tesisatlı Smart-Pump sump/devirdaim pompası · 12300 L/saat azami debi · 100 W · 3,7 m azami basma yüksekliği · filtrasyon sağlamaz",ratedFlowLph:12300,powerW:100,sourceUrl:"https://fluvalaquatics.com/us/shop/product/sp6-aquarium-pump-up-to-3434-us-gph-13000-lph",additionalSourceUrls:["https://fluvalaquatics.com/us/manuals/Fluval_14335-14337-14339_SP-Series_Pump_Manual.pdf"],verifiedAt:"2026-09-28"},
  {id:"fluval-ps1",category:"other",brand:"Fluval",model:"PS1 Protein Skimmer",specifications:"170 litreye kadar deniz akvaryumu protein skimmer'ı · ayarlanabilir toplama kabı ve hava akışı · yüzey filmi temizlemez · ana biyolojik filtre yerine geçmez",recommendedMaxL:170,adjustableFlow:true,sourceUrl:"https://fluvalaquatics.com/us/shop/product/ps1-protein-skimmer-up-to-45-us-gal-170-l",additionalSourceUrls:["https://fluvalaquatics.com/us/manuals/Fluval_14325_Protein-Skimmer_Manual.pdf"],verifiedAt:"2026-09-28"},
  {id:"fluval-ps2",category:"other",brand:"Fluval",model:"PS2 Mini Protein Skimmer",specifications:"20–80 L deniz ve resif akvaryumu protein skimmer'ı · 8 W · 0,19 L toplama kabı · ayarlanabilir hava ve su seviyesi · yüzey filmi temizlemez · ana biyolojik filtre yerine geçmez",powerW:8,recommendedMinL:20,recommendedMaxL:80,adjustableFlow:true,sourceUrl:"https://fluvalaquatics.com/us/shop/product/ps2-mini-protein-skimmer-up-to-20-us-gal-80-l",additionalSourceUrls:["https://fluvalaquatics.com/manuals/714-AQ-FL%20Mini%20Skimmer%20MANUAL_ENG.pdf"],verifiedAt:"2026-09-28"},
  {id:"fluval-uvc-inline-a198",category:"uv",brand:"Fluval",model:"UVC In-Line Clarifier (A198)",specifications:"07/06 serisi ve 16 mm çıkış hortumlu dış filtrelere bağlanan UV-C berraklaştırıcı · 3 W CCFL · azami 930 L/saat akış · 400 litreye kadar · 4–24 saat zamanlayıcı · FX serisiyle uyumlu değildir · ana biyolojik filtre yerine geçmez",ratedFlowLph:930,powerW:3,integratedUvcW:3,recommendedMaxL:400,sourceUrl:"https://fluvalaquatics.com/us/shop/product/uvc-in-line-clarifier-series",additionalSourceUrls:["https://fluvalaquatics.com/us/shop/product/uvc-in-line-clarifier-a198","https://fluvalaquatics.com/manuals/A203_UVC_Manual_INT_Jan_8_21_AP_WEB.pdf"],verifiedAt:"2026-09-28"},
  {id:"fluval-fx-uvc-inline-a199",category:"uv",brand:"Fluval",model:"FX UVC In-Line Clarifier (A199)",specifications:"FX2/FX4/FX6 ve adaptörle 16 mm çıkış hortumlu dış filtrelere bağlanan UV-C berraklaştırıcı · 6 W CCFL · azami 2130 L/saat filtre dolaşımı · 1500 litreye kadar · IP44 · ana biyolojik filtre yerine geçmez",ratedFlowLph:2130,powerW:6,integratedUvcW:6,recommendedMaxL:1500,sourceUrl:"https://fluvalaquatics.com/us/shop/product/fx-uvc-in-line-clarifier-series",additionalSourceUrls:["https://fluvalaquatics.com/us/shop/product/fx-uvc-in-line-clarifier","https://fluvalaquatics.com/manuals/FX_UVC_In-Line_Clarifier_ENGLISH.pdf"],verifiedAt:"2026-09-28"},
];

// Veri sprinti E4 (2026-11-14): Atman, Hailea, Hydor, Jebo (Lifetech) ve Venusaqua. Değerler yalnız kabul edilen yerel mağazaların ürün
// sayfalarının başlığından, açıklamasından ya da teknik tablosundan okundu (docs/DATA_SOURCES.md, "Ekipman değerleri için özel kural"; karar 0019,
// 3. madde). Kabul edilen mağazalar ya da aynı sayfanın başlığı ile açıklaması bir alanı farklı yazıyorsa o alan kullanılmadı ve fark açıklamada
// yazılı. Hava debisi L/dakika yazıldıysa ×60 ile L/saate çevrildi; çok çıkışlıda çıkışlar toplandı. Çikletist Pet Shop dışarıdan 403 verdiği için
// kullanılmadı. Jebo ürünleri katalogdaki düzene uyarak "Lifetech" markasında, "Jebo …" model adıyla durur.
const e4VerifiedAt = "2026-11-14";
const e4Malawi = "https://malawiizmir.com/";
const e4Aquarubi = "https://aquarubi.com/";
const e4Betta = "https://bettamarketim.com.tr/";
const e4Express = "https://www.akvaryumexpress.com/";
const e4Atakan = "https://atakanpetshop.com/";
const e4ShopEquipment: EquipmentProfile[] = ([
  // Atman
  {id:"atman-at-3335s",category:"filter",brand:"Atman",model:"AT-3335 S",specifications:"Dış filtre · 760 L/saat · 10 W · 40–100 litre",ratedFlowLph:760,powerW:10,recommendedMinL:40,recommendedMaxL:100,sourceUrl:`${e4Malawi}atman-3335-s-pompali-dis-filtre-760-l-h`},
  {id:"atman-at-3336s",category:"filter",brand:"Atman",model:"AT-3336 S",specifications:"Dış filtre · 760 L/saat · 10 W",ratedFlowLph:760,powerW:10,sourceUrl:`${e4Malawi}atman-3336-s-pompali-dis-filtre-760-l-h`},
  {id:"atman-at-3337s",category:"filter",brand:"Atman",model:"AT-3337 S",specifications:"Dış filtre · 1500 L/saat · 18 W · 100–300 litre",ratedFlowLph:1500,powerW:18,recommendedMinL:100,recommendedMaxL:300,sourceUrl:`${e4Malawi}atman-3337-s-pompali-dis-filtre-1500-l-h`},
  {id:"atman-at-3338s",category:"filter",brand:"Atman",model:"AT-3338 S",specifications:"Dış filtre · 1500 L/saat · 18 W · 150–400 litre",ratedFlowLph:1500,powerW:18,recommendedMinL:150,recommendedMaxL:400,sourceUrl:`${e4Malawi}atman-3338-s-pompali-dis-filtre-1500-l-h`},
  {id:"atman-at-3335",category:"filter",brand:"Atman",model:"AT-3335",specifications:"İki sepetli dış filtre · 600 L/saat · 15 W",ratedFlowLph:600,powerW:15,sourceUrl:`${e4Malawi}atman-at-3335-dis-filtre`},
  {id:"atman-at-3336",category:"filter",brand:"Atman",model:"AT-3336",specifications:"Dış filtre · 800 L/saat · 20 W · 300–400 litre",ratedFlowLph:800,powerW:20,recommendedMinL:300,recommendedMaxL:400,sourceUrl:`${e4Malawi}atman-at-3336-dis-filtre`},
  {id:"atman-at-3337",category:"filter",brand:"Atman",model:"AT-3337",specifications:"Dış filtre · 1000 L/saat · 30 W",ratedFlowLph:1000,powerW:30,sourceUrl:`${e4Malawi}atman-at-3337-dis-filtre-1000-litre-saat`},
  {id:"atman-at-3338",category:"filter",brand:"Atman",model:"AT-3338",specifications:"Üç sepetli dış filtre · 1200 L/saat · 35 W",ratedFlowLph:1200,powerW:35,sourceUrl:`${e4Malawi}atman-at-3338-dis-filtre-1200-litre-saat`},
  {id:"atman-at-f102",category:"filter",brand:"Atman",model:"AT-F102",specifications:"İç filtre · 500 L/saat · 8 W",ratedFlowLph:500,powerW:8,sourceUrl:`${e4Malawi}atman-at-f102-ic-filtre`},
  {id:"atman-hf-0400",category:"filter",brand:"Atman",model:"HF-0400",specifications:"Askı şelale filtre · 400 L/saat",ratedFlowLph:400,sourceUrl:`${e4Malawi}atman-hf-0400-selale-filtre-400-litre-saat`},
  {id:"atman-hf-0600",category:"filter",brand:"Atman",model:"HF-0600",specifications:"Askı şelale filtre · 600 L/saat · 6 W",ratedFlowLph:600,powerW:6,sourceUrl:`${e4Malawi}atman-hf-0600-selale-filtre-600-litre-saat-6w`},
  {id:"atman-hf-0800",category:"filter",brand:"Atman",model:"HF-0800",aliases:["HF-800"],specifications:"Askı şelale filtre · 8,5 W · 180–250 litre · debi mağaza sayfasında çelişkili (başlık 900 L/saat, açıklama 930 L/saat)",powerW:8.5,recommendedMinL:180,recommendedMaxL:250,sourceUrl:`${e4Betta}atman-hf-800-selale-filtre-cift-gozlu-dev-selale-filtre`},
  {id:"atman-hp-8000",category:"air_pump",brand:"Atman",model:"HP-8000",specifications:"Hava motoru · 4200 L/saat · 47 W",ratedFlowLph:4200,powerW:47,sourceUrl:`${e4Malawi}atman-hp-8000-hava-motoru`},
  {id:"atman-hp-12000",category:"air_pump",brand:"Atman",model:"HP-12000",specifications:"Tek çıkışlı hava motoru · 6600 L/saat · 60 W",ratedFlowLph:6600,powerW:60,sourceUrl:`${e4Malawi}atman-hp-12000-hava-motoru`},
  // Hailea: hava motorları
  {id:"hailea-aco-6601",category:"air_pump",brand:"Hailea",model:"ACO-6601",specifications:"Tek çıkışlı hava motoru · 2,8 L/dakika (168 L/saat) · 2 W",ratedFlowLph:168,powerW:2,sourceUrl:`${e4Malawi}hailea-aco-6601-tek-cikisli-hava-motoru-2-8-litre-dakika`,additionalSourceUrls:[`${e4Aquarubi}hailea-aco-6601-tek-cikisli-hava-motoru`]},
  {id:"hailea-aco-6602",category:"air_pump",brand:"Hailea",model:"ACO-6602",specifications:"Ayarlanabilir tek çıkışlı hava motoru · 4 L/dakika (240 L/saat) · 2,5 W",ratedFlowLph:240,powerW:2.5,adjustableFlow:true,sourceUrl:`${e4Malawi}hailea-aco-6602-tek-cikisli-hava-motoru-4-litre-dakika`,additionalSourceUrls:[`${e4Aquarubi}hailea-aco-6602-tek-cikisli-hava-motoru`]},
  {id:"hailea-aco-6603",category:"air_pump",brand:"Hailea",model:"ACO-6603",specifications:"Çift çıkışlı hava motoru · toplam 420 L/saat (2 × 3,5 L/dakika) · 3 W",ratedFlowLph:420,powerW:3,sourceUrl:`${e4Malawi}hailea-aco-6603-iki-cikisli-hava-motoru-7-litre-dakika`,additionalSourceUrls:[`${e4Aquarubi}hailea-aco-6603-cift-cikisli-hava-motoru`]},
  {id:"hailea-aco-6604",category:"air_pump",brand:"Hailea",model:"ACO-6604",specifications:"Çift çıkışlı hava motoru · toplam 540 L/saat (2 × 4,5 L/dakika) · 4 W",ratedFlowLph:540,powerW:4,sourceUrl:`${e4Malawi}hailea-aco-6604-iki-cikisli-hava-motoru-9-litre-dakika`,additionalSourceUrls:[`${e4Aquarubi}hailea-aco-6604-cift-cikisli-hava-motoru`]},
  {id:"hailea-aco-9610",category:"air_pump",brand:"Hailea",model:"ACO-9610",specifications:"Dört çıkışlı hava motoru · 10 L/dakika (600 L/saat) · 10 W",ratedFlowLph:600,powerW:10,sourceUrl:`${e4Aquarubi}hailea-aco-9610-hava-motoru`,additionalSourceUrls:[`${e4Malawi}hailea-aco-9610-dort-ikisli-hava-motoru`]},
  {id:"hailea-aco-9620",category:"air_pump",brand:"Hailea",model:"ACO-9620",specifications:"Altı çıkışlı hava motoru · 14 L/dakika (840 L/saat) · 12 W",ratedFlowLph:840,powerW:12,sourceUrl:`${e4Malawi}hailea-aco-9620-6-cikisli-hava-motoru-14-l-m`,additionalSourceUrls:[`${e4Aquarubi}hailea-aco-9620-hava-motoru`]},
  {id:"hailea-aco-9630",category:"air_pump",brand:"Hailea",model:"ACO-9630",specifications:"Sekiz çıkışlı hava motoru · 300–2000 litre · debi ve güç kabul edilen mağazalarda çelişkili",recommendedMinL:300,recommendedMaxL:2000,capacityDataNote:"Aquarubi 1200 L/saat ve 10,5 W, Malawi İzmir 16 L/dakika ve 15 W yazıyor; kabul edilen mağazalar çeliştiği için debi ve güç otomatik hesapta kullanılmaz.",sourceUrl:`${e4Aquarubi}hailea-aco-9630-hava-motoru`,additionalSourceUrls:[`${e4Malawi}hailea-aco-9630-sekiz-cikisli-hava-motoru`]},
  {id:"hailea-hap-60",category:"air_pump",brand:"Hailea",model:"HAP-60",specifications:"Hava motoru · 60 L/dakika (3600 L/saat) · 45 W",ratedFlowLph:3600,powerW:45,sourceUrl:`${e4Aquarubi}hailea-hap-60-hava-motoru`},
  {id:"hailea-hap-80",category:"air_pump",brand:"Hailea",model:"HAP-80",specifications:"Hava motoru · 80 L/dakika (4800 L/saat) · 60 W",ratedFlowLph:4800,powerW:60,sourceUrl:`${e4Aquarubi}hailea-hap-80-hava-motoru`},
  {id:"hailea-hap-100",category:"air_pump",brand:"Hailea",model:"HAP-100",specifications:"Hava kompresörü · 100 L/dakika (6000 L/saat) · 80 W",ratedFlowLph:6000,powerW:80,sourceUrl:`${e4Malawi}hailea-hap-100-kompresor-100-litre-dakika-80-watt`,additionalSourceUrls:[`${e4Aquarubi}hailea-hap-100-hava-motoru`]},
  {id:"hailea-hap-120",category:"air_pump",brand:"Hailea",model:"HAP-120",specifications:"Hava kompresörü · 120 L/dakika (7200 L/saat) · 90 W",ratedFlowLph:7200,powerW:90,sourceUrl:`${e4Malawi}hailea-hap-120-kompresor-120-litre-dakika-90-watt`,additionalSourceUrls:[`${e4Aquarubi}hailea-hap-120-hava-motoru`]},
  // Hailea: filtreler
  {id:"hailea-hl-bt200",category:"filter",brand:"Hailea",model:"HL-BT200",aliases:["BT-200"],specifications:"İç filtre · 200 L/saat · 3 W · önerilen hacim kabul edilen mağazalarda çelişkili (Malawi İzmir 50 litreye kadar, Betta Marketim 60 litreye kadar)",ratedFlowLph:200,powerW:3,sourceUrl:`${e4Malawi}hailea-hl-bt200-selaleli-ic-filtre-200-litre-saat`,additionalSourceUrls:[`${e4Betta}hailea-bt-200-akvaryum-ic-filtre`,`${e4Aquarubi}hailea-hl-bt200-ic-filtre`]},
  {id:"hailea-hl-bt400",category:"filter",brand:"Hailea",model:"HL-BT400",aliases:["BT-400"],specifications:"İç filtre · 380 L/saat · 7 W · önerilen hacim kabul edilen mağazalarda çelişkili (Betta Marketim ve Aquarubi 50–110 litre, Malawi İzmir 100 litreye kadar)",ratedFlowLph:380,powerW:7,sourceUrl:`${e4Malawi}hailea-hl-bt400-selaleli-ic-filtre-380-litre-saat`,additionalSourceUrls:[`${e4Betta}hailea-bt-400-akvaryum-ic-filtre`,`${e4Aquarubi}hailea-hl-bt400-ic-filtre`]},
  {id:"hailea-hl-bt700",category:"filter",brand:"Hailea",model:"HL-BT700",aliases:["BT-700"],specifications:"İç filtre · 10 W · 250 litreye kadar · debi kabul edilen mağazalarda çelişkili (Betta Marketim ve Malawi İzmir 690 L/saat, Aquarubi 690–700 L/saat)",powerW:10,recommendedMaxL:250,sourceUrl:`${e4Betta}hailea-bt-700-akvaryum-ic-filtre`,additionalSourceUrls:[`${e4Malawi}hailea-hl-bt700-selaleli-ic-filtre-690-litre-saat`,`${e4Aquarubi}hailea-hl-bt700-ic-filtre`]},
  {id:"hailea-hl-bt1000",category:"filter",brand:"Hailea",model:"HL-BT1000",aliases:["BT-1000"],specifications:"İç filtre · 1000 L/saat · 20 W · 360 litreye kadar",ratedFlowLph:1000,powerW:20,recommendedMaxL:360,sourceUrl:`${e4Malawi}hailea-hl-bt1000-selaleli-ic-filtre-1000-litre-saat`,additionalSourceUrls:[`${e4Betta}hailea-bt-1000-akvaryum-ic-filtre`,`${e4Aquarubi}hailea-hl-bt1000-ic-filtre`]},
  {id:"hailea-rp-200",category:"filter",brand:"Hailea",model:"RP-200",aliases:["HL-RP200"],specifications:"Ayarlanabilir iç filtre · 50–200 L/saat · 3,5 W · 50–200 litre",ratedFlowLph:200,powerW:3.5,recommendedMinL:50,recommendedMaxL:200,adjustableFlow:true,sourceUrl:`${e4Malawi}hailea-hl-rp200-selaleli-ic-filtre-50---200-litre-saat`,additionalSourceUrls:[`${e4Betta}hailea-rp-200-akvaryum-ic-filtre`,`${e4Aquarubi}hailea-rp-200-ic-filtre`]},
  {id:"hailea-rp-400",category:"filter",brand:"Hailea",model:"RP-400",aliases:["HL-RP400"],specifications:"Ayarlanabilir iç filtre · 200–400 L/saat · 6 W · önerilen hacim kabul edilen mağazalarda çelişkili (Aquarubi 50–100 litre, Malawi İzmir 100–200 litre)",ratedFlowLph:400,powerW:6,adjustableFlow:true,sourceUrl:`${e4Malawi}hailea-hl-rp400-selaleli-ic-filtre-200---400-litre-saat`,additionalSourceUrls:[`${e4Betta}hailea-rp-400-akvaryum-ic-filtre`,`${e4Aquarubi}hailea-rp-400-ic-filtre`]},
  {id:"hailea-rp-500",category:"filter",brand:"Hailea",model:"RP-500",specifications:"İç filtre · 540 L/saat · 7 W · 200–400 litre",ratedFlowLph:540,powerW:7,recommendedMinL:200,recommendedMaxL:400,sourceUrl:`${e4Malawi}hailea-rp-500-ic-filtre-540-l-h`,additionalSourceUrls:[`${e4Aquarubi}hailea-rp-500-ic-filtre`]},
  {id:"hailea-rp-600",category:"filter",brand:"Hailea",model:"RP-600",aliases:["HL-RP600"],specifications:"Ayarlanabilir iç filtre · 250–500 L/saat · 6,5 W · 100–200 litre",ratedFlowLph:500,powerW:6.5,recommendedMinL:100,recommendedMaxL:200,adjustableFlow:true,sourceUrl:`${e4Malawi}hailea-hl-rp600-selaleli-ic-filtre-250---500-litre-saat`,additionalSourceUrls:[`${e4Betta}rp-600-hailea-akvaryum-ic-filtre`,`${e4Aquarubi}hailea-rp-600-ic-filtre`]},
  {id:"hailea-mv-200",category:"filter",brand:"Hailea",model:"MV-200",specifications:"Köşe iç filtre · 200 L/saat · 3,5 W · 50 litreye kadar",ratedFlowLph:200,powerW:3.5,recommendedMaxL:50,sourceUrl:`${e4Aquarubi}hailea-mv-200-kose-ic-filtre`,additionalSourceUrls:[`${e4Malawi}hailea-mv-200-kose-ic-filtre`]},
  {id:"hailea-uf-16p",category:"filter",brand:"Hailea",model:"UF-16P",specifications:"Hava motoruyla çalışan taban filtresi · 16 parça (14 × 7 cm) · 60 × 30 cm",requiresAirPump:true,sourceUrl:`${e4Malawi}hailea-uf-16p-taban-filtresi-60-x-30-cm-16-parca`,additionalSourceUrls:[`${e4Aquarubi}hailea-uf-16p-taban-filtresi`]},
  {id:"hailea-uf-24p",category:"filter",brand:"Hailea",model:"UF-24P",specifications:"Hava motoruyla çalışan taban filtresi · 24 parça (14 × 7 cm) · 90 × 30 cm",requiresAirPump:true,sourceUrl:`${e4Malawi}hailea-uf-24p-taban-filtresi-90-x-30-cm-24-parca`,additionalSourceUrls:[`${e4Aquarubi}hailea-uf-24p-taban-filtresi`]},
  {id:"hailea-uf-32p",category:"filter",brand:"Hailea",model:"UF-32P",specifications:"Hava motoruyla çalışan taban filtresi · 32 parça (14 × 7 cm) · 112 × 30 cm",requiresAirPump:true,sourceUrl:`${e4Malawi}hailea-uf-32p-taban-filtresi-30-x-112-cm-32-parca`,additionalSourceUrls:[`${e4Aquarubi}hailea-uf-32p-taban-filtresi`]},
  // Hydor
  {id:"hydor-crystal-mini",category:"filter",brand:"Hydor",model:"Crystal Mini",specifications:"İç filtre · 170 L/saat · 4 W · 20–50 litre",ratedFlowLph:170,powerW:4,recommendedMinL:20,recommendedMaxL:50,sourceUrl:`${e4Betta}hydor-crystal-mini-ic-filtre`},
  {id:"hydor-crystal-3",category:"filter",brand:"Hydor",model:"Crystal 3",specifications:"İç filtre · 800 L/saat · 11 W · 120–200 litre",ratedFlowLph:800,powerW:11,recommendedMinL:120,recommendedMaxL:200,sourceUrl:`${e4Betta}hydor-crystal-3-ic-filtre-sessiz-kaliteli-filtre`},
  {id:"hydor-crystal-4",category:"filter",brand:"Hydor",model:"Crystal 4",specifications:"İç filtre · 900 L/saat · 12 W · 200–300 litre",ratedFlowLph:900,powerW:12,recommendedMinL:200,recommendedMaxL:300,sourceUrl:`${e4Betta}hydor-crystal-4-ic-filtre-sessiz-kaliteli-filtre`},
  {id:"hydor-pico",category:"filter",brand:"Hydor",model:"Pico",specifications:"İç filtre · 350 L/saat · 6,5 W · 30 litreye kadar",ratedFlowLph:350,powerW:6.5,recommendedMaxL:30,sourceUrl:`${e4Malawi}hydor-pico-ic-filtre-350-l-s-6-5w`,additionalSourceUrls:[`${e4Betta}hydor-pico-filtre`]},
  {id:"hydor-ario-1",category:"air_pump",brand:"Hydor",model:"Ario 1",specifications:"Hava taşı gerektirmeyen havalandırıcı · 4,5 W · 10–50 litre",powerW:4.5,recommendedMinL:10,recommendedMaxL:50,capacityDataNote:"Mağaza sayfası ürünü hava taşı gerektirmeyen bir havalandırıcı olarak anlatıyor ve 60 l/h yazıyor; bunun hava debisi olduğu sayfada açık değil. Otomatik hesapta kullanılmaz.",sourceUrl:`${e4Betta}hydor-ario-1-hava-motoru-10-50-lt-tanklara-uygundur`},
  {id:"hydor-ario-2",category:"air_pump",brand:"Hydor",model:"Ario 2",specifications:"Hava taşı gerektirmeyen havalandırıcı · 4 W · 50–100 litre",powerW:4,recommendedMinL:50,recommendedMaxL:100,capacityDataNote:"Mağaza sayfası ürünü hava taşı gerektirmeyen bir havalandırıcı olarak anlatıyor ve 180 l/h yazıyor; bunun hava debisi olduğu sayfada açık değil. Otomatik hesapta kullanılmaz.",sourceUrl:`${e4Betta}hydor-ario-2-hava-motoru-50-100`},
  {id:"hydor-ario-2-color",category:"air_pump",brand:"Hydor",model:"Ario 2 Color",specifications:"Işıklı, hava taşı gerektirmeyen havalandırıcı · 4 W · 50–100 litre",powerW:4,recommendedMinL:50,recommendedMaxL:100,capacityDataNote:"Mağaza sayfası ürünü hava taşı gerektirmeyen bir havalandırıcı olarak anlatıyor ve 180 l/h yazıyor; bunun hava debisi olduğu sayfada açık değil. Otomatik hesapta kullanılmaz.",sourceUrl:`${e4Betta}hydor-ario-2-color-yesil-lambali-hava-motoru-4-watt`},
  {id:"hydor-ario-4-color",category:"air_pump",brand:"Hydor",model:"Ario 4 Color",specifications:"Işıklı, hava taşı gerektirmeyen havalandırıcı · 11 W",powerW:11,capacityDataNote:"Mağaza sayfası ürünü hava taşı gerektirmeyen bir havalandırıcı olarak anlatıyor ve 200 l/h yazıyor; bunun hava debisi olduğu sayfada açık değil. Otomatik hesapta kullanılmaz.",sourceUrl:`${e4Betta}hydor-ario-4-color-mavi-lambali-akvaryum-hava-motoru-11-watt`},
  {id:"hydor-ario-4-moonlight",category:"air_pump",brand:"Hydor",model:"Ario 4 Moonlight",specifications:"Işıklı, hava taşı gerektirmeyen havalandırıcı · 11 W · 150–300 litre",powerW:11,recommendedMinL:150,recommendedMaxL:300,capacityDataNote:"Mağaza sayfası ürünü hava taşı gerektirmeyen bir havalandırıcı olarak anlatıyor ve 200 l/h yazıyor; bunun hava debisi olduğu sayfada açık değil. Otomatik hesapta kullanılmaz.",sourceUrl:`${e4Betta}hydor-ario-4-moonlight-lambali-hava-motoru-150-300-lt-tanklara-uygundur`},
  {id:"hydor-eth-200-12-16",category:"heater",brand:"Hydor",model:"ETH 200 W 12/16 mm",specifications:"Dış filtre hortumuna takılan PTC ısıtıcı · 18–34 °C ayarlı · 200 W · 100–200 litre",powerW:200,recommendedMinL:100,recommendedMaxL:200,sourceUrl:`${e4Betta}hydor-eth-200-w-12mm-dis-isitici-italy-mali`},
  {id:"hydor-eth-200-16-22",category:"heater",brand:"Hydor",model:"ETH 200 W 16/22 mm",specifications:"Dış filtre hortumuna takılan PTC ısıtıcı · 18–34 °C ayarlı · 200 W · 100–200 litre",powerW:200,recommendedMinL:100,recommendedMaxL:200,sourceUrl:`${e4Betta}hydor-eth-200w-16-mm-dis-isitici-italy-mali`},
  {id:"hydor-eth-300-16-22",category:"heater",brand:"Hydor",model:"ETH 300 W 16/22 mm",specifications:"Dış filtre hortumuna takılan PTC ısıtıcı · 18–34 °C ayarlı · 300 W · 200–300 litre",powerW:300,recommendedMinL:200,recommendedMaxL:300,sourceUrl:`${e4Betta}hydor-eth-300w-16-mm-dis-isitici-italy-mali`},
  {id:"hydor-hydrokable-15",category:"heater",brand:"Hydor",model:"Hydrokable 15 W",specifications:"Taban ısıtma kablosu · 15 W · 25–40 L",powerW:15,recommendedMinL:25,recommendedMaxL:40,sourceUrl:`${e4Betta}hydor-hydrokable-15-w-yerden-kablolu-isitma-isitici`},
  {id:"hydor-hydrokable-25",category:"heater",brand:"Hydor",model:"Hydrokable 25 W",specifications:"Taban ısıtma kablosu · 25 W · 40–65 L",powerW:25,recommendedMinL:40,recommendedMaxL:65,sourceUrl:`${e4Betta}hydor-hydrokable-25-w-yerden-kablolu-isitma-isitici-akvaryum-ve-terraryumlar-icin-uygun`},
  {id:"hydor-hydrokable-75",category:"heater",brand:"Hydor",model:"Hydrokable 75 W",specifications:"Taban ısıtma kablosu · 75 W · 120–200 L",powerW:75,recommendedMinL:120,recommendedMaxL:200,sourceUrl:`${e4Betta}hydor-hydrokable-75-w-yerden-kablolu-isitma-isitici-akvaryum-ve-terraryumlar-icin-uygun`},
  {id:"hydor-hydrokable-100",category:"heater",brand:"Hydor",model:"Hydrokable 100 W",specifications:"Taban ısıtma kablosu · 100 W · 160–250 L",powerW:100,recommendedMinL:160,recommendedMaxL:250,sourceUrl:`${e4Betta}hydor-hydrokable-100-w-yerden-kablolu-isitma-isitici-akvaryum-ve-terraryumlar-icin-uygun`},
  {id:"hydor-theo-150",category:"heater",brand:"Hydor",model:"Theo 150 W",specifications:"Ayarlanabilir dalgıç ısıtıcı · 22–30 °C ayarlı · 150 W · 90–150 litre",powerW:150,recommendedMinL:90,recommendedMaxL:150,sourceUrl:`${e4Betta}hydor-theo-150-w-isitici-italy-mali`},
  // Jebo (katalogda Lifetech markasında)
  {id:"lifetech-625",category:"filter",brand:"Lifetech",model:"625",specifications:"Üç sepetli dış filtre · 600 L/saat · 13 W · 100–200 litre",ratedFlowLph:600,powerW:13,recommendedMinL:100,recommendedMaxL:200,sourceUrl:`${e4Betta}jebo-lifetech-akvaryum-dis-filtre-625-635-600-litre-h`,additionalSourceUrls:[`${e4Betta}jebo-dis-filtre-625-yesil-govdeli-600-l-h`]},
  {id:"lifetech-uv-h24",category:"uv",brand:"Lifetech",model:"Jebo UV-H24",specifications:"UV sterilizatör · 24 W · azami 700 L/saat akış · 3000 litreye kadar",powerW:24,ratedFlowLph:700,recommendedMaxL:3000,sourceUrl:`${e4Betta}jebo-uv-h24-ultraviyole-filtre-24w`},
  {id:"lifetech-uv-pl-h55",category:"uv",brand:"Lifetech",model:"Jebo UV-PL H55",specifications:"UV sterilizatör · 55 W · azami 700 L/saat akış",powerW:55,ratedFlowLph:700,sourceUrl:`${e4Atakan}jebo-uv-pl-h55-ultraviole-filtre-55w`},
  // Venusaqua: iç filtreler
  {id:"venusaqua-2001f",category:"filter",brand:"Venusaqua",model:"2001F",specifications:"İç filtre · 300 L/saat · 3 W · 30–60 litre",ratedFlowLph:300,powerW:3,recommendedMinL:30,recommendedMaxL:60,sourceUrl:`${e4Betta}venusaqua-2001f-ic-filtre`,additionalSourceUrls:[`${e4Malawi}venus-aqua-2001f-ic-filtre-300l-h`]},
  {id:"venusaqua-2002f",category:"filter",brand:"Venusaqua",model:"2002F",specifications:"İç filtre · 500 L/saat · 5 W · 20–30 litre",ratedFlowLph:500,powerW:5,recommendedMinL:20,recommendedMaxL:30,sourceUrl:`${e4Betta}venusaqua-2002f-ic-filtre`,additionalSourceUrls:[`${e4Express}venus-aqua-2002f-ic-filtre-5w-20-30-litre-akvaruyumlar-icin`]},
  {id:"venusaqua-2003f",category:"filter",brand:"Venusaqua",model:"2003F",specifications:"İç filtre · 600 L/saat · 12 W",ratedFlowLph:600,powerW:12,sourceUrl:`${e4Betta}venusaqua-2003-ic-filtre`,additionalSourceUrls:[`${e4Express}venus-aqua-2003f-ic-filtre-12w`]},
  {id:"venusaqua-2005f",category:"filter",brand:"Venusaqua",model:"2005F",specifications:"İç filtre · 1200 L/saat · 25 W",ratedFlowLph:1200,powerW:25,sourceUrl:`${e4Betta}venusaqua-2005f-ic-filtre`,additionalSourceUrls:[`${e4Malawi}venus-aqua-2005f-ic-filtre-1200-l-h`,`${e4Express}2005f-venusaqua-ic-filitre-1200lt-25w`]},
  {id:"venusaqua-3000f",category:"filter",brand:"Venusaqua",model:"3000F",aliases:["VS-3000F"],specifications:"İç filtre · 550 L/saat · 12 W",ratedFlowLph:550,powerW:12,sourceUrl:`${e4Betta}venusaqua-3000f-ic-filtre`},
  {id:"venusaqua-3001f",category:"filter",brand:"Venusaqua",model:"3001F",specifications:"İç filtre · 880 L/saat · 15 W",ratedFlowLph:880,powerW:15,sourceUrl:`${e4Betta}venusaqua-3001f-ic-filtre`},
  {id:"venusaqua-3002f",category:"filter",brand:"Venusaqua",model:"3002F",aliases:["VS-3002F"],specifications:"İç filtre · 1400 L/saat · 20 W",ratedFlowLph:1400,powerW:20,sourceUrl:`${e4Betta}venusaqua-3002f-ic-filtre`},
  {id:"venusaqua-3003f",category:"filter",brand:"Venusaqua",model:"3003F",specifications:"İç filtre · 2000 L/saat · 30 W",ratedFlowLph:2000,powerW:30,sourceUrl:`${e4Betta}venusaqua-3003f-ic-filtre`,additionalSourceUrls:[`${e4Malawi}venus-aqua-3003f-ic-filtre-2000-l-h`]},
  {id:"venusaqua-3004f",category:"filter",brand:"Venusaqua",model:"3004F",specifications:"İç filtre · 2800 L/saat · 40 W",ratedFlowLph:2800,powerW:40,sourceUrl:`${e4Betta}venusaqua-3004f-ic-filtre`,additionalSourceUrls:[`${e4Malawi}venus-aqua-3004f-ic-filtre-2800-l-h`]},
  {id:"venusaqua-3005f",category:"filter",brand:"Venusaqua",model:"3005F",specifications:"İç filtre · 2800 L/saat · 40 W",ratedFlowLph:2800,powerW:40,sourceUrl:`${e4Betta}venusaqua-3005f-ic-filtre`,additionalSourceUrls:[`${e4Malawi}venus-aqua-3005f-ic-filtre-2800-l-h`]},
  {id:"venusaqua-6001f",category:"filter",brand:"Venusaqua",model:"6001F",specifications:"İç filtre · 880 L/saat · 15 W",ratedFlowLph:880,powerW:15,sourceUrl:`${e4Betta}venusaqua-6001f-ic-filtre`},
  {id:"venusaqua-6002f",category:"filter",brand:"Venusaqua",model:"6002F",specifications:"İç filtre · 880 L/saat · 15 W",ratedFlowLph:880,powerW:15,sourceUrl:`${e4Betta}venusaqua-6002f-ic-filtre`},
  {id:"venusaqua-6003f",category:"filter",brand:"Venusaqua",model:"6003F",specifications:"İç filtre · 1200 L/saat · 20 W",ratedFlowLph:1200,powerW:20,sourceUrl:`${e4Betta}venusaqua-6003f-ic-filtre`,additionalSourceUrls:[`${e4Malawi}venus-aqua-6003f-ic-filtre-1200l-h-20w`]},
  {id:"venusaqua-6004f",category:"filter",brand:"Venusaqua",model:"6004F",specifications:"İç filtre · 1200 L/saat · 20 W",ratedFlowLph:1200,powerW:20,sourceUrl:`${e4Betta}venusaqua-6004f-ic-filtre`},
  {id:"venusaqua-7001f",category:"filter",brand:"Venusaqua",model:"7001F",specifications:"İç filtre · 1200 L/saat · 20 W",ratedFlowLph:1200,powerW:20,sourceUrl:`${e4Betta}venusaqua-7001f-ic-filtre`},
  {id:"venusaqua-7002f",category:"filter",brand:"Venusaqua",model:"7002F",specifications:"LED ışıklı iç filtre · 1500 L/saat · 25 W",ratedFlowLph:1500,powerW:25,sourceUrl:`${e4Betta}venusaqua-7002f-ic-filtre`},
  {id:"venusaqua-7003f",category:"filter",brand:"Venusaqua",model:"7003F",specifications:"İç filtre · 1800 L/saat · 30 W",ratedFlowLph:1800,powerW:30,sourceUrl:`${e4Betta}venusaqua-7003f-ic-filtre`},
  {id:"venusaqua-vs-220f",category:"filter",brand:"Venusaqua",model:"VS-220F",specifications:"İç filtre · 500 L/saat · 6 W",ratedFlowLph:500,powerW:6,sourceUrl:`${e4Betta}venusaqua-vs-220f-ic-filtre`},
  {id:"venusaqua-vs-230f",category:"filter",brand:"Venusaqua",model:"VS-230F",specifications:"İç filtre · 500 L/saat · 5 W",ratedFlowLph:500,powerW:5,sourceUrl:`${e4Malawi}vs-230f-venus-aqua-ic-filtre-500-l-h`},
  {id:"venusaqua-vs-420f",category:"filter",brand:"Venusaqua",model:"VS-420F",specifications:"İç filtre · 500 L/saat · 6 W",ratedFlowLph:500,powerW:6,sourceUrl:`${e4Malawi}venus-aqua-vs-420f-500-l-h`},
  {id:"venusaqua-vs-920fa",category:"filter",brand:"Venusaqua",model:"VS-920FA",specifications:"İç filtre · 1500 L/saat · 30 W",ratedFlowLph:1500,powerW:30,sourceUrl:`${e4Betta}venusaqua-vs-920fa-ic-filtre`,additionalSourceUrls:[`${e4Malawi}vs-920fa-venusaqua-ic-filtre`,`${e4Express}vs-920fa-venusaqua-akvaryum-ic-filtre`]},
  {id:"venusaqua-vs-920fb",category:"filter",brand:"Venusaqua",model:"VS-920FB",specifications:"İç filtre · 1500 L/saat · 30 W",ratedFlowLph:1500,powerW:30,sourceUrl:`${e4Betta}venusaqua-vs-920fb-ic-filtre`,additionalSourceUrls:[`${e4Malawi}venus-aqua-vs-920fb-ic-filtre`,`${e4Express}vs-920fb-venusaqua-akvaryum-ic-filtre`]},
  {id:"venusaqua-vs-920fc",category:"filter",brand:"Venusaqua",model:"VS-920FC",specifications:"İç filtre · 1500 L/saat · 30 W · 300 litreye kadar",ratedFlowLph:1500,powerW:30,recommendedMaxL:300,sourceUrl:`${e4Malawi}venus-aqua-vs-920fc-ic-filtre`,additionalSourceUrls:[`${e4Betta}venusaqua-vs-920fc-ic-filtre`,`${e4Express}vs-920fc-venusaqua-akvaryum-ic-filtre`]},
  {id:"venusaqua-vs-1303",category:"filter",brand:"Venusaqua",model:"VS-1303",specifications:"İç filtre · 1200 L/saat · 20 W",ratedFlowLph:1200,powerW:20,sourceUrl:`${e4Malawi}venus-aqua-vs-1303-1200-l-h`,additionalSourceUrls:[`${e4Express}vs-1303-venusaqua-ic-filitre-20w`]},
  {id:"venusaqua-uv1000f-08v",category:"filter",brand:"Venusaqua",model:"UV1000F-08V",specifications:"UV'li iç filtre · 1000 L/saat · 12 W · 8 W UV lamba",ratedFlowLph:1000,powerW:12,integratedUvcW:8,sourceUrl:`${e4Malawi}venus-aqua-uv1000f-08v-uv-li-ic-filtre-1000-lt-12watt`},
  {id:"venusaqua-uv1500f-07v",category:"filter",brand:"Venusaqua",model:"UV1500F-07V",specifications:"UV'li iç filtre · 1500 L/saat · 15 W · 7 W UV lamba",ratedFlowLph:1500,powerW:15,integratedUvcW:7,sourceUrl:`${e4Malawi}venus-aqua-uv1500f-07v-uv-li-ic-filtre-1500-lt-15-watt`},
  {id:"venusaqua-uv2000f-09v",category:"filter",brand:"Venusaqua",model:"UV2000F-09V",specifications:"UV'li iç filtre · 2000 L/saat · 20 W · 9 W UV lamba",ratedFlowLph:2000,powerW:20,integratedUvcW:9,sourceUrl:`${e4Malawi}venus-aqua-uv2000f-09v-uv-li-ic-filtre-2000-lt-20-watt`},
  {id:"venusaqua-uv2500f-11v",category:"filter",brand:"Venusaqua",model:"UV2500F-11V",specifications:"UV'li iç filtre · 2500 L/saat · 30 W · 11 W UV lamba",ratedFlowLph:2500,powerW:30,integratedUvcW:11,sourceUrl:`${e4Malawi}venus-aqua-uv2500f-11v-uv-li-ic-filtre-2500-lt-30-watt`},
  {id:"venusaqua-sk-680",category:"filter",brand:"Venusaqua",model:"SK-680",specifications:"Yüzey emici filtre · 5 W · 350 litreye kadar",powerW:5,recommendedMaxL:350,auxiliaryFiltration:true,sourceUrl:`${e4Aquarubi}venusaqua-sk-680-yuzey-emici-filtre`,additionalSourceUrls:[`${e4Express}sk-680-venus-aqua-yuzey-emici-ic-filtre`,`${e4Malawi}venus-aqua-sk-680-surface-skimmer`]},
  {id:"venusaqua-vs-25f",category:"filter",brand:"Venusaqua",model:"VS-25F",specifications:"Hava motoruyla çalışan mini pipo filtre · 5–40 litre",requiresAirPump:true,recommendedMinL:5,recommendedMaxL:40,sourceUrl:`${e4Betta}pipo-filtre-venusaqua-vs-25f`},
  // Venusaqua: şelale ve tepe filtreler
  {id:"venusaqua-aq350f",category:"filter",brand:"Venusaqua",model:"AQ350F",specifications:"Askı şelale filtre · 350 L/saat · 3 W",ratedFlowLph:350,powerW:3,sourceUrl:`${e4Betta}venusaqua-aq350f-selale-filtre`,additionalSourceUrls:[`${e4Malawi}venus-aqua-aq350f-selale-filtre`]},
  {id:"venusaqua-aq380f",category:"filter",brand:"Venusaqua",model:"AQ380F",specifications:"Askı şelale filtre · 380 L/saat · 3,5 W",ratedFlowLph:380,powerW:3.5,sourceUrl:`${e4Betta}venusaqua-aq380f-selale-filtre`,additionalSourceUrls:[`${e4Malawi}venus-aqua-aq380f-selale-filtre-380-l-h`]},
  {id:"venusaqua-aq500f",category:"filter",brand:"Venusaqua",model:"AQ500F",aliases:["AQ-500"],specifications:"Askı şelale filtre · 500 L/saat · 5 W",ratedFlowLph:500,powerW:5,sourceUrl:`${e4Betta}venusaqua-aq500f-selale-filtre`,additionalSourceUrls:[`${e4Express}venus-aqua-aq-500-selale-filitre-5w`,`${e4Malawi}venus-aqua-aq500f-selale-filtre`]},
  {id:"venusaqua-600t",category:"filter",brand:"Venusaqua",model:"600T",specifications:"Tepe filtre · 650 L/saat · 15 W",ratedFlowLph:650,powerW:15,sourceUrl:`${e4Betta}venusaqua-600t-tepe-filtre`},
  {id:"venusaqua-602t",category:"filter",brand:"Venusaqua",model:"602T",specifications:"Tepe filtre · 1800 L/saat · 30 W · 200–300 litre",ratedFlowLph:1800,powerW:30,recommendedMinL:200,recommendedMaxL:300,sourceUrl:`${e4Malawi}venus-aqua-602t-tepe-filtre`,additionalSourceUrls:[`${e4Betta}venusaqua-602t-tepe-filtre`,`${e4Express}venus-aqua-602t-tepe-filtre-30w-1800lt`]},
  {id:"venusaqua-603t",category:"filter",brand:"Venusaqua",model:"603T",specifications:"Tepe filtre · 2500 L/saat · 40 W · 250–500 litre",ratedFlowLph:2500,powerW:40,recommendedMinL:250,recommendedMaxL:500,sourceUrl:`${e4Malawi}venus-aqua-603t-tepe-filtre`,additionalSourceUrls:[`${e4Betta}venusaqua-603t-tepe-filtre`,`${e4Express}venus-aqua-603t-tepe-filtre-40w-2500lt`]},
  // Venusaqua: hava motorları
  {id:"venusaqua-ap-002",category:"air_pump",brand:"Venusaqua",model:"AP-002",specifications:"Tek çıkışlı hava motoru · 1,6 L/dakika (96 L/saat) · 1,5 W",ratedFlowLph:96,powerW:1.5,sourceUrl:`${e4Betta}venusaqua-ap-002-hava-motoru-tek-cikisli`},
  {id:"venusaqua-ap-118",category:"air_pump",brand:"Venusaqua",model:"AP-118",specifications:"Tek çıkışlı hava motoru · 3 L/dakika (180 L/saat) · 2,5 W",ratedFlowLph:180,powerW:2.5,sourceUrl:`${e4Betta}venusaqua-ap-118-hava-motoru-tek-cikisli`,additionalSourceUrls:[`${e4Malawi}venus-aqua-ap-118-tek-cikisli-hava-motoru`]},
  {id:"venusaqua-ap-128",category:"air_pump",brand:"Venusaqua",model:"AP-128",specifications:"Tek çıkışlı hava motoru · 3 L/dakika (180 L/saat) · 2,5 W",ratedFlowLph:180,powerW:2.5,sourceUrl:`${e4Betta}venusaqua-ap-128-hava-motoru-tek-cikisli`,additionalSourceUrls:[`${e4Malawi}venus-aqua-ap-128-tek-cikisli-hava-motoru`]},
  {id:"venusaqua-ap-208",category:"air_pump",brand:"Venusaqua",model:"AP-208",specifications:"Tek çıkışlı hava motoru · 3 L/dakika (180 L/saat) · 2,5 W",ratedFlowLph:180,powerW:2.5,sourceUrl:`${e4Betta}venusaqua-ap-208-hava-motoru-tek-cikisli`,additionalSourceUrls:[`${e4Malawi}venus-aqua-ap-208-tek-cikisli-hava-motoru`]},
  {id:"venusaqua-ap-930",category:"air_pump",brand:"Venusaqua",model:"AP-930",specifications:"Tek çıkışlı hava motoru · 4,5 L/dakika (270 L/saat) · 3,5 W",ratedFlowLph:270,powerW:3.5,sourceUrl:`${e4Malawi}venus-aqua-ap-930-tek-cikisli-hava-motoru`},
  {id:"venusaqua-apw-150",category:"air_pump",brand:"Venusaqua",model:"APW-150",specifications:"Tek çıkışlı hava motoru · 3 L/dakika (180 L/saat) · 2,5 W · 100 litreye kadar",ratedFlowLph:180,powerW:2.5,recommendedMaxL:100,sourceUrl:`${e4Malawi}venus-aqua-apw-150-tek-cikisli-hava-motoru`,additionalSourceUrls:[`${e4Express}venus-aqua-apw-150-hava-motoru-tek-ckisli-25`]},
  {id:"venusaqua-ap-228",category:"air_pump",brand:"Venusaqua",model:"AP-228",specifications:"Çift çıkışlı hava motoru · toplam 360 L/saat (2 × 3 L/dakika) · 5 W",ratedFlowLph:360,powerW:5,sourceUrl:`${e4Malawi}venus-aqua-ap-228-cift-cikisli-hava-motoru`},
  {id:"venusaqua-ap-328",category:"air_pump",brand:"Venusaqua",model:"AP-328",specifications:"Çift çıkışlı hava motoru · toplam 420 L/saat (2 × 3,5 L/dakika) · 8 W",ratedFlowLph:420,powerW:8,sourceUrl:`${e4Betta}venusaqua-ap-328-hava-motoru-cift-cikisli`},
  {id:"venusaqua-ap-408a",category:"air_pump",brand:"Venusaqua",model:"AP-408A",specifications:"Çift çıkışlı hava motoru · toplam 480 L/saat (2 × 4 L/dakika) · 5 W",ratedFlowLph:480,powerW:5,sourceUrl:`${e4Betta}venusaqua-ap-408a-hava-motoru-cift-cikis`,additionalSourceUrls:[`${e4Malawi}venus-aqua-ap408a-cift-cikisli-hava-motoru`]},
  {id:"venusaqua-ap-428",category:"air_pump",brand:"Venusaqua",model:"AP-428",specifications:"Çift çıkışlı hava motoru · toplam 480 L/saat (2 × 4 L/dakika) · 10 W",ratedFlowLph:480,powerW:10,sourceUrl:`${e4Betta}venusaqua-ap-428-hava-motoru-cift-cikisli`,additionalSourceUrls:[`${e4Malawi}venus-aqua-ap-428-cift-cikisli-hava-motoru`]},
  {id:"venusaqua-ap-138",category:"air_pump",brand:"Venusaqua",model:"AP-138",specifications:"Dört çıkışlı hava motoru · toplam 720 L/saat (4 × 3 L/dakika) · 8 W",ratedFlowLph:720,powerW:8,sourceUrl:`${e4Betta}venusaqua-ap-138-hava-motoru-dort-cikisli`},
  {id:"venusaqua-ap-238",category:"air_pump",brand:"Venusaqua",model:"AP-238",specifications:"Dört çıkışlı hava motoru · toplam 960 L/saat (4 × 4 L/dakika) · 10 W",ratedFlowLph:960,powerW:10,sourceUrl:`${e4Betta}venusaqua-ap-238-hava-motoru-dort-cikisli`},
  {id:"venusaqua-ap-338",category:"air_pump",brand:"Venusaqua",model:"AP-338",specifications:"Dört çıkışlı hava motoru · toplam 2400 L/saat (4 × 10 L/dakika) · 12 W",ratedFlowLph:2400,powerW:12,sourceUrl:`${e4Betta}venusaqua-ap-338-hava-motoru-dort-cikisli`},
  {id:"venusaqua-z4",category:"air_pump",brand:"Venusaqua",model:"Z4",specifications:"Şarjlı akülü hava motoru · toplam 500 L/saat (2 × 250 L/saat) · 12 W · elektrik kesintisinde en az 8 saat çalışır",ratedFlowLph:500,powerW:12,sourceUrl:`${e4Malawi}venus-aqua-z4-sarjli-akulu-hava-motoru`},
  // Venusaqua: UV
  {id:"venusaqua-auw-05",category:"uv",brand:"Venusaqua",model:"AUW-05",specifications:"UV sterilizatör · 5 W · önerilen pompa 1000–1500 L/saat",powerW:5,sourceUrl:`${e4Betta}uv-filtre-5-watt-venusaqua`},
  {id:"venusaqua-auv-09",category:"uv",brand:"Venusaqua",model:"AUV-09",specifications:"UV sterilizatör · 9 W · önerilen pompa 2000–3000 L/saat",powerW:9,sourceUrl:`${e4Betta}uv-filtre-9-watt-venusaqua`},
  {id:"venusaqua-uv-011",category:"uv",brand:"Venusaqua",model:"UV-011",specifications:"UV sterilizatör · 11 W · önerilen pompa 4000–5000 L/saat",powerW:11,sourceUrl:`${e4Betta}uv-filtre-11-watt-venusaqua`},
  {id:"venusaqua-uv-018",category:"uv",brand:"Venusaqua",model:"UV-018",specifications:"UV sterilizatör · 18 W · önerilen pompa 6000–8000 L/saat",powerW:18,sourceUrl:`${e4Betta}uv-filtre-18-watt-venusaqua`},
] satisfies EquipmentProfile[]).map((item): EquipmentProfile => ({ ...item, verifiedAt: e4VerifiedAt }));

// Canberk'in dalından paket 1 (2026-11-29, ürün sahibinin isteği, karar 0039 madde 2): sağlık hesabına giren Dophin, Sera ve
// Tropical cihazları. Kayıtlar dalın `catalog-equipment-recovered.ts` dosyasında vardı; değerler daldan alınmadı, her biri
// üreticinin sayfası ya da kılavuzu 2026-11-29'da açılarak okundu (docs/CATALOG_LOG.md, "2026-11-29 Canberk'in dalından paket 1").
// Dophin tablolarında "120V/230V" ve "60/50Hz" sütunlarının ikinci değeri 230 V / 50 Hz'inkidir (şebeke değeri kuralı).
const canberkPackage1VerifiedAt = "2026-11-29";
const qimei = "https://www.qimeigroup.com/Products_detail/";
const dophin950fSource = `${qimei}dophin-aquarium-internal-filter-950f.html`;
const dophinCf2500Source = `${qimei}dophin-external-uv-canister-filter-with-drainage-system.html`;
const dophinFSource = `${qimei}dophin-aquarium-internal-filter-f800.html`;
const dophinFcSource = `${qimei}dophin-aquarium-internal-filter-fc601.html`;
const dophinCo2CanisterSource = `${qimei}dophin-co2-canister-filter-wholesale.html`;
const dophinAh1000Source = `${qimei}dophin-preset-plastic-heater-ah1000.html`;
const seraUvcXtremeSource = "https://www.sera.de/en/product/freshwater-aquarium/sera-uvc-xtreme-external-filters/";
const seraUvcXtremeManual = "https://www.sera.de/fileadmin/user_upload/manuals/sourcefiles/45071_45072_-INT-_sera-uvc-xtreme-800-1200_09_2017.pdf";
const seraInternalFilterFSource = "https://www.sera.de/en/product/freshwater-aquarium/sera-internal-filter-f-adjustable/";
const seraInternalFilterFManual = "https://www.sera.de/fileadmin/user_upload/manuals/sourcefiles/06821_06825_06827_sera_Innenfilter_F_400_700_1200_2017-04_INT.pdf";
const canberkPackage1Equipment: EquipmentProfile[] = ([
  // Dophin 950F serisi iç filtreler (980F 2026-11-12 paket A'da alındı).
  {id:"dophin-950f",category:"filter",brand:"Dophin",model:"950F",specifications:"Dalga yapma ve oksijenlendirme işlevli kompakt iç filtre · 230 V / 50 Hz · 470 L/saat · 7 W · 90 litreye kadar",ratedFlowLph:470,powerW:7,recommendedMaxL:90,sourceUrl:dophin950fSource},
  {id:"dophin-960f",category:"filter",brand:"Dophin",model:"960F",specifications:"Dalga yapma ve oksijenlendirme işlevli kompakt iç filtre · 230 V / 50 Hz · 1030 L/saat · 16 W · 180 litreye kadar",ratedFlowLph:1030,powerW:16,recommendedMaxL:180,sourceUrl:dophin950fSource},
  {id:"dophin-970f",category:"filter",brand:"Dophin",model:"970F",specifications:"Dalga yapma ve oksijenlendirme işlevli kompakt iç filtre · 230 V / 50 Hz · 1500 L/saat · 24,8 W · üreticinin tablosunda litre ve galon hacmi çeliştiği için hacim kullanılmaz",ratedFlowLph:1500,powerW:24.8,sourceUrl:dophin950fSource},
  // Dophin FB serisi (FB1000 F, FB3000 F ve FB4000 F paket A'da alındı).
  {id:"dophin-fb2000f",category:"filter",brand:"Dophin",model:"FB2000 F",specifications:"Dalga yapma işlevli kompakt iç filtre · 230 V / 50 Hz · 400 L/saat · 5 W · 80 litreye kadar",ratedFlowLph:400,powerW:5,recommendedMaxL:80,sourceUrl:`${qimei}dophin-aquarium-internal-filter-fb4000.html`},
  // Dophin F serisi iç filtreler.
  {id:"dophin-f-800",category:"filter",brand:"Dophin",model:"F-800",specifications:"Ayarlanabilir debili, oksijenlendirmeli, geniş medya kutulu iç filtre · 230 V / 50 Hz · 360 L/saat · 5,3 W · 80 litreye kadar",ratedFlowLph:360,powerW:5.3,recommendedMaxL:80,adjustableFlow:true,sourceUrl:dophinFSource},
  {id:"dophin-f-1200",category:"filter",brand:"Dophin",model:"F-1200",specifications:"Ayarlanabilir debili, oksijenlendirmeli, geniş medya kutulu iç filtre · 230 V / 50 Hz · 500 L/saat · 5,8 W · 120 litreye kadar",ratedFlowLph:500,powerW:5.8,recommendedMaxL:120,adjustableFlow:true,sourceUrl:dophinFSource},
  {id:"dophin-f-2000",category:"filter",brand:"Dophin",model:"F-2000",specifications:"Ayarlanabilir debili, oksijenlendirmeli, geniş medya kutulu iç filtre · 230 V / 50 Hz · 800 L/saat · 16 W · 160 litreye kadar",ratedFlowLph:800,powerW:16,recommendedMaxL:160,adjustableFlow:true,sourceUrl:dophinFSource},
  // Dophin FC serisi kartuşlu iç filtreler.
  {id:"dophin-fc-601",category:"filter",brand:"Dophin",model:"FC-601",specifications:"Değiştirilebilir kartuşlu, motoru altta, sığ akvaryuma uygun iç filtre · tatlı ve deniz suyu · 230 V / 50 Hz · 670 L/saat · 6,3 W · 130 litreye kadar",ratedFlowLph:670,powerW:6.3,recommendedMaxL:130,sourceUrl:dophinFcSource},
  {id:"dophin-fc-602",category:"filter",brand:"Dophin",model:"FC-602",specifications:"Değiştirilebilir kartuşlu, motoru altta, sığ akvaryuma uygun iç filtre · tatlı ve deniz suyu · 230 V / 50 Hz · 3 W · 30 litreye kadar · üretici debiyi 170–200 L/saat aralığıyla yazdığı için tek debi seçilmedi",powerW:3,recommendedMaxL:30,sourceUrl:dophinFcSource},
  {id:"dophin-fc-603",category:"filter",brand:"Dophin",model:"FC-603",specifications:"Değiştirilebilir kartuşlu, motoru altta, sığ akvaryuma uygun iç filtre · tatlı ve deniz suyu · 230 V / 50 Hz · 280 L/saat · 4,2 W · 55 litreye kadar",ratedFlowLph:280,powerW:4.2,recommendedMaxL:55,sourceUrl:dophinFcSource},
  {id:"dophin-fc-604",category:"filter",brand:"Dophin",model:"FC-604",specifications:"Değiştirilebilir kartuşlu, motoru altta, sığ akvaryuma uygun iç filtre · tatlı ve deniz suyu · 230 V / 50 Hz · 380 L/saat · 5 W · 75 litreye kadar",ratedFlowLph:380,powerW:5,recommendedMaxL:75,sourceUrl:dophinFcSource},
  {id:"dophin-fc-700",category:"filter",brand:"Dophin",model:"FC-700",specifications:"Değiştirilebilir kartuşlu, motoru altta, sığ akvaryuma uygun iç filtre · tatlı ve deniz suyu · 230 V / 50 Hz · 180 L/saat · 3 W · 35 litreye kadar",ratedFlowLph:180,powerW:3,recommendedMaxL:35,sourceUrl:dophinFcSource},
  // Dophin CF2500 serisi tahliye sistemli dış filtreler (üretici hacim yazmıyor; UV'li sürümde ayrı UV lamba gücü yok).
  ...([["2500",750,9.3,20.8],["2600",850,9.3,20.8],["2700",1200,13.2,25.5],["2800",1400,17,29.3]] as const).flatMap(([model,flow,power,uvPower])=>[
    {id:`dophin-cf${model}`,category:"filter" as const,brand:"Dophin",model:`CF${model}`,specifications:`Tahliye sistemli çok kademeli dış filtre · 230 V / 50 Hz · ${flow} L/saat · ${String(power).replace(".",",")} W`,ratedFlowLph:flow,powerW:power,sourceUrl:dophinCf2500Source},
    {id:`dophin-cf${model}-uv`,category:"filter" as const,brand:"Dophin",model:`CF${model}UV`,specifications:`UV güvenlik anahtarlı, tahliye sistemli çok kademeli dış filtre · 230 V / 50 Hz · ${flow} L/saat · toplam ${String(uvPower).replace(".",",")} W`,ratedFlowLph:flow,powerW:uvPower,sourceUrl:dophinCf2500Source},
  ]),
  // Dophin CO₂ karıştırmalı dış filtreler: güç tabloda iki değerle ("10W / 18W") ve karşılığı yazılmadan veriliyor, alınmadı.
  ...([["11008","kendinden emişli",950,120,200,10,18],["11308","kendinden emişli",1200,140,230,14,20],["11508","kendinden emişli",1450,160,260,15,20],
    ["12008","otomatik ilk çalıştırmalı",750,100,160,10,18],["12308","otomatik ilk çalıştırmalı",1000,120,200,14,20],["12508","otomatik ilk çalıştırmalı",1250,140,230,15,20]] as const)
    .map(([model,start,flow,minL,maxL,powerA,powerB])=>({id:`dophin-cf-${model}`,category:"filter" as const,brand:"Dophin",model:`CF${model}`,specifications:`Entegre CO₂ karıştırmalı, ısıtıcı bölmeli, ${start} çok kademeli dış filtre · 230 V / 50 Hz · ${flow} L/saat · ${minL}–${maxL} litre · üretici gücü ${powerA} W / ${powerB} W diye iki değerle yazıyor; güç kullanılmaz`,ratedFlowLph:flow,recommendedMinL:minL,recommendedMaxL:maxL,sourceUrl:dophinCo2CanisterSource})),
  // Dophin hava motorları (AP1302 paket A'da alındı). Hava debisi L/dakika × 60.
  {id:"dophin-bp189",category:"air_pump",brand:"Dophin",model:"BP-189",specifications:"Şebeke ve lityum bataryayla çalışan taşınabilir hava motoru · 230 V / 50 Hz · 1,6 L/dakika (96 L/saat) · 5 W · 30–120 litre · 2600 mAh batarya, tam şarjla 30 saatten uzun çalışma · bataryada 1,2 L/dakika ve 0,9 W",ratedFlowLph:96,powerW:5,recommendedMinL:30,recommendedMaxL:120,sourceUrl:`${qimei}dophin-li-battery-aquarium-air-pump-bp189.html`},
  {id:"dophin-bp188",category:"air_pump",brand:"Dophin",model:"BP-188",specifications:"AC/DC hava motoru · 230 V / 50 Hz · 2,0 L/dakika (120 L/saat) · 6,1 W · 120–230 litre",ratedFlowLph:120,powerW:6.1,recommendedMinL:120,recommendedMaxL:230,sourceUrl:`${qimei}dophin-aquarium-air-pump-ac-dc-bp188.html`},
  {id:"dophin-bp1",category:"air_pump",brand:"Dophin",model:"BP1",specifications:"Kuru pille çalışan hava motoru · 1,5 V DC · 0,4 L/dakika (24 L/saat) · 1,9 W · 30–60 litre",ratedFlowLph:24,powerW:1.9,recommendedMinL:30,recommendedMaxL:60,sourceUrl:`${qimei}dophin-aquarium-air-pump-bp1.html`},
  {id:"dophin-ap1600",category:"air_pump",brand:"Dophin",model:"AP1600",specifications:"Type-C bağlantılı, düşük voltajlı sessiz hava motoru · çalışma LED'i · 100 L/saat · 1,8 W",ratedFlowLph:100,powerW:1.8,sourceUrl:`${qimei}dophin-aquarium-air-pump-type-c-ap1600.html`},
  {id:"dophin-ap1500",category:"air_pump",brand:"Dophin",model:"AP1500",specifications:"Sessiz kompakt hava motoru · 230 V / 50 Hz · 0,6 L/dakika (36 L/saat) · 1,9 W · 30–60 litre",ratedFlowLph:36,powerW:1.9,recommendedMinL:30,recommendedMaxL:60,sourceUrl:`${qimei}dophin-aquarium-air-pump-ap1500.html`},
  {id:"dophin-ap1301",category:"air_pump",brand:"Dophin",model:"AP1301",specifications:"Süper sessiz kompakt hava motoru · 230 V / 50 Hz · 1,6 L/dakika (96 L/saat) · 1,8 W · 40–80 litre",ratedFlowLph:96,powerW:1.8,recommendedMinL:40,recommendedMaxL:80,sourceUrl:`${qimei}dophin-aquarium-air-pump-ap1301.html`},
  {id:"dophin-ap1501",category:"air_pump",brand:"Dophin",model:"AP1501",specifications:"Hava çıkışı ayarlanabilir süper sessiz hava motoru · 230 V / 50 Hz · 2,0 L/dakika (120 L/saat) · 1,8 W · 40–80 litre",ratedFlowLph:120,powerW:1.8,recommendedMinL:40,recommendedMaxL:80,adjustableFlow:true,sourceUrl:`${qimei}dophin-aquarium-air-pump-ap1501.html`},
  {id:"dophin-ap1502",category:"air_pump",brand:"Dophin",model:"AP1502",specifications:"Hava çıkışı ayarlanabilir süper sessiz hava motoru · 230 V / 50 Hz · 2,4 L/dakika (144 L/saat) · 2 W · 120–200 litre",ratedFlowLph:144,powerW:2,recommendedMinL:120,recommendedMaxL:200,adjustableFlow:true,sourceUrl:`${qimei}dophin-aquarium-air-pump-ap1501.html`},
  // Dophin ön ayarlı plastik ısıtıcılar. AH-1002 (sabit sıcaklık kontrolü yok) paket 3 olarak motor 1.23.0 ile ayrıca alındı (`canberkPackage3Equipment`).
  {id:"dophin-mf-924",category:"heater",brand:"Dophin",model:"MF-924",specifications:"28 °C ön ayarlı, adaptörlü ısıtıcı · ±1,5 °C kontrol hassasiyeti · 110–240 V giriş, 12 V DC çıkış · aşırı ısınma koruması ve kırmızı durum LED'i · 25 W · 5–25 litre",powerW:25,recommendedMinL:5,recommendedMaxL:25,sourceUrl:`${qimei}dophin-aquarium-preset-plastic-heater-mf924.html`},
  {id:"dophin-ah-1011",category:"heater",brand:"Dophin",model:"AH-1011",specifications:"28 °C ön ayarlı tam dalgıç ısıtıcı · ±2 °C kontrol hassasiyeti · tatlı ve deniz suyu · 50 W · 50–100 litre",powerW:50,recommendedMinL:50,recommendedMaxL:100,sourceUrl:`${qimei}dophin-aquarium-preset-plastic-heater-ah1011.html`},
  {id:"dophin-ah-1000-10",category:"heater",brand:"Dophin",model:"AH-1000 10 W",specifications:"Termostatlı, 26–28 °C ön ayarlı ısıtıcı · tatlı ve deniz suyu · 10 W · 15 litreye kadar",powerW:10,recommendedMaxL:15,sourceUrl:dophinAh1000Source},
  {id:"dophin-ah-1001-25",category:"heater",brand:"Dophin",model:"AH-1001 25 W",specifications:"Termostatlı, 26–28 °C ön ayarlı ısıtıcı · tatlı ve deniz suyu · 25 W · 30 litreye kadar",powerW:25,recommendedMaxL:30,sourceUrl:dophinAh1000Source},
  // Sera: ürün sayfası hacmi ve ürün numarasını, kılavuz debiyi ve gücü yazıyor.
  {id:"sera-uvc-xtreme-800",category:"filter",brand:"Sera",model:"UVC-Xtreme 800",specifications:"Elektronik ayarlı, amalgam UV-C lambalı dış filtre · 24 V DC · 450–840 L/saat · azami 24 W · 5 W UV-C · 100–800 litre · ürün no. 32147",ratedFlowLph:840,powerW:24,integratedUvcW:5,recommendedMinL:100,recommendedMaxL:800,adjustableFlow:true,sourceUrl:seraUvcXtremeSource,additionalSourceUrls:[seraUvcXtremeManual]},
  {id:"sera-uvc-xtreme-1200",category:"filter",brand:"Sera",model:"UVC-Xtreme 1200",specifications:"Elektronik ayarlı, amalgam UV-C lambalı dış filtre · 24 V DC · 570–1220 L/saat · azami 34 W · 5 W UV-C · 200–1200 litre · ürün no. 32148",ratedFlowLph:1220,powerW:34,integratedUvcW:5,recommendedMinL:200,recommendedMaxL:1200,adjustableFlow:true,sourceUrl:seraUvcXtremeSource,additionalSourceUrls:[seraUvcXtremeManual]},
  {id:"sera-bioactive-if-400-uv",category:"filter",brand:"Sera",model:"bioactive IF 400 + UV",specifications:"Yüzey ve yan emişli, ayarlanabilir FP 750 pompalı UV-C iç filtre · 750 L/saat · 12 W pompa · 5 W UV-C · 400 litreye kadar · ürün no. 30598",ratedFlowLph:750,integratedUvcW:5,recommendedMaxL:400,adjustableFlow:true,sourceUrl:"https://www.sera.de/en/product/freshwater-aquarium/sera-bioactive-if-400-uv/",additionalSourceUrls:["https://www.sera.de/fileadmin/user_upload/manuals/sourcefiles/30598_sera_bioactive_IF_400UV_2014-08_INT.pdf"]},
  {id:"sera-internal-filter-f400-adjustable",category:"filter",brand:"Sera",model:"internal filter F400 adjustable",specifications:"Ayarlanabilir, ince süngerli iç filtre · 230 V / 50 Hz · 400 L/saat · 4 W · ürün no. 06821",ratedFlowLph:400,powerW:4,adjustableFlow:true,sourceUrl:seraInternalFilterFSource,additionalSourceUrls:[seraInternalFilterFManual]},
  {id:"sera-internal-filter-f700-adjustable",category:"filter",brand:"Sera",model:"internal filter F700 adjustable",specifications:"Ayarlanabilir, ince süngerli iç filtre · 230 V / 50 Hz · 700 L/saat · 5 W · ürün no. 06825",ratedFlowLph:700,powerW:5,adjustableFlow:true,sourceUrl:seraInternalFilterFSource,additionalSourceUrls:[seraInternalFilterFManual]},
  {id:"sera-internal-filter-f1200-adjustable",category:"filter",brand:"Sera",model:"internal filter F1200 adjustable",specifications:"Ayarlanabilir, ince süngerli iç filtre · 230 V / 50 Hz · 1200 L/saat · 15 W · ürün no. 06827",ratedFlowLph:1200,powerW:15,adjustableFlow:true,sourceUrl:seraInternalFilterFSource,additionalSourceUrls:[seraInternalFilterFManual]},
  // Tropical: yalnız ürün adındaki litre ile İngilizce açıklamanın aynı olduğu Standard 60 alındı.
  {id:"tropical-cristal-standard-60",category:"filter",brand:"Tropical",model:"Cristal Standard Filter 60 l",specifications:"Hava motoruyla çalışan biyolojik sünger filtre · tatlı ve deniz suyu · 60 litreye kadar · ürün no. 00215",recommendedMaxL:60,requiresAirPump:true,sourceUrl:"https://tropical.pl/tropical/product/-cristal-standard-filter-60-l"},
] satisfies EquipmentProfile[]).map((item): EquipmentProfile => ({ ...item, verifiedAt: canberkPackage1VerifiedAt }));
// Canberk'in dalından paket 3 (2026-11-29, motor 1.23.0, karar 0049): üreticinin "No constant temperature heating, do place a thermometer to read
// water temperature." dediği ısıtıcı. `requiresExternalTemperatureControl` yalnız üreticinin bunu açıkça yazdığı cihazda true olur.
const canberkPackage3Equipment: EquipmentProfile[] = [
  {id:"dophin-ah-1002-10",category:"heater",brand:"Dophin",model:"AH-1002 10 W",specifications:"Sabit sıcaklık kontrolü olmayan ısıtıcı · tatlı ve deniz suyu · üretici suyun sıcaklığını termometreyle izlemeyi istiyor · 10 W · 20 litreye kadar",powerW:10,recommendedMaxL:20,requiresExternalTemperatureControl:true,sourceUrl:dophinAh1000Source,verifiedAt:"2026-11-29"},
];

export const hardwareEquipmentCatalog: EquipmentProfile[] = [
  ...fluvalCurrentPSeriesHeaters,
  ...fluvalCurrentPumpsAndSkimmers,
  {id:"chihiros-heater-pro-12-16",category:"heater",brand:"Chihiros",model:"Heater Pro 12/16 mm (EU)",specifications:"Uygulama kontrollü dış hat ısıtıcısı · 10–35 °C · 10–1000 W dinamik çıkış · 650 litreye kadar",recommendedMaxL:650,sourceUrl:"https://www.chihirosaquaticstudio.com/products/chihiros-heater-pro-eu-version",verifiedAt:"2026-08-24"},
  {id:"chihiros-heater-pro-16-22",category:"heater",brand:"Chihiros",model:"Heater Pro 16/22 mm (EU)",specifications:"Uygulama kontrollü dış hat ısıtıcısı · 10–35 °C · 10–1000 W dinamik çıkış · 650 litreye kadar",recommendedMaxL:650,sourceUrl:"https://www.chihirosaquaticstudio.com/products/chihiros-heater-pro-eu-version",verifiedAt:"2026-08-24"},
  ...seraFilters,
  ...dennerleFilters,
  ...dennerleHeaters,
  ...dennerleExpandedEquipment,
  ...dennerleCurrentCo2Equipment,
  ...dennerleCurrentOtherEquipment,
  ...ferplastFilters,
  ...ferplastHeaters,
  ...ferplastCurrentEquipment,
  ...boyuFilters,
  ...boyuAirAndCo2,
  ...xinyouFilters,
  ...adaFilters,
  ...adaCo2,
  ...adaCurrentEquipment,
  ...jenecaFilters,
  ...jenecaCurrentFilters,
  ...jenecaAirPumps,
  ...jenecaHeaters,
  ...jenecaOfficialAdditional,
  ...jenecaOfficialExpandedFilters,
  ...jenecaOfficialUvFilters,
  ...jenecaOfficialExpandedAirPumps,
  ...jenecaOfficialPumpsAndWaveMakers,
  ...jenecaOfficialExpandedHeaters,
  ...jenecaOfficialExpandedLighting,
  ...jenecaOfficialAirStones,
  ...jenecaOfficialAccessories,
  ...eurostarFilters,
  ...xlproFilters,
  ...xlproReplacementParts,
  ...ejetFilters,
  ...dophinCurrentFilters,
  ...rsFilters,
  ...lifetechEquipment,
  ...jblExpandedEquipment,
  ...yikedaEquipment,
  ...haqosEquipment,
  ...jingyeEquipment,
  ...accessoryEquipment,
  ...waterbearEquipment,
  ...regentEquipment,
  ...sharkEquipment,
  ...armaturkEquipment,
  ...mecEquipment,
  ...mecAirDrivenFilters,
  ...netleaPumps,
  ...netleaFilters,
  ...netleaCurrentEquipment,
  ...soboExpandedEquipment,
  ...sunsunHangOnFilters,
  ...sunsunHw700Filters,
  ...sunsunCompactFilters,
  ...sunsunInternalFilters,
  ...sunsunWaterPumps,
  ...sunsunUvFilters,
  ...sunsunTurkeyCurrentExtras,
  ...resunWaterPumps,
  ...resunFilters,
  ...resunOfficialFilterSeries,
  ...resunOfficialUvClarifiers,
  ...resunOfficialCurrentWaterPumps,
  ...resunOfficialCurrentAirPumps,
  ...resunOfficialCurrentHeaters,
  ...resunOfficialCurrentLighting,
  ...resunOfficialCurrentChillers,
  ...resunOfficialCurrentAccessories,
  ...resunLpAdditional,
  ...resunAutomaticFeeders,
  ...resunCurrentCareAccessories,
  ...eheimCurrentPumpsAndFeeding,
  ...eheimCurrentSmartEquipment,
  ...eheimCurrentInternalAndHangOnFilters,
  ...e4ShopEquipment,
  ...canberkPackage1Equipment,
  ...canberkPackage3Equipment,
];
