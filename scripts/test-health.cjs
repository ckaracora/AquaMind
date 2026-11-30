const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const Module = require("node:module");
const ts = require("typescript");

const projectRoot = path.resolve(__dirname, "..");
const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function resolveAquaMindAlias(request, parent, isMain, options) {
  const resolvedRequest = request.startsWith("@/")
    ? path.join(projectRoot, "src", request.slice(2))
    : request;
  return originalResolveFilename.call(this, resolvedRequest, parent, isMain, options);
};
require.extensions[".ts"] = function compileTypeScript(module, filename) {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: filename,
  });
  module._compile(output.outputText, filename);
};

const { analyzeAquarium } = require("../src/lib/health-analysis.ts");
const { speciesById } = require("../src/data/catalog-species.ts");

const aquarium = (overrides = {}) => ({
  id: "test-aquarium",
  name: "Test",
  type: "freshwater",
  lengthCm: 60,
  widthCm: 35,
  heightCm: 40,
  netVolumeLiters: 70,
  setupDate: "2026-01-01",
  ...overrides,
});
const animal = (catalogId, commonName, quantity = 1) => ({
  id: `animal-${catalogId}`,
  aquariumId: "test-aquarium",
  catalogId,
  commonName,
  category: "fish",
  quantity,
  addedAt: "2026-01-01",
});
const device = (catalogId, category, brand, model) => ({
  id: `device-${catalogId}`,
  aquariumId: "test-aquarium",
  catalogId,
  category,
  brand,
  model,
  installedAt: "2026-01-01",
});
const warningTitles = analysis => analysis.warnings.map(item => item.title);
// 1.19.0 (karar 0044): iki kırmızı alan uyarısının başlığı ayrıldı ("akvaryum çok küçük": hacim gerekenin yarısından az; "akvaryumun uzunluğu ya da
// derinliği yetersiz": İsviçre ölçü sınırı). Bu senaryolar türün bu akvaryuma önerilmediğini sınar; hangisinin çıktığı katalogdaki kaynaklı
// değere bağlıdır, bu yüzden kırmızı alan uyarısı koddan aranır.
const RED_SPACE_CODES = new Set(["spaceTooSmall", "spaceSevere"]);
const redSpaceWarning = (analysis, name) => analysis.warnings.find((warning) => RED_SPACE_CODES.has(warning.code) && warning.title.startsWith(`${name}: `));
/** Herhangi bir alan uyarısı (sarı ya da kırmızı); değeri kontrol turunda değişebilen kayıtlar için. */
const SPACE_CODES = new Set(["spaceLimited", "spaceNarrow", "spaceTooSmall", "spaceSevere"]);
const spaceWarningFor = (analysis, name) => analysis.warnings.find((warning) => SPACE_CODES.has(warning.code) && warning.title.startsWith(`${name}: `));
const metric = (analysis, key) => analysis.metrics.find(item => item.key === key);

{
  const analysis = analyzeAquarium(
    aquarium(),
    [animal("neon-tetra", "Neon tetra", 8)],
    [
      device("aquael-pat-mini", "filter", "Aquael", "PAT Mini"),
      device("aquael-ultra-75", "heater", "Aquael", "Ultra Heater 75 W"),
    ],
    { id: "water-1", aquariumId: "test-aquarium", measuredAt: "2026-01-02", temperature: 25, ph: 7 },
  );
  assert.equal(metric(analysis, "confidence").score, 100, "Tam katalog verisi %100 güven vermeli");
  assert(!warningTitles(analysis).includes("Filtre akışı güçlü olabilir"));
  assert(!warningTitles(analysis).includes("Isıtıcı hacimle eşleşmiyor"));
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 25, lengthCm: 40 }),
    [animal("betta", "Beta balığı")],
    [device("oase-biomaster2-350", "filter", "Oase", "BioMaster² 350")],
  );
  assert(warningTitles(analysis).includes("Filtre akışı güçlü olabilir"), "Aşırı filtre debisi uyarılmalı");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 180, lengthCm: 100 }),
    [animal("neon-tetra", "Neon tetra", 8)],
    [device("eheim-thermo-50", "heater", "Eheim", "Thermocontrol 50 W")],
  );
  assert(warningTitles(analysis).includes("Isıtıcı gücü yetersiz olabilir"), "Küçük ısıtıcı uyarılmalı");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 25, lengthCm: 40 }),
    [animal("betta", "Beta balığı")],
    [device("tetra-ht-25", "heater", "Tetra", "HT 25 Electronic")],
  );
  assert.equal(metric(analysis, "heater").status, "good", "Üreticinin 10–25 L aralığındaki HT 25 uygun değerlendirilmeli");
  assert.equal(metric(analysis, "confidence").score, 100, "Üretici hacim aralığı veri güvenini tamamlamalı");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 30, lengthCm: 45 }),
    [animal("betta", "Beta balığı")],
    [device("tetra-ht-25", "heater", "Tetra", "HT 25 Electronic")],
  );
  assert.equal(metric(analysis, "heater").status, "danger", "Üreticinin 25 L üst sınırını aşan HT 25 yetersiz değerlendirilmeli");
  assert(warningTitles(analysis).includes("Isıtıcı gücü yetersiz olabilir"), "HT 25 için üretici hacim üst sınırı aşılırsa açık uyarı verilmeli");
}

{
  const equipment = [device("eheim-thermocontrol-plus-e-250", "heater", "Eheim", "thermocontrol+ e 250")];
  const suitable = analyzeAquarium(
    aquarium({ netVolumeLiters: 500, lengthCm: 150 }),
    [animal("neon-tetra", "Neon tetra", 8)],
    equipment,
  );
  const undersized = analyzeAquarium(
    aquarium({ netVolumeLiters: 650, lengthCm: 180 }),
    [animal("neon-tetra", "Neon tetra", 8)],
    equipment,
  );
  assert.equal(metric(suitable, "heater").status, "good", "Eheim thermocontrol+ e 250 üreticinin 400–600 L aralığında uygun değerlendirilmeli");
  assert.equal(metric(undersized, "heater").status, "danger", "Eheim thermocontrol+ e 250 üreticinin 600 L üst sınırı aşılınca yetersiz değerlendirilmeli");
  assert(warningTitles(undersized).includes("Isıtıcı gücü yetersiz olabilir"), "Eheim akıllı ısıtıcı üst hacmi aşılırsa kullanıcı açıkça uyarılmalı");
}

{
  const equipment = [device("eheim-professionel-4plus-250t", "filter", "Eheim", "Professionel 4+ 250T")];
  const suitable = analyzeAquarium(
    aquarium({ netVolumeLiters: 200, lengthCm: 100 }),
    [animal("neon-tetra", "Neon tetra", 8)],
    equipment,
  );
  const undersized = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 120 }),
    [animal("neon-tetra", "Neon tetra", 8)],
    equipment,
  );
  assert.equal(metric(suitable, "heater").status, "good", "Eheim Professionel 4+ 250T entegre 210 W ısıtıcısıyla 120–250 L aralığında uygun değerlendirilmeli");
  assert.equal(metric(undersized, "heater").status, "danger", "Eheim Professionel 4+ 250T üreticinin 250 L üst sınırı aşılınca ısıtıcı açısından yetersiz değerlendirilmeli");
  assert(warningTitles(undersized).includes("Isıtıcı gücü yetersiz olabilir"), "Eheim termofiltre üst hacmi aşılırsa kullanıcı ısıtıcı açısından uyarılmalı");
}

{
  const tank = aquarium({ netVolumeLiters: 80, lengthCm: 60 });
  const animals = [animal("neon-tetra", "Neon tetra", 8)];
  const withoutHeater = analyzeAquarium(tank, animals, []);
  const analysis = analyzeAquarium(
    tank,
    animals,
    [device("jbl-protemp-b-20-iii", "heater", "JBL", "PROTEMP b20 III")],
  );
  assert.deepEqual({ ...metric(analysis, "heater"), detail: "", detailCode: "" }, { ...metric(withoutHeater, "heater"), detail: "", detailCode: "" }, "Taban ısıtma kablosu ana su ısıtıcısı gibi değerlendirilmemeli");
  assert.match(metric(analysis, "heater").detail, /Katalogdan ısıtıcı bulunamadı/, "Taban ısıtıcısı tek başına ana ısıtıcı sayılmamalı");
  assert.equal(metric(withoutHeater, "heater").detail, "Isıtıcı kayıtlı değil", "Hiç ısıtıcı kaydı olmayan akvaryumda açıklama ısıtıcının kayıtlı olmadığını söylemeli (motor 1.14.0)");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 20, lengthCm: 35 }),
    [animal("betta", "Beta balığı")],
    [device("fluval-t100", "heater", "Fluval", "T100")],
  );
  assert(warningTitles(analysis).includes("Isıtıcı akvaryuma göre güçlü olabilir"), "Aşırı güçlü ısıtıcı uyarılmalı");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 100, lengthCm: 80 }),
    [animal("neon-tetra", "Neon tetra", 8)],
    [device("jeneca-gd-320", "filter", "Jeneca", "GD-320")],
  );
  assert(warningTitles(analysis).includes("Ekipman kapasite bilgisi eksik"));
  assert(analysis.warnings.some((warning) => warning.message.includes("Jeneca GD-320")), "Eksik kapasite uyarısı kullanıcıya sorunlu marka ve modeli söylemeli");
  assert(analysis.warnings.some((warning) => warning.message.includes("Jeneca/ALEAS üretici kataloğu")), "Tek eksik ekipman uyarısı katalogdaki doğrulama nedenini göstermeli");
  assert(metric(analysis, "confidence").score < 100, "Debisi bilinmeyen filtre tam güven vermemeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 100, lengthCm: 80 }),
    [animal("neon-tetra", "Neon tetra", 8)],
    [device("jeneca-gd-403", "filter", "Jeneca", "GD-403")],
  );
  const warning = analysis.warnings.find((item) => item.title === "Ekipman kapasite bilgisi eksik");
  assert(warning?.message.includes("500 L/saat ve 8 W"), "Çelişkili ekipman uyarısı resmî kaynaktaki değeri açıklamalı");
  assert(warning?.message.includes("800 L/saat ve 10 W"), "Çelişkili ekipman uyarısı ikincil kaynaktaki farklı değeri açıklamalı");
  assert(warning?.message.includes("Çelişki çözülene kadar"), "Çelişkili ekipman uyarısı neden hesap dışı kaldığını açıklamalı");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 70, lengthCm: 60 }),
    [animal("neon-tetra", "Neon tetra", 8)],
    [device("jeneca-ym-03", "filter", "Jeneca", "YM-03")],
  );
  assert.equal(metric(analysis, "filter").status, "danger", "Yüzey skimmeri tek başına ana filtrasyon olarak yeterli sayılmamalı");
  assert(warningTitles(analysis).includes("Ana filtre gerekli"), "Yalnız skimmer seçildiğinde ana filtre uyarısı gösterilmeli");
  assert(!warningTitles(analysis).includes("Filtre akışı güçlü olabilir"), "Skimmer debisi ana filtre çevrimine eklenmemeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 70, lengthCm: 60 }),
    [animal("neon-tetra", "Neon tetra", 8)],
    [device("jeneca-ym-01", "filter", "Jeneca", "YM-01")],
  );
  assert.equal(metric(analysis, "filter").status, "danger", "Pompasız yüzey emiş aparatı filtre puanını yükseltmemeli");
  assert(warningTitles(analysis).includes("Ana filtre gerekli"), "Yalnız pasif yüzey emici seçildiğinde ana filtre uyarısı gösterilmeli");
  assert(!warningTitles(analysis).includes("Ekipman kapasite bilgisi eksik"), "Pompasız aksesuar yanlışlıkla kapasite eksiği sayılmamalı");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 400, lengthCm: 150 }),
    [animal("oscar", "Astronot"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Astronot")?.level, "danger", "Astronot 540 litre/150 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Yırtıcı-küçük tür eşleşmesi uyarılmalı");
  assert(warningTitles(analysis).includes("Astronot: özel bakım gereksinimi"), "Astronot filtrasyon, ısıtıcı, su değişimi ve beslenme güvenliğini göstermeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 700, lengthCm: 160 }),
    [animal("rope-fish", "Ropefish")],
    [],
  );
  assert(warningTitles(analysis).includes("Ropefish: özel bakım gereksinimi"), "Tek başına beslenen kaçışçı tür için de kapak uyarısı gösterilmeli");
  assert(analysis.warnings.some((warning) => warning.message.includes("hava boşluğu")), "Ropefish yüzeyden hava alma gereksinimi açıklanmalı");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 120 }),
    [animal("chinese-algae-eater", "Çin yosun yiyici"), animal("pearl-gourami", "İnci gurami", 2)],
    [],
  );
  assert(warningTitles(analysis).includes("Çin yosun yiyici: tank arkadaşı seçimine dikkat"), "Bölgeci ve yavaş balıkları taciz edebilen türler uyarılmalı");
  // Motor 1.14.0 (karar 0037): topluluk notu sarı uyarı olarak kalır, puanı düşürmez; ölçütü aynı tür kavgasının cezası (30) dikkatte tutar.
  assert.equal(analysis.warnings.find((warning) => warning.title === "Çin yosun yiyici: tank arkadaşı seçimine dikkat")?.level, "warning");
  assert.deepEqual([metric(analysis, "compatibility").score, metric(analysis, "compatibility").status, metric(analysis, "compatibility").detailCode], [70, "warning", "conspecific"], "Topluluk notu cezasız; aynı tür kavgası riski uyarı seviyesinde gösterilmeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 120 }),
    [animal("pictus-catfish", "Pictus kedi balığı", 3), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Pictus ile küçük tetra eşleşmesi avlanma riski üretmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 100, lengthCm: 80 }),
    [animal("red-eyed-puffer", "Kırmızı gözlü balon balığı", 2), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Kırmızı gözlü balon balığı için tür akvaryumu önerilir"), "Agresif tatlı su balon balığı topluluk akvaryumunda tehlike üretmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium(),
    [animal("neon-tetra", "Neon tetra", 8)],
    [device("unknown-filter", "filter", "Bilinmeyen", "X")],
  );
  assert(warningTitles(analysis).includes("Katalogla eşleşmeyen ekipman kaydı var"));
  assert(metric(analysis, "confidence").score < 100, "Eşleşmeyen filtre güven puanını düşürmeli");
}

{
  const analysis = analyzeAquarium(
    aquarium(),
    [animal("neon-tetra", "Neon tetra", 8)],
    [device("ista-bio-sponge-mini", "filter", "ISTA", "Bio Sponge Mini")],
  );
  assert(warningTitles(analysis).includes("Sünger filtre için hava motoru gerekli"), "Hava motorsuz pipo filtre uyarılmalı");
  assert.equal(metric(analysis, "filter").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium(),
    [animal("neon-tetra", "Neon tetra", 8)],
    [
      device("ista-bio-sponge-mini", "filter", "ISTA", "Bio Sponge Mini"),
      device("resun-air-500", "air_pump", "Resun", "AIR-500"),
    ],
  );
  assert(!warningTitles(analysis).includes("Sünger filtre için hava motoru gerekli"), "Hava motoru eklenince pipo filtre bağlantısı hazır olmalı");
  assert.equal(metric(analysis, "filter").status, "good");
  assert.equal(metric(analysis, "confidence").score, 100);
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 75, lengthCm: 60 }),
    [animal("pea-puffer", "Cüce puffer"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Cüce puffer için tür akvaryumu önerilir"), "Tür akvaryumu gereksinimi uyarılmalı");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 120 }),
    [animal("convict-cichlid", "Convict ciklet", 2), animal("yellow-lab", "Sarı prenses", 5)],
    [],
  );
  assert(warningTitles(analysis).includes("Convict ciklet için tür akvaryumu önerilir"), "Convict topluluk akvaryumunda agresiflik uyarısı vermeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 250, lengthCm: 120 }),
    [animal("demasoni-cichlid", "Demasoni", 6), animal("ramirezi", "Ramirezi", 2)],
    [],
  );
  assert(warningTitles(analysis).includes("Türlerin pH ihtiyaçları uyuşmuyor"), "Malawi ve yumuşak su cikletleri birlikte seçildiğinde pH çakışması uyarılmalı");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 90, lengthCm: 70 }),
    [animal("golden-wonder-killifish", "Golden Wonder killifish"), animal("cherry-shrimp", "Kiraz karides", 10)],
    [],
  );
  assert(warningTitles(analysis).includes("Kiraz karides için avlanma riski"), "Golden Wonder küçük karideslerle birlikte seçildiğinde avlanma uyarısı vermeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 500, lengthCm: 180 }),
    [animal("rainbow-shiner", "Rainbow Shiner", 6), animal("discus", "Diskus", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Türlerin sıcaklık ihtiyaçları uyuşmuyor"), "Soğuk su ve sıcak su türleri birlikte seçildiğinde sıcaklık çakışması uyarılmalı");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 100, lengthCm: 75 }),
    [animal("dwarf-chain-loach", "Cüce zincir loach", 2)],
    [],
  );
  assert(warningTitles(analysis).includes("Cüce zincir loach: grup sayısı düşük"), "Cüce zincir loach küçük grupla girildiğinde sosyal ihtiyaç uyarısı vermeli");
  assert.deepEqual([metric(analysis, "social").score, metric(analysis, "social").status], [60, "warning"], "Tek türde düşük grup sosyal ölçütü 60'ın altına düşürmemeli (motor 1.14.0)");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 100, lengthCm: 80 }),
    [animal("neon-tetra", "Neon tetra", 4), animal("neon-tetra", "Neon tetra", 4)],
    [device("aquael-pat-mini", "filter", "Aquael", "PAT Mini")],
  );
  assert(!warningTitles(analysis).includes("Neon tetra: grup sayısı düşük"), "4 + 4 neon toplam sekiz kişilik sürü sayılmalı");
  assert.equal(metric(analysis, "social").status, "good");
  assert.equal(metric(analysis, "confidence").score, 100, "Birleştirilen doğrulanmış kayıtlar veri güveninde kaybolmamalı");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 80, lengthCm: 60 }),
    [animal("axolotl", "Axolotl"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Axolotl için tür akvaryumu önerilir"), "Axolotl balıklarla birlikte seçildiğinde tür akvaryumu uyarısı vermeli");
  assert(warningTitles(analysis).includes("Türlerin sıcaklık ihtiyaçları uyuşmuyor"), "Axolotl tropikal balıklarla seçildiğinde sıcaklık çakışması uyarılmalı");
  assert(warningTitles(analysis).includes("Axolotl: özel bakım gereksinimi"), "Axolotl için soğuk su ve düşük akıntı uyarısı görünmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("african-clawed-frog", "Afrika pençeli kurbağası")],
    [],
  );
  assert(warningTitles(analysis).includes("Afrika pençeli kurbağası: özel bakım gereksinimi"), "Pençeli kurbağa için kapak, hava boşluğu ve taban uyarısı görünmeli");
  assert.equal(metric(analysis, "confidence").score, 100, "Doğrulanmış amfibi kaydı veri güvenini düşürmemeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 350, lengthCm: 150 }),
    [animal("green-terror", "Green Terror"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Green Terror: tank arkadaşı seçimine dikkat"), "Green Terror başka türlerle seçildiğinde bölgecilik uyarısı vermeli");
  // Motor 1.14.0 (karar 0037): topluluk notu sarı uyarıdır, tür uyumunu düşürmez.
  assert.deepEqual([metric(analysis, "compatibility").score, metric(analysis, "compatibility").status, metric(analysis, "compatibility").detailCode], [100, "good", "compatible"], "Topluluk notu tür uyumu puanını düşürmemeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 120 }),
    [animal("redhead-tapajos", "Red Head Tapajos", 3)],
    [],
  );
  assert(warningTitles(analysis).includes("Red Head Tapajos: grup sayısı düşük"), "Tapajos üçlü girildiğinde altılı grup gereksinimi uyarılmalı");
  assert(warningTitles(analysis).includes("Red Head Tapajos: özel bakım gereksinimi"), "Tapajos için ince kum ve oturmuş tank uyarısı görünmeli");
  assert.deepEqual([metric(analysis, "social").score, metric(analysis, "social").status], [60, "warning"], "Tek türde düşük grup sosyal ölçütü 60'ın altına düşürmemeli (motor 1.14.0)");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 500, lengthCm: 150 }),
    [animal("tropheus-moorii", "Moorii Tropheus", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Moorii Tropheus: grup sayısı düşük"), "Moorii Tropheus küçük koloniyle girildiğinde en az 15 birey uyarısı vermeli");
  assert(warningTitles(analysis).includes("Moorii Tropheus: özel bakım gereksinimi"), "Moorii Tropheus için kayalık kurulum, oksijen ve bitkisel diyet uyarısı görünmeli");
  assert.deepEqual([metric(analysis, "social").score, metric(analysis, "social").status], [60, "warning"], "Tek türde düşük grup sosyal ölçütü 60'ın altına düşürmemeli (motor 1.14.0)");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 500, lengthCm: 150 }),
    [animal("texas-cichlid", "Texas ciklet"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Texas ciklet için tür akvaryumu önerilir"), "Texas ciklet küçük topluluk balıklarıyla girildiğinde tür akvaryumu uyarısı vermeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 500, lengthCm: 150 }),
    [animal("bala-shark", "Bala Shark", 3)],
    [],
  );
  // Motor 1.14.0 (karar 0037): 150 × 35 × 40 cm'de yalnız genişlik (2 × 35 cm) yetmiyor; alan uyarısı sarı "akvaryum bu tür için dar".
  assert.equal(analysis.warnings.find((warning) => warning.title === "Bala Shark: akvaryum bu tür için dar")?.level, "warning", "Bala Shark yetişkin sürüsü küçük hacim ve dar akvaryuma önerilmemeli");
  assert(!redSpaceWarning(analysis, "Bala Shark"), "Yalnız genişlik yetmediğinde kırmızı alan uyarısı çıkmamalı");
  assert(warningTitles(analysis).includes("Bala Shark: grup sayısı düşük"), "Bala Shark üçlü girildiğinde altılı sürü gereksinimi uyarılmalı");
  assert(warningTitles(analysis).includes("Bala Shark: özel bakım gereksinimi"), "Bala Shark için büyüme, kapak ve oksijen uyarısı görünmeli");
  assert.deepEqual([metric(analysis, "social").score, metric(analysis, "social").status], [60, "warning"], "Tek türde düşük grup sosyal ölçütü 60'ın altına düşürmemeli (motor 1.14.0)");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 120, lengthCm: 60 }),
    [animal("chocolate-gourami", "Çikolata gurami", 3), animal("guppy", "Lepistes", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Çikolata gurami: grup sayısı düşük"), "Çikolata gurami üçlü girildiğinde altılı grup gereksinimi uyarılmalı");
  assert(warningTitles(analysis).includes("Türlerin pH ihtiyaçları uyuşmuyor"), "Çikolata gurami sert su canlılarıyla seçildiğinde pH çakışması uyarılmalı");
  assert(warningTitles(analysis).includes("Çikolata gurami: özel bakım gereksinimi"), "Çikolata gurami için siyah su ve kararlı su uyarısı görünmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 500, lengthCm: 150 }),
    [animal("jaguar-cichlid", "Jaguar ciklet"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Jaguar ciklet")?.level, "danger", "Jaguar ciklet 680 litreden ve 182 cm'den küçük akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Jaguar ciklet küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Jaguar ciklet için tür akvaryumu önerilir"), "Jaguar ciklet karma toplulukta tehlike üretmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 120 }),
    [animal("dark-edged-splitfin", "Koyu kenarlı Splitfin", 6), animal("discus", "Diskus", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Türlerin sıcaklık ihtiyaçları uyuşmuyor"), "Serin su Splitfin tropikal Diskus ile seçildiğinde sıcaklık çakışması uyarılmalı");
  assert(warningTitles(analysis).includes("Koyu kenarlı Splitfin için tür akvaryumu önerilir"), "Koyu kenarlı Splitfin karma topluluğa önerilmemeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 120 }),
    [animal("madagascar-rainbowfish", "Madagaskar gökkuşağı balığı", 10), animal("red-zebra-mbuna", "Kırmızı zebra ciklet", 4)],
    [],
  );
  assert(warningTitles(analysis).includes("Türlerin pH ihtiyaçları uyuşmuyor"), "Madagaskar gökkuşağı alkali Malawi cikletiyle seçildiğinde pH çakışması uyarılmalı");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 250, lengthCm: 120 }),
    [animal("strawberry-rasbora", "Çilek rasbora", 6), animal("red-zebra-mbuna", "Kırmızı zebra ciklet", 4)],
    [],
  );
  assert(warningTitles(analysis).includes("Çilek rasbora: grup sayısı düşük"), "Çilek rasbora altılı girildiğinde en az on ikili sürü gereksinimi uyarılmalı");
  assert(warningTitles(analysis).includes("Türlerin pH ihtiyaçları uyuşmuyor"), "Hassas asidik su rasborası alkali Malawi cikletiyle seçildiğinde pH çakışması uyarılmalı");
  assert(warningTitles(analysis).includes("Çilek rasbora: özel bakım gereksinimi"), "Çilek rasbora için olgun yumuşak su ve düşük nitrat uyarısı görünmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 180, lengthCm: 100 }),
    [animal("zebra-pleco-l046", "Zebra vatoz L046"), animal("goldfish", "Japon balığı", 2)],
    [],
  );
  assert(warningTitles(analysis).includes("Türlerin sıcaklık ihtiyaçları uyuşmuyor"), "Sıcak su uzmanı Zebra vatoz serin su Japon balığıyla seçildiğinde sıcaklık çakışması uyarılmalı");
  assert(warningTitles(analysis).includes("Zebra vatoz L046: özel bakım gereksinimi"), "Zebra vatoz için yüksek oksijen, mağara ve etçil beslenme uyarısı görünmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 120 }),
    [animal("red-clawed-crayfish", "Kırmızı kıskaçlı kerevit"), animal("guppy", "Lepistes", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Lepistes için avlanma riski"), "Kırmızı kıskaçlı kerevit küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Kırmızı kıskaçlı kerevit için tür akvaryumu önerilir"), "Kırmızı kıskaçlı kerevit karma akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Kırmızı kıskaçlı kerevit: özel bakım gereksinimi"), "Kerevit için kapak, mağara ve sert su uyarısı görünmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ type: "freshwater", netVolumeLiters: 100, lengthCm: 60 }),
    [animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2)],
    [],
  );
  assert(warningTitles(analysis).includes("Ocellaris palyaço balığı: akvaryum türü uyumsuz"), "Deniz balığı tatlı su akvaryumunda açık tehlike üretmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ type: "saltwater", netVolumeLiters: 100, lengthCm: 60 }),
    [animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2)],
    [],
    { id: "marine-water-missing-sg", aquariumId: "test-aquarium", measuredAt: "2026-08-31", temperature: 25, ph: 8.1 },
  );
  assert(warningTitles(analysis).includes("Özgül ağırlık ölçümü gerekli"), "Deniz canlısında tuzluluk ölçümü yoksa kullanıcı uyarılmalı");
  assert(!warningTitles(analysis).includes("Ocellaris palyaço balığı: akvaryum türü uyumsuz"), "Ocellaris tuzlu su akvaryumunda yaşam ortamı uyarısı üretmemeli");
}

// Motor 1.13.0 (karar 0029, 0030): deniz akvaryumunda özgül ağırlık OATA'nın ev akvaryumu hedefiyle karşılaştırılır. Akvaryumda deniz
// omurgasızı yoksa yalnız balık hedefi 1,017–1,025 (1.16.0'dan beri, karar 0041: üst sınır OATA'nın deniz balığı bakım kartlarından); hedef dışı
// sarı uyarı, 1,017–1,026 dışı kesin tehlike. 1.17.0'dan beri (karar 0042) bu aralığın bir okuma basamağı dışı da sarıdır: yalnız balıklı
// akvaryumda 1,016 ve 1,027 dahil; ötesi kesin tehlike.
for (const [specificGravity, expected] of [[1.018, "none"], [1.025, "none"], [1.026, "warning"], [1.016, "warning"], [1.027, "warning"], [1.015, "danger"], [1.028, "danger"]]) {
  const analysis = analyzeAquarium(
    aquarium({ type: "saltwater", netVolumeLiters: 100, lengthCm: 60 }),
    [animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2)],
    [],
    { id: "marine-water-sg", aquariumId: "test-aquarium", measuredAt: "2026-08-31", temperature: 25, ph: 8.1, specificGravity },
  );
  const titles = warningTitles(analysis);
  assert.equal(titles.includes("Özgül ağırlık hedefin dışında"), expected === "warning", `${specificGravity}: yalnız balıklı akvaryum hedefinin dışı sarı uyarı olmalı`);
  assert.equal(titles.includes("Özgül ağırlık güvenli aralığın dışında"), expected === "danger", `${specificGravity}: kesin tehlike sınırının dışı tehlike olmalı`);
  assert(!titles.includes("Özgül ağırlık canlı aralığı dışında"), "Deniz canlısının kaydında artık özgül ağırlık aralığı yok");
  if (expected === "danger") assert(analysis.score <= 49, "Güvenli aralığın dışındaki tuzluluk genel puanı en çok 49'a çekmeli");
  if (expected === "warning") assert.equal(metric(analysis, "water").status, "warning", "Tek hedef dışı deniz suyu değeri su metriğini uyarı seviyesine düşürmeli");
}

// Motor 1.17.0 (karar 0042): omurgasızlı deniz akvaryumunda hedef 1,024–1,026; sarı bant yalnız üst uçta (1,027 dahil). Alt uçta kesin
// tehlike sınırı 1,017'de kalır (1,017 sarı, 1,016 kesin tehlike). Temizlikçi karides katalogda "shrimp" kategorisindedir: hedef "omurgasızlı".
for (const [specificGravity, expected] of [[1.016, "danger"], [1.017, "warning"], [1.024, "none"], [1.026, "none"], [1.027, "warning"], [1.028, "danger"]]) {
  const analysis = analyzeAquarium(
    aquarium({ type: "saltwater", netVolumeLiters: 100, lengthCm: 60 }),
    [animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2), { ...animal("cleaner-shrimp", "Temizlikçi karides"), category: "shrimp" }],
    [],
    { id: "marine-water-sg-reef", aquariumId: "test-aquarium", measuredAt: "2026-11-12", temperature: 25, ph: 8.1, kh: 9, specificGravity },
  );
  const titles = warningTitles(analysis);
  assert.equal(analysis.marineWater?.profile, "invertebrates", `${specificGravity}: karidesli akvaryumda omurgasızlı hedef seçilmeli`);
  assert.equal(titles.includes("Özgül ağırlık hedefin dışında"), expected === "warning", `${specificGravity}: omurgasızlı akvaryumda sarı bant (1,017–1,024 ve 1,026–1,027, sınırlar dahil) sarı uyarı olmalı`);
  assert.equal(titles.includes("Özgül ağırlık güvenli aralığın dışında"), expected === "danger", `${specificGravity}: omurgasızlı akvaryumda 1,017'nin altı ve 1,027'nin üstü kesin tehlike olmalı`);
  assert(!titles.includes("Özgül ağırlık canlı aralığı dışında"), "Deniz canlısının kaydında artık özgül ağırlık aralığı yok");
  if (expected === "danger") {
    assert(analysis.score <= 49, "Kesin tehlike sınırının dışındaki tuzluluk genel puanı en çok 49'a çekmeli");
    assert.equal(analysis.status, "danger", "Kesin tehlike sınırının dışındaki tuzluluk genel durumu 'uygun değil' yapmalı");
  }
  // Omurgasızlı hedefte su ölçütünde denetim daha çoktur (KH dahil): tek başarısız denetim ölçütün puanını düşürür (bu kurulumda 100 → 80)
  // ama durumunu "iyi"de bırakır; yalnız balıklı kurulumda (yukarıda) "uyarı"ya iner.
  if (expected === "warning") {
    assert(metric(analysis, "water").score < 100, `${specificGravity}: sarı bant su değeri ölçütünün puanını düşürmeli`);
    assert(analysis.score > 49 && analysis.status !== "danger", `${specificGravity}: sarı bant genel sonucu 'uygun değil' yapmamalı`);
  }
  if (expected === "none") assert.equal(metric(analysis, "water").score, 100, `${specificGravity}: hedefteki ölçüm su değeri ölçütünü düşürmemeli`);
}

{
  const analysis = analyzeAquarium(
    // 1.18.0 (karar 0043): 100 litrenin (200 L'nin yarısı) altı "akvaryum çok küçük" kesin tehlikesidir; burada sarı "alan sınırda" sınanır.
    aquarium({ type: "saltwater", netVolumeLiters: 120, lengthCm: 70 }),
    [animal("maroon-clownfish", "Maroon palyaço balığı", 2), animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2)],
    [],
    { id: "marine-water-maroon", aquariumId: "test-aquarium", measuredAt: "2026-08-31", temperature: 25, ph: 8.2, specificGravity: 1.023 },
  );
  assert(warningTitles(analysis).includes("Maroon palyaço balığı: alan sınırda"), "Maroon palyaço balığı 200 litrenin altındaki akvaryumda alan uyarısı üretmeli (Fishipedia, karar 0031)");
  assert(warningTitles(analysis).includes("Maroon palyaço balığı: tank arkadaşı seçimine dikkat"), "Maroon palyaço balığının yüksek bölgeciliği kullanıcıya açıklanmalı");
  assert(!warningTitles(analysis).includes("Özgül ağırlık canlı aralığı dışında"), "Geçerli deniz suyu ölçümü Maroon profili için tuzluluk tehlikesi üretmemeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ type: "saltwater", netVolumeLiters: 60, lengthCm: 150 }),
    // Anemon katalogda "other" kategorisindedir; alan uyarısının tehlike basamağı yalnızca balıklar için geçerlidir (kural seti 1.6.0).
    [{ ...animal("long-tentacle-anemone", "Uzun tentaküllü anemon"), category: "other" }, animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2)],
    [],
    { id: "marine-water-anemone", aquariumId: "test-aquarium", measuredAt: "2026-08-31", temperature: 25, ph: 8.2, specificGravity: 1.024 },
  );
  assert(warningTitles(analysis).includes("Uzun tentaküllü anemon: alan sınırda"), "Uzun tentaküllü anemon OATA'nın 80 litresinin altında hacim uyarısı üretmeli (karar 0031)");
  assert(warningTitles(analysis).includes("Uzun tentaküllü anemon: tank arkadaşı seçimine dikkat"), "Hareketli ve sokucu anemon karma akvaryumda uyumluluk uyarısı üretmeli");
  assert(warningTitles(analysis).includes("Uzun tentaküllü anemon: özel bakım gereksinimi"), "Anemon için kum, olgun akvaryum ve bakır uyarıları görünmeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ type: "saltwater", netVolumeLiters: 300, lengthCm: 50 }),
    [animal("long-tentacle-anemone", "Uzun tentaküllü anemon")],
    [],
    { id: "marine-water-anemone-no-length", aquariumId: "test-aquarium", measuredAt: "2026-08-31", temperature: 25, ph: 8.2, specificGravity: 1.024 },
  );
  assert(!warningTitles(analysis).includes("Uzun tentaküllü anemon: alan sınırda"), "Kaynak tank uzunluğu yayımlamıyorsa sistem uydurma santimetre eşiği uygulamamalı");
}

{
  const analysis = analyzeAquarium(
    aquarium({ type: "saltwater", netVolumeLiters: 120, lengthCm: 60 }),
    [animal("blue-striped-sea-slug", "Mavi kadife deniz salyangozu"), animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2)],
    [],
    { id: "marine-water-specialist-slug", aquariumId: "test-aquarium", measuredAt: "2026-08-31", temperature: 25, ph: 8.2, specificGravity: 1.024 },
  );
  // Karar 0031: Fishkeeper resif uyumunu "Excellent" yazıyor; tür akvaryumu işareti eski, kabul edilmeyen kaynaktandı.
  assert(!warningTitles(analysis).includes("Mavi kadife deniz salyangozu için tür akvaryumu önerilir"), "Fishkeeper'a göre resife uygun salyangoz tür akvaryumu uyarısı üretmemeli");
  assert(warningTitles(analysis).includes("Mavi kadife deniz salyangozu: özel bakım gereksinimi"), "Yassı kurt kaynağı gereksinimi kullanıcıya gösterilmeli");
  assert(!warningTitles(analysis).includes("Mavi kadife deniz salyangozu: alan sınırda"), "OATA'nın 40 litresini aşan akvaryumda alan uyarısı verilmemeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ type: "saltwater", netVolumeLiters: 200, lengthCm: 40 }),
    [animal("percula-clownfish", "Percula palyaço balığı", 2)],
    [],
    { id: "marine-water-percula-no-length", aquariumId: "test-aquarium", measuredAt: "2026-08-31", temperature: 25, ph: 8.2, specificGravity: 1.023 },
  );
  assert(warningTitles(analysis).includes("Percula palyaço balığı: tank uzunluğu verisi sınırlı"), "Percula kaynağında santimetre eşiği yoksa veri sınırı kullanıcıya açıklanmalı");
  assert(!warningTitles(analysis).includes("Percula palyaço balığı: alan sınırda"), "Percula için kaynaksız tank uzunluğu uyarısı üretilmemeli");
}

// Deniz kataloğu (karar 0031): kaynaklı davranış kayıtları gerçek deniz kayıtlarıyla.
{
  const marineReading = { id: "marine-water-behavior", aquariumId: "test-aquarium", measuredAt: "2026-10-30", temperature: 25, ph: 8.1, specificGravity: 1.025 };
  const tank = aquarium({ type: "saltwater", netVolumeLiters: 300, lengthCm: 120 });
  let analysis = analyzeAquarium(tank, [animal("orchid-dottyback", "Orkide dottyback"), { ...animal("sexy-shrimp", "Seksi karides", 3), category: "shrimp" }], [], marineReading);
  assert(analysis.warnings.some((item) => item.title === "Karidesler yenebilir" && item.message.includes("Orkide dottyback") && item.message.includes("Fishkeeper")), "Fishkeeper'a göre süs karideslerini avlayan orkide dottyback seksi karidesle uyarı üretmeli");
  analysis = analyzeAquarium(tank, [animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2), { ...animal("peppermint-shrimp", "Nane karidesi", 2), category: "shrimp" }], [], marineReading);
  assert(analysis.warnings.some((item) => item.title === "Karidesler yenebilir" && item.message.includes("Practical Fishkeeping")), "Ocellaris ile nane karidesi Practical Fishkeeping'in notuyla uyarı üretmeli");
  analysis = analyzeAquarium(tank, [animal("yellow-wrasse", "Sarı lapin"), { ...animal("nassarius-snail", "Nassarius salyangozu", 3), category: "snail" }], [], marineReading);
  assert(warningTitles(analysis).includes("Salyangozlar yenebilir"), "Fishkeeper'a göre küçük salyangozlar için tehdit olan sarı lapin salyangozla uyarı üretmeli");
  analysis = analyzeAquarium(tank, [animal("algae-blenny", "Yosun horozbinası", 2)], [], marineReading);
  assert(warningTitles(analysis).includes("Yosun horozbinası: tek tutulmalı"), "Fishkeeper'a göre tek tutulması gereken yosun horozbinası çift olunca uyarı üretmeli");
  analysis = analyzeAquarium(tank, [{ ...animal("purple-antenna-nudibranch", "Mor antenli nudibranch"), category: "other" }, animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2)], [], marineReading);
  assert(!warningTitles(analysis).includes("Mor antenli nudibranch için tür akvaryumu önerilir"), "Kabul edilen kaynaklar tür akvaryumu demediği için nudibranch tehlike üretmemeli");
  assert(warningTitles(analysis).includes("Mor antenli nudibranch: özel bakım gereksinimi"), "Akvaryuma uygun olmadığı bakım notunda görünmeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 1000, lengthCm: 200 }),
    [animal("ocellaris-peacock-bass", "Ocellaris peacock bass"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Ocellaris peacock bass")?.level, "danger", "Cichla ocellaris 5.000 litre ve 300 cm altındaki akvaryuma önerilmemeli");
  assert(!warningTitles(analysis).includes("Ocellaris peacock bass: grup sayısı düşük"), "Cichla ocellaris tek tutulabilir (Seriously Fish, Fishkeeper); tek birey grup uyarısı almamalı");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Cichla ocellaris küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Ocellaris peacock bass için tür akvaryumu önerilir"), "Cichla ocellaris topluluk akvaryumunda tehlike üretmeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 500, lengthCm: 150 }),
    [animal("winemillers-eartheater", "Winemiller toprak yiyen ciklet", 4)],
    [],
  );
  // Motor 1.14.0 (karar 0037): 150 × 35 × 40 cm'de yalnız genişlik yetmiyor; sarı "akvaryum bu tür için dar".
  const spaceWarning = analysis.warnings.find((warning) => warning.title === "Winemiller toprak yiyen ciklet: akvaryum bu tür için dar");
  assert.equal(spaceWarning?.level, "warning", "Geophagus winemilleri 648 litre/180 cm altındaki akvaryuma önerilmemeli");
  assert(spaceWarning.message.includes("648 L") && spaceWarning.message.includes("180 cm"), "Geophagus winemilleri alan uyarısı kaynaklı hacim ve uzunluğu göstermeli");
  assert(warningTitles(analysis).includes("Winemiller toprak yiyen ciklet: grup sayısı düşük"), "Geophagus winemilleri altılı grubun altında önerilmemeli");
  assert(warningTitles(analysis).includes("Winemiller toprak yiyen ciklet: özel bakım gereksinimi"), "Geophagus winemilleri kum ve su kalitesi uyarısını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 120 }),
    [animal("threadfin-acara", "Threadfin acara")],
    [],
  );
  // Motor 1.14.0 (karar 0037): 120 × 35 × 40 cm'de yalnız genişlik yetmiyor; sarı "akvaryum bu tür için dar".
  const spaceWarning = analysis.warnings.find((warning) => warning.title === "Threadfin acara: akvaryum bu tür için dar");
  assert.equal(spaceWarning?.level, "warning", "Acarichthys heckelii 150 cm altındaki akvaryuma önerilmemeli");
  assert(spaceWarning.message.includes("150 cm"), "Acarichthys heckelii alan uyarısı kaynaklı çift taban uzunluğunu göstermeli");
  assert(warningTitles(analysis).includes("Threadfin acara: özel bakım gereksinimi"), "Acarichthys heckelii su kalitesi ve saldırganlık uyarısını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 500, lengthCm: 200 }),
    [animal("african-arowana", "Afrika arowanası"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Afrika arowanası")?.level, "danger", "Afrika Arowanası 1.000 litre altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Afrika arowanası: tank uzunluğu verisi sınırlı"), "Afrika Arowanası için yayımlanmayan santimetre eşiği açıkça belirtilmeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Afrika Arowanası küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Afrika arowanası: özel bakım gereksinimi"), "Afrika Arowanası gerçek omnivor beslenme ve uzman bakım uyarısını göstermeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 300, lengthCm: 150 }),
    [animal("chinese-high-fin-sucker", "Çin ejderi"), animal("betta", "Beta balığı")],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Çin ejderi")?.level, "danger", "Çin Ejderi 1.135 litre altındaki akvaryuma önerilmemeli");
  assert(!warningTitles(analysis).includes("Çin ejderi: tank uzunluğu verisi sınırlı"), "Çin Ejderi için kaynaklı 2 m uzunluk eşiği kullanılmalı");
  assert(warningTitles(analysis).includes("Akıntı ihtiyaçları farklı"), "Çin Ejderinin kaynaklı güçlü akıntı ihtiyacı düşük akıntı isteyen betayla çatışmalı");
  assert(warningTitles(analysis).includes("Çin ejderi: özel bakım gereksinimi"), "Çin Ejderi boy farkı, havuz ve koruma uyarısını göstermeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 1000, lengthCm: 200 }),
    [animal("piquiti-peacock-bass", "Piquiti peacock bass"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  const spaceWarning = redSpaceWarning(analysis, "Piquiti peacock bass");
  assert(spaceWarning, "Cichla piquiti 5.000 litre/300 cm altındaki akvaryuma önerilmemeli");
  // 1.18.0 (karar 0043): hacim gerekenin yarısından küçük; metin akvaryumun ve türün hacmini, kaynağın uzunluğunu birlikte söyler.
  assert(spaceWarning.message.includes("5000 L") && spaceWarning.message.includes("1000 L") && spaceWarning.message.includes("300 cm"), "Cichla piquiti alan uyarısı kaynaklı hacim ve uzunluğu göstermeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Cichla piquiti küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Piquiti peacock bass için tür akvaryumu önerilir"), "Cichla piquiti sıradan topluluk akvaryumunda tehlike üretmeli");
  assert(warningTitles(analysis).includes("Piquiti peacock bass: özel bakım gereksinimi"), "Cichla piquiti kaynak farkı ve uzman bakım uyarısını göstermeli");
  assert(!warningTitles(analysis).includes("Akıntı ihtiyaçları farklı"), "Cichla piquiti için kaynaksız akıntı çatışması üretilmemeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 100, lengthCm: 75 }),
    [animal("peckoltia-l103", "L103 Peckoltia"), animal("manacapuru-bristlenose-l148", "Manacapuru benekli vatoz L148")],
    [],
  );
  assert(warningTitles(analysis).includes("L103 Peckoltia: alan sınırda"), "L103 doğrulanan 112 litre ve 80 cm altında alan uyarısı üretmeli");
  assert(warningTitles(analysis).includes("Manacapuru benekli vatoz L148: alan sınırda"), "L148 doğrulanan 120 litre ve 100 cm altında alan uyarısı üretmeli");
  assert(warningTitles(analysis).includes("L103 Peckoltia: özel bakım gereksinimi"), "L103 kimlik ve bakım sınırlılıklarını kullanıcıya açıklamalı");
  assert(warningTitles(analysis).includes("Manacapuru benekli vatoz L148: özel bakım gereksinimi"), "L148 tarihsel numara ve bakım uyarısını kullanıcıya göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 80, lengthCm: 60 }),
    [animal("giant-sailfin-molly", "Velifera", 3)],
    [],
  );
  assert(warningTitles(analysis).includes("Velifera: alan sınırda"), "Velifera 104 litre ve 91 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Velifera: özel bakım gereksinimi"), "Velifera sert su, grup ve ticari melezlik uyarılarını kullanıcıya göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 200, lengthCm: 150 }),
    [animal("butterfly-goodeid", "Kelebek Goodeid", 4), animal("betta", "Beta balığı")],
    [],
  );
  assert(warningTitles(analysis).includes("Kelebek Goodeid: alan sınırda"), "Kelebek Goodeid 250 litrenin altında hacim uyarısı üretmeli");
  assert(warningTitles(analysis).includes("Kelebek Goodeid: grup sayısı düşük"), "Kelebek Goodeid sekizli grubun altında sosyal uyarı üretmeli");
  assert(!warningTitles(analysis).includes("Kelebek Goodeid: tank uzunluğu verisi sınırlı"), "Kelebek Goodeid uzunluğu Seriously Fish tabanından (90 cm) geldiği için veri sınırlı uyarısı almamalı");
  assert(warningTitles(analysis).includes("Kelebek Goodeid için tür akvaryumu önerilir"), "Kelebek Goodeid sıradan topluluk akvaryumunda tehlike üretmeli");
  assert(warningTitles(analysis).includes("Akıntı ihtiyaçları farklı"), "Kelebek Goodeid düşük akıntı isteyen Betta ile seçildiğinde akıntı çatışması vermeli");
  assert(warningTitles(analysis).includes("Kelebek Goodeid: özel bakım gereksinimi"), "Kelebek Goodeid sıcaklık, oksijen ve yüksek su değişimi uyarılarını göstermeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 200, lengthCm: 150 }),
    [animal("red-tailed-goodeid", "Kırmızı kuyruklu Goodeid", 4), animal("betta", "Beta balığı")],
    [],
  );
  assert(warningTitles(analysis).includes("Kırmızı kuyruklu Goodeid: alan sınırda"), "Kırmızı kuyruklu Goodeid 250 litrenin altında hacim uyarısı üretmeli");
  assert(warningTitles(analysis).includes("Kırmızı kuyruklu Goodeid: grup sayısı düşük"), "Kırmızı kuyruklu Goodeid altılı grubun altında sosyal uyarı üretmeli");
  assert(!warningTitles(analysis).includes("Kırmızı kuyruklu Goodeid: tank uzunluğu verisi sınırlı"), "Kırmızı kuyruklu Goodeid uzunluğu Seriously Fish tabanından (60 cm) geldiği için veri sınırlı uyarısı almamalı");
  assert(warningTitles(analysis).includes("Kırmızı kuyruklu Goodeid için tür akvaryumu önerilir"), "Kırmızı kuyruklu Goodeid sıradan topluluk akvaryumunda tehlike üretmeli");
  assert(warningTitles(analysis).includes("Akıntı ihtiyaçları farklı"), "Kırmızı kuyruklu Goodeid düşük akıntı isteyen Betta ile seçildiğinde akıntı çatışması vermeli");
  assert(warningTitles(analysis).includes("Kırmızı kuyruklu Goodeid: özel bakım gereksinimi"), "Kırmızı kuyruklu Goodeid sıcaklık, oksijen, su değişimi ve soy uyarılarını göstermeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 60, lengthCm: 80 }),
    [animal("sparkling-limia", "Sparkling Limia", 5)],
    [],
  );
  assert(warningTitles(analysis).includes("Sparkling Limia: alan sınırda"), "Sparkling Limia 75 litrenin altında hacim uyarısı üretmeli");
  assert(warningTitles(analysis).includes("Sparkling Limia: grup sayısı düşük"), "Sparkling Limia altılı grubun altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Sparkling Limia: tank uzunluğu verisi sınırlı"), "Sparkling Limia için yayımlanmayan santimetre eşiği açıkça belirtilmeli");
  assert(warningTitles(analysis).includes("Sparkling Limia: özel bakım gereksinimi"), "Sparkling Limia boy farkı, sert su, melezleşme, tuz ve biyolojik yük uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 70, lengthCm: 80 }),
    [animal("dark-edged-splitfin", "Koyu kenarlı Splitfin", 4)],
    [],
  );
  assert(warningTitles(analysis).includes("Koyu kenarlı Splitfin: alan sınırda"), "Koyu kenarlı Splitfin 80 litrenin altında hacim uyarısı üretmeli");
  assert(warningTitles(analysis).includes("Koyu kenarlı Splitfin: grup sayısı düşük"), "Koyu kenarlı Splitfin altılı grubun altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Koyu kenarlı Splitfin: tank uzunluğu verisi sınırlı"), "Koyu kenarlı Splitfin için yayımlanmayan santimetre eşiği açıkça belirtilmeli");
  assert(warningTitles(analysis).includes("Koyu kenarlı Splitfin: özel bakım gereksinimi"), "Koyu kenarlı Splitfin oksijen, su değişimi, mevsimsel serinlik ve koruma uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 60, lengthCm: 60 }),
    [animal("black-neon-tetra", "Siyah neon tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Siyah neon tetra: alan sınırda"), "Siyah Neon Tetra 72 litre/80 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Siyah neon tetra: grup sayısı düşük"), "Siyah Neon Tetra sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Siyah neon tetra: özel bakım gereksinimi"), "Siyah Neon Tetra taban, sürü, düzen ve beslenme uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 60, lengthCm: 55 }),
    [animal("glowlight-tetra", "Günışığı tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Günışığı tetra: alan sınırda"), "Günışığı Tetra 68 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Günışığı tetra: grup sayısı düşük"), "Günışığı Tetra sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Günışığı tetra: özel bakım gereksinimi"), "Günışığı Tetra taban, sürü, dekor, akıntı ve beslenme uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 60, lengthCm: 60 }),
    [animal("black-skirt-tetra", "Siyah etek tetra", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Siyah etek tetra: alan sınırda"), "Siyah Etek Tetra 68 litre/75 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Siyah etek tetra: grup sayısı düşük"), "Siyah Etek Tetra 12'li sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Siyah etek tetra: özel bakım gereksinimi"), "Siyah Etek Tetra boy, sürü, yüzgeç ısırma, varyant ve beslenme uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 60, lengthCm: 60 }),
    [animal("lemon-tetra", "Limon tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Limon tetra: alan sınırda"), "Limon Tetra 72 litre/80 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Limon tetra: grup sayısı düşük"), "Limon Tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Limon tetra: özel bakım gereksinimi"), "Limon Tetra taban, sürü, dekor, akıntı, beslenme ve kimlik uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 70, lengthCm: 75 }),
    [animal("emperor-tetra", "İmparator tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("İmparator tetra: alan sınırda"), "İmparator Tetra 81 litre/90 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("İmparator tetra: grup sayısı düşük"), "İmparator Tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("İmparator tetra: özel bakım gereksinimi"), "İmparator Tetra erkek bölgesi, akıntı, beslenme ve tür kimliği uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 55, lengthCm: 55 }),
    [animal("blue-emperor-tetra", "Mavi imparator tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Mavi imparator tetra: alan sınırda"), "Mavi İmparator Tetra 68 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Mavi imparator tetra: grup sayısı düşük"), "Mavi İmparator Tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Mavi imparator tetra: özel bakım gereksinimi"), "Mavi İmparator Tetra su kalitesi, akıntı, beslenme, varyant ve tür ayrımı uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 70, lengthCm: 75 }),
    [animal("buenos-aires-tetra", "Buenos Aires tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Buenos Aires tetra: alan sınırda"), "Buenos Aires Tetra 81 litre/90 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Buenos Aires tetra: grup sayısı düşük"), "Buenos Aires Tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Buenos Aires tetra: özel bakım gereksinimi"), "Buenos Aires Tetra boy farkı, sıcaklık, yüzgeç ısırma, bitki yeme ve taksonomi uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 70, lengthCm: 75 }),
    [animal("colombian-tetra", "Kolombiya tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Kolombiya tetra: alan sınırda"), "Kolombiya Tetra 81 litre/90 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Kolombiya tetra: grup sayısı düşük"), "Kolombiya Tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Kolombiya tetra: özel bakım gereksinimi"), "Kolombiya Tetra akıntı, beslenme, yüzgeç güvenliği ve kimlik uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 80, lengthCm: 75 }),
    [animal("red-eye-tetra", "Kırmızı göz tetra", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Kırmızı göz tetra: alan sınırda"), "Kırmızı Göz Tetra 103 litre/90 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Kırmızı göz tetra: grup sayısı düşük"), "Kırmızı Göz Tetra sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Kırmızı göz tetra: özel bakım gereksinimi"), "Kırmızı Göz Tetra hareketlilik, beslenme, varyant ve taksonomi uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("green-fire-tetra", "Yeşil ateş tetra", 5)],
    [],
  );
  assert(warningTitles(analysis).includes("Yeşil ateş tetra: alan sınırda"), "Yeşil Ateş Tetra 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Yeşil ateş tetra: grup sayısı düşük"), "Yeşil Ateş Tetra altılı sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Yeşil ateş tetra: özel bakım gereksinimi"), "Yeşil Ateş Tetra boy farkı, yüzgeç güvenliği, akıntı, beslenme ve kimlik uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("eight-banded-false-barb", "Sekiz bantlı sahte barb", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Sekiz bantlı sahte barb: alan sınırda"), "Eirmotus octozona 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Sekiz bantlı sahte barb: grup sayısı düşük"), "Eirmotus octozona onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Sekiz bantlı sahte barb: özel bakım gereksinimi"), "Eirmotus octozona olgun tank, su kararlılığı, yem rekabeti ve kimlik uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 30, lengthCm: 35 }),
    [animal("daisys-blue-ricefish", "Daisy'nin mavi pirinç balığı", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Daisy'nin mavi pirinç balığı: alan sınırda"), "Oryzias woworae 41 litre/45 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Daisy'nin mavi pirinç balığı: grup sayısı düşük"), "Oryzias woworae sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Daisy'nin mavi pirinç balığı: özel bakım gereksinimi"), "Oryzias woworae küçük tank arkadaşı, melezlenme, yavru ve koruma uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("pacific-blue-eye", "Pasifik mavi göz", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Pasifik mavi göz: alan sınırda"), "Pseudomugil signifer 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Pasifik mavi göz: grup sayısı düşük"), "Pseudomugil signifer onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Pasifik mavi göz: özel bakım gereksinimi"), "Pseudomugil signifer boy farkı, kuzey erkeği, olgun tank, tuzluluk ve beslenme uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 60, lengthCm: 60 }),
    [animal("red-phantom-tetra", "Kırmızı fantom tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Kırmızı fantom tetra: alan sınırda"), "Kırmızı Fantom Tetra 72 litre/80 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Kırmızı fantom tetra: grup sayısı düşük"), "Kırmızı Fantom Tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Kırmızı fantom tetra: özel bakım gereksinimi"), "Kırmızı Fantom Tetra dekor, akıntı, beslenme, taksonomi ve varyant uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("sawbwa-resplendens", "Asya kırmızı burun", 4)],
    [],
  );
  assert(warningTitles(analysis).includes("Asya kırmızı burun: alan sınırda"), "Sawbwa resplendens 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Asya kırmızı burun: grup sayısı düşük"), "Sawbwa resplendens beşli cinsiyet grubunun altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Asya kırmızı burun: özel bakım gereksinimi"), "Sawbwa resplendens serin su, erkek saldırganlığı, cinsiyet oranı, yem ve koruma uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 35, lengthCm: 40 }),
    [animal("phoenix-rasbora", "Phoenix rasbora", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Phoenix rasbora: alan sınırda"), "Boraras merah 41 litre/45 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Phoenix rasbora: grup sayısı düşük"), "Boraras merah onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Phoenix rasbora: özel bakım gereksinimi"), "Boraras merah olgun akvaryum, düşük sertlik, küçük yem, kimlik ve koruma uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 50, lengthCm: 50 }),
    [animal("red-neon-blue-eye", "Red Neon Blue-eye", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Red Neon Blue-eye: alan sınırda"), "Pseudomugil luminatus 60 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Red Neon Blue-eye: grup sayısı düşük"), "Pseudomugil luminatus onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Red Neon Blue-eye: özel bakım gereksinimi"), "Pseudomugil luminatus olgun akvaryum, yem, kimlik ve koruma uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 50, lengthCm: 50 }),
    [animal("ninja-woodcat", "Ninja woodcat", 4)],
    [],
  );
  assert(warningTitles(analysis).includes("Ninja woodcat: alan sınırda"), "Tatia musaica 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Ninja woodcat: grup sayısı düşük"), "Tatia musaica beşli grubun altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Ninja woodcat: özel bakım gereksinimi"), "Tatia musaica gece beslenmesi, sıcaklık, kimlik ve su kalitesi uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 1000, lengthCm: 220 }),
    [animal("red-bellied-piranha", "Kırmızı karınlı piranha", 5), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Kırmızı karınlı piranha")?.level, "danger", "Pygocentrus nattereri 1296 litre/240 cm altındaki akvaryuma önerilmemeli");
  assert(!warningTitles(analysis).includes("Kırmızı karınlı piranha: grup sayısı düşük"), "Pygocentrus nattereri için Seriously Fish'in önerdiği beşli grup sosyal uyarı üretmemeli");
  assert(warningTitles(analysis).includes("Kırmızı karınlı piranha için tür akvaryumu önerilir"), "Pygocentrus nattereri tür akvaryumu güvenliğini göstermeli");
  assert(warningTitles(analysis).includes("Kırmızı karınlı piranha: özel bakım gereksinimi"), "Pygocentrus nattereri bakım güvenliği, yem, alan ve filtrasyon uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 1800, lengthCm: 250 }),
    [animal("endlicheri-bichir", "Endlicheri bichir", 1), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Endlicheri bichir")?.level, "danger", "Polypterus endlicherii 2268 litre/210 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Endlicheri bichir için tür akvaryumu önerilir"), "Polypterus endlicherii uzman tür akvaryumu güvenliğini göstermeli");
  assert(warningTitles(analysis).includes("Endlicheri bichir: özel bakım gereksinimi"), "Polypterus endlicherii yüzey havası, kaçış kapağı, alan ve sosyal kaynak farkını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 1000, lengthCm: 180 }),
    [animal("monoculus-peacock-bass", "Monoculus peacock bass", 1), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Monoculus peacock bass")?.level, "danger", "Cichla monoculus 1200 litre/200 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Monoculus peacock bass için tür akvaryumu önerilir"), "Cichla monoculus tür akvaryumu güvenliğini göstermeli");
  assert(warningTitles(analysis).includes("Monoculus peacock bass: özel bakım gereksinimi"), "Cichla monoculus boy, su kaynağı, yem, filtrasyon ve doğaya bırakmama uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 60, lengthCm: 60 }),
    [animal("celebes-rainbowfish", "Celebes gökkuşağı balığı", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Celebes gökkuşağı balığı: alan sınırda"), "Celebes Gökkuşağı 68 litre/76 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Celebes gökkuşağı balığı: grup sayısı düşük"), "Celebes Gökkuşağı sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Celebes gökkuşağı balığı: özel bakım gereksinimi"), "Celebes Gökkuşağı sert su, tuzluluk, akıntı, kapak ve koruma uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 70, lengthCm: 75 }),
    [animal("bleeding-heart-tetra", "Kanayan kalp tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Kanayan kalp tetra: alan sınırda"), "Kanayan Kalp Tetra 81 litre/90 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Kanayan kalp tetra: grup sayısı düşük"), "Kanayan Kalp Tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Kanayan kalp tetra: özel bakım gereksinimi"), "Kanayan Kalp Tetra olgun tank, organik atık, erkek bölgesi, beslenme ve tür ayrımı uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 60, lengthCm: 60 }),
    [animal("diamond-tetra", "Elmas tetra", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Elmas tetra: alan sınırda"), "Elmas Tetra 68 litre/80 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Elmas tetra: grup sayısı düşük"), "Elmas Tetra sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Elmas tetra: özel bakım gereksinimi"), "Elmas Tetra akıntı, dekor, beslenme, taksonomi ve koruma kökeni uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 60, lengthCm: 60 }),
    [animal("serpae-tetra", "Serpae tetra", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Serpae tetra: alan sınırda"), "Serpae Tetra 72 litre/80 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Serpae tetra: grup sayısı düşük"), "Serpae Tetra on ikili sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Serpae tetra: özel bakım gereksinimi"), "Serpae Tetra yüzgeç ısırma, akıntı, beslenme, taksonomi ve ticari melezlik uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("xray-tetra", "X-ray tetra", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("X-ray tetra: alan sınırda"), "X-ray Tetra 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("X-ray tetra: grup sayısı düşük"), "X-ray Tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("X-ray tetra: özel bakım gereksinimi"), "X-ray Tetra akıntı, tatlı su, beslenme ve GloFish ayrımı uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 90, lengthCm: 90 }),
    [animal("congo-tetra", "Kongo tetra", 4)],
    [],
  );
  assert(warningTitles(analysis).includes("Kongo tetra: alan sınırda"), "Kongo Tetra 108 litre/120 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Kongo tetra: grup sayısı düşük"), "Kongo Tetra beşli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Kongo tetra: özel bakım gereksinimi"), "Kongo Tetra yüzgeç, su kalitesi, akıntı ve beslenme uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("flame-tetra", "Alev tetra", 7)],
    [],
  );
  assert(warningTitles(analysis).includes("Alev tetra: alan sınırda"), "Alev Tetra 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Alev tetra: grup sayısı düşük"), "Alev Tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Alev tetra: özel bakım gereksinimi"), "Alev Tetra olgun tank, su kalitesi, akıntı, beslenme ve koruma uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 40, lengthCm: 40 }),
    [animal("endler", "Endler lepistes", 2)],
    [],
  );
  assert(warningTitles(analysis).includes("Endler lepistes: alan sınırda"), "Endler 45 litre/45 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Endler lepistes: grup sayısı düşük"), "Endler üçlü sosyal grubun altında uyarı üretmeli");
  assert(warningTitles(analysis).includes("Endler lepistes: özel bakım gereksinimi"), "Endler sert su, cinsiyet oranı, hızlı üreme ve ticari melezlik uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 80, lengthCm: 70 }),
    [animal("sailfin-molly", "Yelken moli", 2)],
    [],
  );
  assert(warningTitles(analysis).includes("Yelken moli: alan sınırda"), "Yelken Moli 87 litre/76 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Yelken moli: grup sayısı düşük"), "Yelken Moli üçlü cinsiyet grubunun altında uyarı üretmeli");
  assert(warningTitles(analysis).includes("Yelken moli: özel bakım gereksinimi"), "Yelken Moli sert su, boy farkı, tuz, melezlik ve üreme yükü uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 35, lengthCm: 50 }),
    [animal("least-killifish", "Cüce canlı doğuran", 5)],
    [],
  );
  assert(warningTitles(analysis).includes("Cüce canlı doğuran: alan sınırda"), "Cüce Canlı Doğuran 40 litrenin altındaki koloni akvaryumuna önerilmemeli");
  assert(warningTitles(analysis).includes("Cüce canlı doğuran: grup sayısı düşük"), "Cüce Canlı Doğuran altılı koloninin altında uyarı üretmeli");
  assert(warningTitles(analysis).includes("Cüce canlı doğuran: tank uzunluğu verisi sınırlı"), "Cüce Canlı Doğuran için yayımlanmayan koloni uzunluğu açıkça belirtilmeli");
  assert(warningTitles(analysis).includes("Cüce canlı doğuran: özel bakım gereksinimi"), "Cüce Canlı Doğuran boy farkı, akıntı, üreme yükü ve kimlik uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 15, lengthCm: 30 }),
    [animal("betta", "Beta balığı")],
    [],
  );
  // Veri sprinti tur 2 (2026-11-14): Betta'nın en az hacmi ve uzunluğu kaynaktan yenilendi; 15 litre artık "alan sınırda" değil kırmızı alan
  // uyarısıdır. Beklenti değere bağlı yazılmaz: alan uyarısı çıkmalı; uzunluk eşiği ya kaynaktan gelir ya da yokluğu açıkça yazılır.
  assert(spaceWarningFor(analysis, "Beta balığı"), "Betta kaynaktaki en az hacmin altındaki akvaryuma önerilmemeli");
  assert(speciesById("betta").minTankLengthCm !== undefined || warningTitles(analysis).includes("Beta balığı: tank uzunluğu verisi sınırlı"), "Betta için yayımlanmayan santimetre eşiği açıkça belirtilmeli");
  assert(warningTitles(analysis).includes("Beta balığı: özel bakım gereksinimi"), "Betta ısıtıcı, filtrasyon ve erkek uyumluluğu bakım uyarılarını kullanıcıya göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 120, lengthCm: 100 }),
    [animal("goldfish", "Japon balığı", 2)],
    [],
  );
  // Motor 1.14.0 (karar 0037): 100 × 35 × 40 cm'de yalnız genişlik yetmiyor; sarı "akvaryum bu tür için dar".
  const spaceWarning = analysis.warnings.find((warning) => warning.title === "Japon balığı: akvaryum bu tür için dar");
  assert.equal(spaceWarning?.level, "warning", "İki yetişkin Japon balığı 150 litreden küçük akvaryuma önerilmemeli");
  assert(spaceWarning.message.includes("150 L"), "Japon balığı alan uyarısı kayıtlı adede göre gereken hacmi göstermeli");
  assert(warningTitles(analysis).includes("Japon balığı: özel bakım gereksinimi"), "Japon balığı filtrasyon, oksijen ve bakım uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 1000, lengthCm: 200 }),
    [animal("tiger-shovelnose-catfish", "Kaplan kürek burun kedi balığı"), animal("neon-tetra", "Neon tetra", 8)],
    [],
  );
  const spaceWarning = redSpaceWarning(analysis, "Kaplan kürek burun kedi balığı");
  assert(spaceWarning, "Pseudoplatystoma tigrinum 10.368 litre/360 cm altındaki akvaryuma önerilmemeli");
  assert(spaceWarning.message.includes("10368 L") && spaceWarning.message.includes("360 cm"), "Kürek burun alan uyarısı kaynaklı erişkin hacim ve uzunluk eşiğini göstermeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Pseudoplatystoma tigrinum küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Kaplan kürek burun kedi balığı için tür akvaryumu önerilir"), "Pseudoplatystoma tigrinum sıradan topluluk akvaryumunda tehlike üretmeli");
  assert(warningTitles(analysis).includes("Kaplan kürek burun kedi balığı: özel bakım gereksinimi"), "Pseudoplatystoma tigrinum kamu akvaryumu ölçeğindeki bakım uyarısını göstermeli");
  assert.equal(metric(analysis, "compatibility").status, "danger");
  assert.equal(analysis.status, "danger", "Avlanma ve tür akvaryumu kesin tehlike olduğu için genel durum tehlike olmalı");
  // Kural seti 1.3.0: tahmini biyolojik yük tehlike vermez, yalnız oran 2,5'i aşınca uyarır
  // (docs/DECISIONS/0009-filtre-yuk-ve-genel-durum.md). Buradaki oran %140; hacim açığı alan uyarısında görünür.
  assert.equal(metric(analysis, "load").status, "good");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 2000, lengthCm: 300 }),
    [animal("black-sharkminnow", "Siyah labeo", 1), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Siyah labeo")?.level, "danger", "Siyah Labeo 2500 litre/360 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Siyah labeo için tür akvaryumu önerilir"), "Siyah Labeo standart topluluk akvaryumuna önerilmemeli");
  assert(warningTitles(analysis).includes("Siyah labeo: özel bakım gereksinimi"), "Siyah Labeo kamu tesisi ölçeği, oksijen ve bakım uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 600, lengthCm: 170 }),
    [animal("giant-gourami", "Dev gurami", 1)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Dev gurami")?.level, "danger", "Dev Gurami 681 litre/183 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Dev gurami: özel bakım gereksinimi"), "Dev Gurami çıplak minimum, yüzey havası ve filtrasyon uyarılarını göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 2400, lengthCm: 280 }),
    [animal("red-bellied-pacu", "Kırmızı karınlı pacu", 1), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Kırmızı karınlı pacu")?.level, "danger", "Kırmızı Karınlı Pacu 2550 litre/300 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Kırmızı Karınlı Pacu küçük balıklarla seçildiğinde fırsatçı avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Kırmızı karınlı pacu için tür akvaryumu önerilir"), "Kırmızı Karınlı Pacu standart topluluk akvaryumuna önerilmemeli");
  assert(warningTitles(analysis).includes("Kırmızı karınlı pacu: özel bakım gereksinimi"), "Kırmızı Karınlı Pacu kaynak hacmi farkı, filtrasyon ve bakım güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 9000, lengthCm: 320 }),
    [animal("redtail-catfish", "Kırmızı kuyruk kedi balığı", 1), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Kırmızı kuyruk kedi balığı")?.level, "danger", "Kırmızı Kuyruk Kedi Balığı 10368 litre/360 cm altındaki sisteme önerilmemeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Kırmızı Kuyruk Kedi Balığı küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Kırmızı kuyruk kedi balığı için tür akvaryumu önerilir"), "Kırmızı Kuyruk Kedi Balığı standart topluluk akvaryumuna önerilmemeli");
  assert(warningTitles(analysis).includes("Kırmızı kuyruk kedi balığı: özel bakım gereksinimi"), "Kırmızı Kuyruk Kedi Balığı kamusal ölçek ve beslenme güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 4000, lengthCm: 450 }),
    [animal("arowana", "Gümüş arowana", 1), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Gümüş arowana")?.level, "danger", "Gümüş Arowana 4500 litre/500 cm altındaki sisteme önerilmemeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Gümüş Arowana küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Gümüş arowana için tür akvaryumu önerilir"), "Gümüş Arowana standart topluluk akvaryumuna önerilmemeli");
  assert(warningTitles(analysis).includes("Gümüş arowana: özel bakım gereksinimi"), "Gümüş Arowana kapak, filtrasyon ve beslenme güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 12000, lengthCm: 400 }),
    [animal("iridescent-shark-catfish", "Pangasius köpek balığı", 1), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Pangasius köpek balığı")?.level, "danger", "Pangasius 14580 litre/450 cm altındaki sisteme önerilmemeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Pangasius küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Pangasius köpek balığı için tür akvaryumu önerilir"), "Pangasius standart topluluk akvaryumuna önerilmemeli");
  assert(warningTitles(analysis).includes("Pangasius köpek balığı: özel bakım gereksinimi"), "Pangasius çarpma, sürü ve kamusal ölçek güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 600, lengthCm: 170 }),
    [animal("delhezi-bichir", "Delhezi bichir", 1), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Delhezi bichir")?.level, "danger", "Delhezi bichir 648 litre/180 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Delhezi bichir küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Delhezi bichir: özel bakım gereksinimi"), "Delhezi bichir yüzey havası, kaçış ve gece beslenmesi güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 5000, lengthCm: 350 }),
    [animal("giant-snakehead", "Dev kırmızı yılanbaş", 1), animal("neon-tetra", "Neon tetra", 10)],
    [],
  );
  assert.equal(redSpaceWarning(analysis, "Dev kırmızı yılanbaş")?.level, "danger", "Dev yılanbaş 6000 litre/400 cm altındaki sisteme önerilmemeli");
  assert(warningTitles(analysis).includes("Neon tetra için avlanma riski"), "Dev yılanbaş küçük balıklarla seçildiğinde avlanma uyarısı vermeli");
  assert(warningTitles(analysis).includes("Dev kırmızı yılanbaş için tür akvaryumu önerilir"), "Dev yılanbaş standart topluluk akvaryumuna önerilmemeli");
  assert(warningTitles(analysis).includes("Dev kırmızı yılanbaş: özel bakım gereksinimi"), "Dev yılanbaş kamu tesisi, kapak ve beslenme güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 50, lengthCm: 50 }),
    [animal("dwarf-gourami", "Cüce gurami", 1)],
    [],
  );
  assert(warningTitles(analysis).includes("Cüce gurami: alan sınırda"), "Cüce gurami 56 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Cüce gurami: grup sayısı düşük"), "Cüce gurami tek girildiğinde kaynaklı çift önerisi gösterilmeli");
  assert(warningTitles(analysis).includes("Cüce gurami: özel bakım gereksinimi"), "Cüce gurami DGIV, düşük akıntı ve bitki güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 100, lengthCm: 100 }),
    [animal("pearl-gourami", "İnci gurami", 1)],
    [],
  );
  assert(warningTitles(analysis).includes("İnci gurami: alan sınırda"), "İnci gurami 120 cm kaynak eşiğinin altındaki akvaryuma önerilmemeli");
  assert(!warningTitles(analysis).includes("İnci gurami: grup sayısı düşük"), "İnci gurami kaynak olmadan zorunlu çift veya sürü uyarısı üretmemeli");
  assert(warningTitles(analysis).includes("İnci gurami: özel bakım gereksinimi"), "İnci gurami kaynak farkı, bitki ve davranış güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 500, lengthCm: 150 }),
    [animal("clown-loach", "Makrakanta", 3)],
    [],
  );
  // Motor 1.14.0 (karar 0037): 150 × 35 × 40 cm'de yalnız genişlik yetmiyor; sarı "akvaryum bu tür için dar".
  const spaceWarning = analysis.warnings.find((warning) => warning.title === "Makrakanta: akvaryum bu tür için dar");
  assert.equal(spaceWarning?.level, "warning", "Makrakanta 648 litre/180 cm altındaki akvaryuma önerilmemeli");
  assert(spaceWarning.message.includes("648 L") && spaceWarning.message.includes("180 cm"), "Makrakanta alan uyarısı kaynaklı hacim ve uzunluğu göstermeli");
  assert(!redSpaceWarning(analysis, "Makrakanta"), "Yalnız genişlik yetmediğinde kırmızı alan uyarısı çıkmamalı");
  assert(warningTitles(analysis).includes("Makrakanta: grup sayısı düşük"), "Makrakanta beşli grubun altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Makrakanta: özel bakım gereksinimi"), "Makrakanta olgun tank, oksijen, kapak ve uzun ömür güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("neon-tetra", "Neon tetra", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Neon tetra: alan sınırda"), "Neon tetra 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Neon tetra: grup sayısı düşük"), "Neon tetra sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Neon tetra: özel bakım gereksinimi"), "Neon tetra stok, hastalık ve kararlı su güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("cardinal-tetra", "Kardinal tetra", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Kardinal tetra: alan sınırda"), "Kardinal tetra 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Kardinal tetra: grup sayısı düşük"), "Kardinal tetra sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Kardinal tetra: özel bakım gereksinimi"), "Kardinal tetra köken, düşük akıntı ve su kalitesi güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 35, lengthCm: 40 }),
    [animal("corydoras-panda", "Panda çöpçü", 4)],
    [],
  );
  assert(warningTitles(analysis).includes("Panda çöpçü: alan sınırda"), "Panda çöpçü 41 litre/45 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Panda çöpçü: grup sayısı düşük"), "Panda çöpçü altılı grubun altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Panda çöpçü: özel bakım gereksinimi"), "Panda çöpçü güncel kimlik, taban ve sıcaklık güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 40, lengthCm: 50 }),
    [animal("molly", "Moli", 2)],
    [],
  );
  // Veri sprinti tur 2 (2026-11-14): Moli'nin en az uzunluğu kaynaktan yenilendi; uyarının sarı ya da kırmızı olması değere bağlıdır.
  assert(spaceWarningFor(analysis, "Moli"), "Moli kaynaktaki en az hacim ya da uzunluğun altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Moli: grup sayısı düşük"), "Moli üçlü grubun altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Moli: özel bakım gereksinimi"), "Moli sert su, kimlik ve haftalık bakım güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 40, lengthCm: 50 }),
    [animal("platy", "Plati", 2)],
    [],
  );
  assert(warningTitles(analysis).includes("Plati: alan sınırda"), "Plati 45 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Plati: grup sayısı düşük"), "Plati üçlü grubun altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Plati: özel bakım gereksinimi"), "Plati sert su, melezlik ve haftalık bakım güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 70, lengthCm: 80 }),
    [animal("swordtail", "Kılıçkuyruk", 2)],
    [],
  );
  assert(warningTitles(analysis).includes("Kılıçkuyruk: alan sınırda"), "Kılıçkuyruk 80 litre/91 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Kılıçkuyruk: grup sayısı düşük"), "Kılıçkuyruk üçlü grubun altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Kılıçkuyruk: özel bakım gereksinimi"), "Kılıçkuyruk oksijen, akıntı, melezlik ve haftalık bakım güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 35, lengthCm: 40 }),
    [animal("ember-tetra", "Ember tetra", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Ember tetra: alan sınırda"), "Ember tetra 41 litre/45 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Ember tetra: grup sayısı düşük"), "Ember tetra sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Ember tetra: özel bakım gereksinimi"), "Ember tetra nazik filtrasyon, bitki ve küçük yem güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 100, lengthCm: 80 }),
    [animal("rummy-nose", "Kırmızı burun tetra", 8)],
    [],
  );
  assert(warningTitles(analysis).includes("Kırmızı burun tetra: alan sınırda"), "Kırmızı burun tetra 120 litre/90 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Kırmızı burun tetra: grup sayısı düşük"), "Kırmızı burun tetra onlu sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Kırmızı burun tetra: özel bakım gereksinimi"), "Kırmızı burun tetra olgun tank, kimlik ve haftalık bakım güvenliğini göstermeli");
}

{
  const analysis = analyzeAquarium(
    aquarium({ netVolumeLiters: 45, lengthCm: 50 }),
    [animal("harlequin-rasbora", "Harlequin rasbora", 6)],
    [],
  );
  assert(warningTitles(analysis).includes("Harlequin rasbora: alan sınırda"), "Harlequin rasbora 54 litre/60 cm altındaki akvaryuma önerilmemeli");
  assert(warningTitles(analysis).includes("Harlequin rasbora: grup sayısı düşük"), "Harlequin rasbora sekizli sürünün altında sosyal uyarı üretmeli");
  assert(warningTitles(analysis).includes("Harlequin rasbora: özel bakım gereksinimi"), "Harlequin rasbora kimlik, düşük akıntı ve bitki güvenliğini göstermeli");
}

// Motor 1.19.0 (karar 0044): katalogdaki kaynaklı kayıtlarla palyaço grubu, kaynağın kabul ettiği çift ve çelişkili karides kaydı.
const saltwaterTank = aquarium({ type: "saltwater", lengthCm: 150, widthCm: 60, heightCm: 60, netVolumeLiters: 500 });
const codesOf = (analysis) => analysis.warnings.map((warning) => warning.code);

{
  const analysis = analyzeAquarium(saltwaterTank, [animal("percula-clownfish", "Percula palyaço balığı", 2), animal("maroon-clownfish", "Maroon palyaço balığı", 1)], []);
  const warning = analysis.warnings.find((item) => item.code === "incompatibleGroup");
  assert.equal(warning?.level, "danger", "Farklı palyaço türleri bir arada kesin tehlike olmalı (Fishkeeper: başka palyaço türleriyle karıştırılmamalı)");
  assert.equal(warning.title, "Farklı palyaço balığı türleri bir arada");
  assert.equal(analysis.status, "danger", "Percula ve Maroon birlikte 'uygun değil' olmalı");
  assert(analysis.score <= 49, "Percula ve Maroon birlikte en fazla 49 puan almalı");
}

{
  const analysis = analyzeAquarium(saltwaterTank, [animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2)], []);
  assert(!codesOf(analysis).includes("incompatibleGroup"), "Aynı palyaço türünün kendi çifti grup uyarısı almamalı");
}

{
  const pair = analyzeAquarium(aquarium({ lengthCm: 200, widthCm: 60, heightCm: 60, netVolumeLiters: 800 }), [animal("pearl-cichlid", "İnci ciklet", 2)], []);
  assert.equal(pair.warnings.find((item) => item.code === "conspecificPair")?.level, "warning", "İnci ciklet: kaynak 'tek ya da uyumlu çift' diyor; iki birey sarı uyarı almalı");
  assert(!codesOf(pair).includes("conspecificAll"), "İnci ciklet çifti 'tek tutulmalı' kırmızısı almamalı");
  assert(pair.score <= 74, "Kaynağın kabul ettiği çift en fazla 'dikkat' olmalı");
  const trio = analyzeAquarium(aquarium({ lengthCm: 200, widthCm: 60, heightCm: 60, netVolumeLiters: 800 }), [animal("pearl-cichlid", "İnci ciklet", 3)], []);
  assert.equal(trio.warnings.find((item) => item.code === "conspecificAll")?.level, "danger", "İnci ciklet üç birey 'tek tutulmalı' kırmızısı almalı");
  assert.equal(trio.status, "danger", "İnci ciklet üç birey 'uygun değil' olmalı");
}

// Tur 2 ek (2026-11-14, karar 0044 "E, ikinci tur"): en az grubu 1 olan ve kaynağı çifti açıkça kabul eden türlerde iki birey sarı, üç kırmızı.
for (const [id, name] of [["texas-cichlid", "Texas ciklet"], ["blue-acara", "Mavi acara"], ["anthrax-flyer-pleco-l235", "Anthrax Flyer vatoz L235"], ["ocellaris-peacock-bass", "Ocellaris peacock bass"], ["andrao-snakehead", "Andrao yılanbaşı"]]) {
  const bigTank = aquarium({ lengthCm: 600, widthCm: 200, heightCm: 100, netVolumeLiters: 12000 });
  const pair = analyzeAquarium(bigTank, [animal(id, name, 2)], []);
  assert.equal(pair.warnings.find((item) => item.code === "conspecificPair")?.level, "warning", `${name}: kaynak çifti kabul ediyor; iki birey sarı uyarı almalı`);
  assert(!codesOf(pair).includes("conspecificAll"), `${name} çifti 'tek tutulmalı' kırmızısı almamalı`);
  const trio = analyzeAquarium(bigTank, [animal(id, name, 3)], []);
  assert.equal(trio.warnings.find((item) => item.code === "conspecificAll")?.level, "danger", `${name} üç birey 'tek tutulmalı' kırmızısı almalı`);
}

{
  const analysis = analyzeAquarium(aquarium({ lengthCm: 60, netVolumeLiters: 60 }), [animal("betta", "Beta balığı", 1), { ...animal("cherry-shrimp", "Kiraz karides", 10), category: "shrimp" }], []);
  const warning = analysis.warnings.find((item) => item.code === "shrimpUnverified");
  assert.equal(warning?.title, "Beta balığı: karides uyumunda kaynaklar çelişiyor", "Betta'nın karides kaydı çelişkili; 'bulunamadı' yerine 'kaynaklar çelişiyor' demeli");
  assert(!warning.message.includes("bulunamadı"), "Çelişkili kayıt 'kaynaklarda bulunamadı' metnine düşmemeli");
}

// Motor 1.20.0 (karar 0045): katalog kaydının hacmi ikinci kademeden (çapraz kontrollü hobi kaynakları) geliyorsa işaret uygulamanın uyarlayıcısından
// (health-analysis-core) motora geçer; "gerekenin yarısından küçük" sarıdır, hüküm en çok "dikkat". Aynı kayıt işaretsizken "uygun değil" kalır.
// Sahte işaret: katalog verisi değil.
{
  const { createHealthAnalyzer } = require("../src/lib/health-analysis-core.ts");
  const neon = speciesById("neon-tetra");
  const hobby = ["https://hobby-a.example/neon", "https://hobby-b.example/neon", "https://hobby-c.example/neon"];
  const lookupWith = (profile) => ({ speciesForLivestock: () => profile, behaviorFor: () => undefined, profileForEquipment: () => undefined });
  const tiny = aquarium({ lengthCm: 60, netVolumeLiters: 20 });
  const school = [animal("neon-tetra", "Neon tetra", 8)];
  const primary = createHealthAnalyzer(lookupWith(neon))(tiny, school, []);
  assert.equal(primary.warnings.find((item) => item.code === "spaceTooSmall")?.level, "danger", "Kabul edilen kaynağın hacmiyle gerekenin yarısından küçük akvaryum kırmızı kalmalı");
  assert.equal(primary.status, "danger", "Kabul edilen kaynağın hacmiyle hüküm 'uygun değil' kalmalı");
  const secondary = createHealthAnalyzer(lookupWith({ ...neon, secondarySources: { minVolumeL: hobby } }))(tiny, school, []);
  const warning = secondary.warnings.find((item) => item.code === "spaceTooSmall");
  assert.equal(warning?.level, "warning", "İkinci kademe hacimle 'gerekenin yarısından küçük' sarı olmalı");
  assert.equal(warning.params.secondary, true, "İkinci kademe hacmin işareti uyarlayıcıdan motora geçmeli");
  assert(warning.message.startsWith("Birkaç hobi kaynağına göre Neon tetra"), "Metin değerin hobi kaynaklarına dayandığını söylemeli");
  assert(secondary.score <= 74 && secondary.score >= 50, "İkinci kademe hacimle hüküm en çok 'dikkat' olmalı");
}

// Motor 1.21.0 (karar 0046, güven turu): gerçek katalogla cinsiyet, toplam alan, av hükmü ve deniz canlılarının kaynaklı kayıtları.
{
  const tank60 = aquarium({ lengthCm: 60, widthCm: 30, heightCm: 35, netVolumeLiters: 60 });
  const bettas = (gender) => analyzeAquarium(tank60, [{ ...animal("betta", "Beta balığı", 2), ...(gender ? { gender } : {}) }], []);
  assert(!codesOf(bettas("female")).includes("conspecificMales"), "İki dişi beta 'erkekler kavga eder' uyarısı almamalı (kullanıcının girdiği cinsiyet)");
  assert(codesOf(bettas("male")).includes("conspecificMales"), "İki erkek beta uyarı almalı");
  assert(codesOf(bettas()).includes("conspecificMales"), "Cinsiyeti girilmemiş iki beta bugünkü gibi uyarı almalı");
  const harem = analyzeAquarium(aquarium({ lengthCm: 100, widthCm: 40, heightCm: 50, netVolumeLiters: 200 }), [{ ...animal("yellow-lab", "Sarı prenses", 1), id: "m", gender: "male" }, { ...animal("yellow-lab", "Sarı prenses", 3), id: "f", gender: "female" }], []);
  assert(!codesOf(harem).includes("conspecificMales"), "Bir erkek ve üç dişi sarı prenses 'erkekler kavga eder' almamalı");
}
{
  const livebearers = [animal("guppy", "Lepistes", 6), animal("platy", "Plati", 6), animal("molly", "Moli", 4), animal("neon-tetra", "Neon tetra", 10)];
  const crowded = analyzeAquarium(aquarium({ lengthCm: 100, widthCm: 30, heightCm: 35, netVolumeLiters: 90 }), livebearers, []);
  assert.equal(crowded.warnings.find((item) => item.code === "spaceTotal")?.level, "warning", "90 L'de dört türün en az hacimleri toplamı (275 L) iki katı aşıyor; sarı toplam alan uyarısı çıkmalı");
  assert(crowded.score <= 74, "Toplam alan uyarısı hüküm en çok 'dikkat'");
  const nano = analyzeAquarium(aquarium({ lengthCm: 60, widthCm: 30, heightCm: 35, netVolumeLiters: 60 }), [animal("neon-tetra", "Neon tetra", 10), animal("otocinclus", "Otocinclus", 6), { ...animal("cherry-shrimp", "Kiraz karides", 10), category: "shrimp" }, { ...animal("amano-shrimp", "Amano karides", 5), category: "shrimp" }], []);
  assert(!codesOf(nano).includes("spaceTotal"), "60 L'de neon, oto ve karidesler toplam alan uyarısı almamalı (karides toplama girmez, toplam iki katı aşmıyor)");
}
{
  const goldfish = analyzeAquarium(aquarium({ lengthCm: 100, widthCm: 40, heightCm: 50, netVolumeLiters: 200 }), [animal("goldfish", "Japon balığı", 2), animal("neon-tetra", "Neon tetra", 10)], []);
  const prey = goldfish.warnings.find((item) => item.code === "smallFishPredation");
  assert.equal(prey?.level, "danger", "Japon balığı + neon: av uyarısı kırmızı kalmalı");
  assert.notEqual(goldfish.status, "danger", "Av yalnız %40 boy oranına dayanıyorsa (kaynakta dayanağı yok) hüküm 'uygun değil' olmamalı");
  const anemone = analyzeAquarium(saltwaterTank, [{ ...animal("bubble-tip-anemone", "Balon uçlu anemon", 1), category: "other" }, animal("firefish", "Ateş gobisi", 2)], []);
  assert.equal(anemone.warnings.find((item) => item.code === "smallFishPredation")?.params.explicit, "named", "Fishkeeper ateş gobisini anemonun yiyebileceği balıklar arasında adıyla sayıyor");
  assert.equal(anemone.status, "danger", "Balon uçlu anemon + ateş gobisi 'uygun değil' olmalı");
  const clowns = analyzeAquarium(saltwaterTank, [{ ...animal("bubble-tip-anemone", "Balon uçlu anemon", 1), category: "other" }, animal("ocellaris-clownfish", "Ocellaris palyaço balığı", 2)], []);
  assert(!codesOf(clowns).includes("smallFishPredation"), "Ocellaris ve balon uçlu anemon av uyarısı almamalı (kaynak palyaçoyu av saymıyor)");
}
{
  const damsels = (count) => analyzeAquarium(saltwaterTank, [animal("yellowtail-damsel", "Sarı kuyruklu damsel", count)], []);
  assert.equal(damsels(3).warnings.find((item) => item.code === "conspecificSmallGroup")?.level, "warning", "Üç sarı kuyruklu damsel 'küçük grupta kavga eder' almalı (Fishkeeper: tek, çift ya da 9+)");
  assert(damsels(3).score <= 74 && damsels(3).status !== "danger", "Üç damsel en çok 'dikkat'");
  assert(!codesOf(damsels(9)).some((code) => code.startsWith("conspecific")), "Dokuz damsel kaynağın kabul ettiği grup; uyarı almamalı");
  assert(!codesOf(damsels(1)).some((code) => code.startsWith("conspecific")), "Tek damsel uyarı almamalı");
}
{
  const crabs = analyzeAquarium(saltwaterTank, [{ ...animal("blue-legged-hermit-crab", "Mavi bacaklı keşiş yengeci", 1), category: "other" }, { ...animal("red-legged-hermit-crab", "Kırmızı bacaklı keşiş yengeci", 1), category: "other" }, { ...animal("marine-turbo-snail", "Deniz turbo salyangozu", 2), category: "snail" }], []);
  assert.equal(crabs.warnings.find((item) => item.code === "incompatibleGroup")?.title, "Farklı keşiş yengeci türleri bir arada", "Fishkeeper: iki keşiş yengeci türü birlikte tutulmaz");
  assert(codesOf(crabs).includes("snailEaten"), "Keşiş yengeçleri salyangoz yer (Fishkeeper)");
  assert.equal(crabs.status, "danger", "İki keşiş yengeci türü 'uygun değil'");
  const gramma = analyzeAquarium(saltwaterTank, [animal("royal-gramma", "Kraliyet gramması", 1), animal("orchid-dottyback", "Orkide dottyback", 1)], []);
  assert.equal(gramma.status, "danger", "Kraliyet gramması ile dottyback birlikte tutulmaz (Fishkeeper)");
}

// Motor 1.23.0 (karar 0049): Dophin AH-1002, üreticisi "No constant temperature heating" diyor. Yalnız sarı "Isıtıcıda sabit sıcaklık kontrolü yok"; puan, ölçütler ve
// hüküm değişmez (ürün sahibinin kararı 2026-11-30).
{
  const nano = aquarium({ lengthCm: 40, widthCm: 25, heightCm: 25, netVolumeLiters: 20 });
  const shrimp = [{ ...animal("cherry-shrimp", "Kiraz karides", 10), category: "shrimp" }];
  const water = { id: "w-ah", aquariumId: "test-aquarium", measuredAt: "2026-11-29", temperature: 25, ph: 7, ammonia: 0, nitrite: 0, nitrate: 10 };
  const filter = device("dophin-fc-602", "filter", "Dophin", "FC-602");
  const ah1002 = device("dophin-ah-1002-10", "heater", "Dophin", "AH-1002 10 W");
  const ah1001 = device("dophin-ah-1001-25", "heater", "Dophin", "AH-1001 25 W");
  const external = (result) => result.warnings.find((item) => item.code === "externalThermostatRequired");
  const alone = analyzeAquarium(nano, shrimp, [filter, ah1002], water);
  assert.deepEqual([external(alone)?.level, external(alone)?.title, external(alone)?.params], ["warning", "Isıtıcıda sabit sıcaklık kontrolü yok", { names: ["Dophin AH-1002 10 W"], count: 1, alone: true }], "AH-1002 tek ısıtıcıysa sarı uyarı");
  assert.deepEqual([metric(alone, "heater").score, metric(alone, "heater").detailCode], [95, "manufacturerOk"], "AH-1002'nin ısıtıcı ölçütü değişmez");
  assert.deepEqual([alone.score, alone.status], [98, "good"], "AH-1002 tek ısıtıcı: İyi 98 kalır");
  const twin = analyzeAquarium(nano, shrimp, [filter, ah1001], water);
  assert.equal(twin.warnings.length, 0, "Termostatlı AH-1001 ile aynı kurulum uyarısız");
  const mixed = analyzeAquarium(nano, shrimp, [filter, ah1002, ah1001], water);
  assert.deepEqual([external(mixed)?.level, external(mixed)?.params.alone], ["warning", false], "Yanında işaretsiz ısıtıcı varsa sarı, metin ona göre");
  const unknown = { id: "e-unknown-thermostat", aquariumId: nano.id, category: "heater", brand: "Kontrol testi", model: "Katalog dışı", installedAt: "2026-11-29" };
  const withUnknown = analyzeAquarium(nano, shrimp, [filter, ah1002, unknown], water);
  assert.deepEqual([external(withUnknown)?.params.alone, external(withUnknown)?.level, withUnknown.score, withUnknown.status], [true, "warning", 95, "good"], "Tanınmayan, elle değeri olmayan ısıtıcı kullanılabilir listeye girmez; puan İyi 95 kalır");
  assert(withUnknown.unevaluated.some((item) => item.code === "unknownEquipment"), "Tanınmayan ısıtıcı değerlendirilemeyenlerde kalmalı");
  const withManual = analyzeAquarium(nano, shrimp, [filter, ah1002, { ...unknown, userPowerW: 10 }], water);
  assert.deepEqual([external(withManual)?.params.alone, external(withManual)?.level], [false, "warning"], "Geçerli elle güç girildiğinde işaretsiz ısıtıcı alone değerini false yapar");
  // Motor 1.24.0 (karar 0051): "Harici termostata bağlı" işareti yalnız sarı uyarıyı kaldırır; öbür cihazlarda etkisizdir.
  const connected = { ...ah1002, externalThermostatConnected: true };
  const withoutExternal = (result) => ({ ...result, warnings: result.warnings.filter((item) => item.code !== "externalThermostatRequired") });
  for (const [marked, plainResult] of [[[filter, connected], alone], [[filter, connected, ah1001], mixed], [[filter, connected, unknown], withUnknown]])
    assert.deepEqual(analyzeAquarium(nano, shrimp, marked, water), withoutExternal(plainResult), "İşaret yalnız sarı uyarıyı kaldırır");
  const second = { ...ah1002, id: "e-ah-1002-ikinci" };
  assert.deepEqual(external(analyzeAquarium(nano, shrimp, [filter, connected, second], water))?.params, { names: ["Dophin AH-1002 10 W"], count: 1, alone: false }, "İki AH-1002'den yalnız bağlı olmayan sayılır");
  assert.deepEqual(analyzeAquarium(nano, shrimp, [filter, { ...ah1001, externalThermostatConnected: true }], water), twin, "Termostatlı ısıtıcıda işaretin etkisi yok");
  // Uyarı risk listesine girer; "Belirgin bir risk görünmüyor" kutusu bu kurulumda çıkmaz.
  const { healthAdviceView } = require("../src/lib/health-warning-groups.ts");
  const view = healthAdviceView(alone, shrimp.length, 0);
  assert.deepEqual([view.risks.map((item) => item.code), view.emptyBox, view.notes.length, view.records.length], [["externalThermostatRequired"], undefined, 0, 0], "Sarı uyarı varken risk yok kutusu gösterilmez");
}

// 1.14.0 kontrolü: ölçüm ve sınır aynı hassasiyetle yazılmalı (TR/EN/ES).
require("../packages/compatibility-engine/test/warning-format-checks.ts").assertWarningFormatting();
console.log("Sağlık analizi: 126 senaryo başarıyla doğrulandı.");
console.log("Uyarı biçimlemesi: 3 dilde 18 sınır kontrolü başarıyla doğrulandı.");

const review119 = require("../src/lib/__tests__/engine-identity-checks.ts");
review119.assertEngine119Review();
review119.assertEngine119Translations();
console.log("Motor kontrol turu 2: sınırlar, çelişki aktarımı ve EN/ES değişken çevirileri doğrulandı.");
