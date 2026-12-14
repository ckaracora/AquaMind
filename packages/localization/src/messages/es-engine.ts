// Sağlık analizi motorunun İspanyolca uyarı ve ölçüt metinleri (karar 0021, İspanyolca paketi; Latin Amerika ortak İspanyolcası). Türkçe
// dosyayla (`tr-engine.ts`) aynı kodlar ve değişkenler. Katalog metni taşıyan değişkenler (tür adı, not, koşul) ekranda katalog çevirmeninden
// geçer; çevirisi olmayan not ve koşul boş gelir (karar 0021, 4. paket) ve burada atlanır: boş koşul cümleye girmez, gövdesi boş kalacak
// uyarı genel bir cümle gösterir.
import type { EngineTextFormat } from "../engine-format";
import {
  MARINE_NITRATE_LIMIT_PPM, MARINE_SPECIFIC_GRAVITY_SAFE_MAX, MARINE_SPECIFIC_GRAVITY_SAFE_MIN, NITRATE_ABOVE_TAP_LIMIT_PPM, TAP_WATER_NITRATE_LIMIT_PPM,
  marineSpecificGravityDangerBound,
} from "./engine-limits";
import type { EngineMessages, EngineTextParams } from "./tr-engine";

type Text = (p: EngineTextParams, f: EngineTextFormat) => string;

const num = (p: EngineTextParams, key: string) => p[key] as number;
const str = (p: EngineTextParams, key: string) => p[key] as string;
const list = (p: EngineTextParams, key: string) => p[key] as string[];
const flag = (p: EngineTextParams, key: string) => p[key] as boolean;
const nameList = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}` : names[0]);
const sentence = (text: string) => text.replace(/\.?$/, ".");
const plural = (count: number, one: string, many: string) => (count === 1 ? one : many);
const sourceNote = (p: EngineTextParams) =>
  (str(p, "condition") ? ` Nota de la fuente: ${sentence(str(p, "condition"))}` : "") + ` Fuente: ${str(p, "source")}.`;
/** Katalogdan gelen not metni; çevirisi yoksa boş gelir ve yerine bu cümle yazılır. */
const catalogNote = (p: EngineTextParams) => str(p, "text") || "La nota de la fuente sobre esta especie aún no está disponible en español.";
const aquariumTypeName = (type: string) => (type === "freshwater" ? "agua dulce" : type === "saltwater" ? "agua salada" : "agua salobre");
const waterFieldName = (field: string) => ({ ammonia: "amoníaco", nitrite: "nitrito", nitrate: "nitrato" } as Record<string, string>)[field] ?? field;
const manufacturerCapacity = (p: EngineTextParams, f: EngineTextFormat) =>
  flag(p, "multiple")
    ? `el volumen total recomendado por los fabricantes de los filtros (${f.volume(num(p, "liters"), num(p, "volume"))})`
    : `el mayor volumen recomendado por el fabricante del filtro (${f.volume(num(p, "liters"), num(p, "volume"))})`;
const spaceReference = (p: EngineTextParams, f: EngineTextFormat) =>
  flag(p, "hasLength")
    ? `Para la cantidad registrada se tomó como referencia un mínimo de ${f.volume(num(p, "volume"))} y una longitud de ${f.length(num(p, "length"))}.`
    : `Para la cantidad registrada se tomó como referencia un mínimo de ${f.volume(num(p, "volume"))}; la fuente no publica una longitud de acuario.`;
/** Motor 1.20.0 (decisión 0045): nota de una advertencia de espacio basada en valores de segundo nivel (fuentes de aficionados contrastadas). */
const secondarySpaceNote = (p: EngineTextParams) =>
  flag(p, "secondary") ? ' Las fuentes que aceptamos no publican un volumen ni un largo para esta especie; es el valor común de varias fuentes de aficionados, por eso esta advertencia deja el resultado en "Atención" como máximo.' : "";
const fixed = (text: string): Text => () => text;
const deviceKind = (category: string) => ({ filter: "filtro", heater: "calentador", air_pump: "bomba de aire" } as Record<string, string>)[category] ?? "equipo";
const unnamedDevice = (category: string) => (category === "air_pump" ? "Una bomba de aire sin nombre" : `Un ${deviceKind(category)} sin nombre`);
const deviceCalculation = (category: string) => (category === "heater" ? "calefacción" : "filtración");
const specimens = (p: EngineTextParams, f: EngineTextFormat) => `${f.number(num(p, "count"))} ${plural(num(p, "count"), "ejemplar", "ejemplares")}`;
/** Los animales para los que la última medición queda por encima (`above`) o por debajo (`below`) de su rango (motor 1.14.0). */
const outsideRange = (p: EngineTextParams) =>
  list(p, "above").length && list(p, "below").length
    ? `por encima del rango de ${nameList(list(p, "above"))} y por debajo del de ${nameList(list(p, "below"))}, según la fuente.`
    : list(p, "above").length
      ? `por encima del rango de ${nameList(list(p, "above"))} según la fuente.`
      : `por debajo del rango de ${nameList(list(p, "below"))} según la fuente.`;
const marineTarget = (p: EngineTextParams) => (str(p, "profile") === "fishOnly" ? "acuario solo con peces" : "acuario con invertebrados");
const marineRange = (p: EngineTextParams, f: EngineTextFormat) => `${f.measurement(num(p, "min"), 3)}–${f.measurement(num(p, "max"), 3)}`;
const sgRange = (p: EngineTextParams, f: EngineTextFormat) => `${f.specificGravity(num(p, "min"))}–${f.specificGravity(num(p, "max"))}`;
/** Motor 1.22.0 (decisión 0048): extremo inferior aceptable bajo el objetivo de gravedad específica solo con peces; una medición baja se compara con él. */
const hasAcceptable = (p: EngineTextParams) => "acceptableMin" in p;
const acceptableNote = (p: EngineTextParams, f: EngineTextFormat) => (hasAcceptable(p) ? ` (aceptable: ${f.specificGravity(num(p, "acceptableMin"))} como mínimo)` : "");
/** Grupo de especies que no deben mezclarse (motor 1.19.0, decisión 0044). */
const groupName = (group: string) =>
  ({ clownfish: "de pez payaso", hermitCrab: "de cangrejo ermitaño", grammaDottyback: "de grama y dottyback" } as Record<string, string>)[group] ?? "del mismo grupo";

export const esEngine: EngineMessages = {
  metricLabels: {
    load: "Carga biológica",
    space: "Espacio para nadar",
    social: "Necesidades sociales",
    compatibility: "Compatibilidad de especies",
    filter: "Filtración",
    heater: "Calentador",
    water: "Parámetros del agua",
    confidence: "Confianza de los datos",
  },
  metricDetails: {
    loadRatio: (p, f) => `Proporción de carga estimada: ${f.number(num(p, "percent"))}%`,
    spaceSevere: (p, f) => `Acuario demasiado pequeño para ${f.number(num(p, "count"))} ${plural(num(p, "count"), "especie", "especies")}`,
    spaceLimited: (p, f) => `Espacio al límite para ${f.number(num(p, "count"))} ${plural(num(p, "count"), "especie", "especies")}`,
    spaceOk: fixed("Adecuado para las especies registradas"),
    spaceTotal: fixed("El espacio total que necesitan las especies es excesivo para este acuario"),
    groupLow: (p, f) => `Tamaño de grupo bajo en ${f.number(num(p, "count"))} ${plural(num(p, "count"), "especie", "especies")}`,
    groupOk: fixed("Se cubren las necesidades de grupo"),
    habitat: fixed("El hábitat no coincide con el tipo de acuario"),
    speciesOnly: fixed("Hay un animal para el que se recomienda un acuario monoespecífico"),
    incompatibleGroup: fixed("Hay especies que no deben mezclarse"),
    predation: fixed("Los animales pequeños corren riesgo de depredación"),
    waterRanges: fixed("Los rangos de parámetros del agua no se superponen"),
    smallFishPredation: fixed("Los peces pequeños pueden ser comidos"),
    finNip: fixed("Riesgo de mordisqueo de aletas"),
    conspecific: fixed("Los individuos de la misma especie pueden pelear"),
    shrimpEaten: fixed("Los camarones pueden ser comidos"),
    snailEaten: fixed("Los caracoles pueden ser comidos"),
    flowConflict: fixed("Las necesidades de corriente son distintas"),
    shrimpUnverified: fixed("Compatibilidad con camarones sin confirmar"),
    compatible: fixed("Existen rangos de condiciones en común"),
    manufacturerMax: (p, f) => `El fabricante recomienda como máximo ${f.volume(num(p, "liters"))}`,
    ratedTurnover: (p, f) => `${f.cycles(num(p, "turnover"))} veces el volumen por hora con el caudal nominal`,
    mixedMax: (p, f) => `Como máximo ${f.volume(num(p, "liters"))} según la recomendación del fabricante y el caudal nominal`,
    airReady: fixed("Conexión del filtro de esponja con bomba de aire lista"),
    airMissing: fixed("El filtro de esponja necesita una bomba de aire"),
    flowUnverified: fixed("Datos de caudal pendientes de confirmación"),
    auxiliaryOnly: fixed("Solo hay un limpiador de superficie auxiliar registrado; se necesita un filtro principal"),
    noFilter: fixed("No se encontró ningún filtro en el catálogo"),
    filterNotRecorded: fixed("No hay ningún filtro registrado"),
    estimatedOk: (p, f) => `Volumen estimado adecuado para un total de ${f.number(num(p, "watts"))} W`,
    manufacturerOk: fixed("Dentro del rango de volumen del fabricante"),
    powerLow: fixed("La potencia de calefacción es baja para este volumen"),
    powerHigh: fixed("La potencia de calefacción es alta para este volumen"),
    outOfRange: fixed("Fuera del rango de volumen"),
    heaterUnverified: fixed("Datos de potencia o volumen pendientes de confirmación"),
    noHeater: fixed("No se encontró ningún calentador en el catálogo"),
    heaterNotRecorded: fixed("No hay ningún calentador registrado"),
    latestReading: fixed("Según la última medición"),
    readingNeeded: fixed("Hay que agregar una medición"),
    recordsReady: (p, f) =>
      `${f.number(num(p, "ready"))}/${f.number(num(p, "total"))} registros de seguridad listos para el cálculo${num(p, "userValue") ? ` · ${f.number(num(p, "userValue"))} ${plural(num(p, "userValue"), "registro", "registros")} con un valor que ingresaste` : ""}`,
    noRecords: fixed("No se encontraron registros para el cálculo de seguridad"),
  },
  warnings: {
    unmatchedAnimals: {
      title: fixed("Hay un registro de animales que no coincide con el catálogo"),
      message: (p, f) => `${f.number(num(p, "count"))} ${plural(num(p, "count"), "registro de animal no se reconoció y quedó", "registros de animales no se reconocieron y quedaron")} fuera del cálculo de carga biológica y de compatibilidad.`,
    },
    unmatchedEquipment: {
      title: fixed("Hay un registro de equipo que no coincide con el catálogo"),
      message: (p, f) => `No se reconoció la capacidad de ${f.number(num(p, "count"))} ${plural(num(p, "count"), "equipo", "equipos")}, por lo que quedó fuera del cálculo de filtración o del calentador.`,
    },
    unverifiedAnimals: {
      title: fixed("Algunos datos de animales están pendientes de confirmación"),
      message: (p, f) => `${f.number(num(p, "count"))} ${plural(num(p, "count"), "registro de animal quedó", "registros de animales quedaron")} fuera del cálculo de seguridad; debería elegirse un registro confirmado del catálogo.`,
    },
    unverifiedEquipment: {
      title: fixed("Algunos datos de equipos están pendientes de confirmación"),
      message: (p, f) => `Los valores técnicos de ${f.number(num(p, "count"))} ${plural(num(p, "count"), "registro de equipo", "registros de equipos")} no se usaron en el cálculo automático de capacidad.`,
    },
    missingCapacity: {
      title: fixed("Faltan datos de capacidad del equipo"),
      message: (p, f) =>
        `${list(p, "names").join(", ")}${num(p, "remaining") ? ` y ${f.number(num(p, "remaining"))} ${plural(num(p, "remaining"), "equipo", "equipos")} más` : ""} ${num(p, "remaining") ? "no se pudieron" : plural(list(p, "names").length, "no se pudo", "no se pudieron")} incluir en el cálculo de capacidad segura.${str(p, "note") ? ` ${str(p, "note")}` : " Debería confirmarse el caudal, el volumen o la conexión a la bomba de aire necesarios."}`,
    },
    primaryFilterRequired: {
      title: fixed("Se necesita un filtro principal"),
      message: fixed("Un limpiador de superficie recoge la película de la superficie del agua, pero por sí solo no puede reemplazar a un filtro principal mecánico y biológico. Agrega del catálogo un filtro principal adecuado para el acuario."),
    },
    airPumpRequired: {
      title: fixed("El filtro de esponja necesita una bomba de aire"),
      message: fixed("El filtro de esponja seleccionado no mueve el agua por sí solo. Agrega del catálogo una bomba de aire adecuada."),
    },
    filterMissing: {
      title: fixed("No hay ningún filtro registrado"),
      message: fixed("Este acuario no tiene ningún filtro registrado; todo acuario con animales necesita un filtro. Si tienes uno, agrégalo en la página de equipos; si no, instala un filtro adecuado para el acuario."),
    },
    heaterMissing: {
      title: fixed("No hay ningún calentador registrado"),
      message: (p, f) =>
        `Este acuario no tiene registrado ningún calentador que caliente el agua.${flag(p, "passive") ? " Un cable calefactor de sustrato no está hecho para calentar el agua." : ""} Según las fuentes, ${nameList(list(p, "tropical"))} ${plural(list(p, "tropical").length, "necesita", "necesitan")} agua de al menos ${f.temperature(num(p, "min"))}. Si tienes un calentador, agrégalo en la página de equipos; si no, instala un calentador adecuado para el acuario.`,
    },
    highLoad: {
      title: fixed("La carga biológica puede ser alta"),
      message: fixed("La carga estimada de animales está claramente por encima de las condiciones recomendadas en las fuentes de las especies. Antes de agregar animales, revisa la filtración y la frecuencia de mantenimiento; mide el amoníaco, el nitrito y el nitrato con regularidad."),
    },
    strongFlow: {
      title: fixed("El flujo del filtro puede ser fuerte"),
      message: (p, f) => `Caudal estimado: ${f.cycles(num(p, "turnover"))} veces el volumen por hora. Para las especies que prefieren poca corriente, considera dispersar la salida del filtro.`,
    },
    filterTooSmallManufacturer: {
      title: fixed("El filtro es demasiado pequeño para este acuario"),
      message: (p, f) => `El volumen neto del acuario (${f.volume(num(p, "volume"), num(p, "liters"))}) supera en más de un 50% ${manufacturerCapacity(p, f)}. Agrega un filtro adecuado para el acuario.`,
    },
    filterOverManufacturer: {
      title: fixed("El filtro funciona por encima de la recomendación del fabricante"),
      message: (p, f) => `El volumen neto del acuario (${f.volume(num(p, "volume"), num(p, "liters"))}) supera ${manufacturerCapacity(p, f)}. Haz el mantenimiento del filtro con frecuencia; considera un filtro más grande antes de agregar animales.`,
    },
    filterFlowInsufficient: {
      title: fixed("El caudal del filtro es insuficiente"),
      message: (p, f) =>
        `Como no hay una recomendación de volumen del fabricante, se usó el caudal nominal: el agua del acuario circula unas ${f.cycles(num(p, "turnover"))} veces por hora. Con las mangueras y los materiales filtrantes, el caudal real baja a aproximadamente la mitad; agrega un filtro adecuado para el acuario.`,
    },
    filterFlowLow: {
      title: fixed("El caudal del filtro puede ser bajo"),
      message: (p, f) =>
        `Como no hay una recomendación de volumen del fabricante, se usó el caudal nominal: el agua del acuario circula unas ${f.cycles(num(p, "turnover"))} veces por hora, frente a un mínimo recomendado de ${f.cycles(num(p, "min"))}. A medida que el filtro se ensucia, el caudal real baja todavía más.`,
    },
    filterTooSmallMixed: {
      title: fixed("El filtro es demasiado pequeño para este acuario"),
      message: (p, f) =>
        `El volumen neto del acuario (${f.volume(num(p, "volume"), num(p, "liters"))}) supera el mayor volumen que los filtros pueden atender según la recomendación del fabricante y el caudal nominal (${f.volume(num(p, "liters"), num(p, "volume"))}). Agrega un filtro adecuado para el acuario.`,
    },
    filterCapacityLow: {
      title: fixed("La capacidad del filtro puede ser baja"),
      message: (p, f) =>
        `El volumen neto del acuario (${f.volume(num(p, "volume"), num(p, "liters"))}) supera el volumen para el que los filtros son adecuados según la recomendación del fabricante y el caudal nominal (${f.volume(num(p, "liters"), num(p, "volume"))}). Haz el mantenimiento del filtro con frecuencia; considera un filtro más potente antes de agregar animales.`,
    },
    heaterTooSmall: {
      title: fixed("La potencia del calentador puede ser insuficiente"),
      message: fixed("El rango de volumen del fabricante o la potencia en vatios del calentador seleccionado no alcanza para este acuario."),
    },
    heaterTooLarge: {
      title: fixed("El calentador puede ser muy potente para el acuario"),
      message: fixed("Un calentador de alta potencia puede cambiar la temperatura rápidamente en un volumen pequeño. Son importantes un termostato confiable y una ubicación correcta."),
    },
    externalThermostatRequired: {
      title: fixed("Calentador sin control de temperatura constante"),
      message: (p) => {
        const many = num(p, "count") > 1;
        const makers = list(p, "names").length > 1;
        const it = many ? "los" : "lo";
        return `${nameList(list(p, "names"))}: ${makers ? "los fabricantes indican" : "el fabricante indica"} que ${many ? "estos dispositivos no tienen" : "este dispositivo no tiene"} control de temperatura constante y ${makers ? "piden" : "pide"} vigilar la temperatura del agua con un termómetro. ${flag(p, "alone") ? `Te sugerimos conectar${it} a un termostato externo o usar en su lugar un calentador con termostato.` : `Te sugerimos conectar${it} a un termostato externo o retirar${it}.`} Si ya está${many ? "n conectados" : " conectado"}, márca${it} en la página Equipos.`;
      },
    },
    heaterMismatch: {
      title: fixed("El calentador no corresponde al volumen"),
      message: fixed("El rango de volumen que indica el catálogo para el calentador seleccionado no cubre este acuario."),
    },
    habitatMismatch: {
      title: (p) => `${str(p, "name")}: tipo de acuario incompatible`,
      message: (p) =>
        `No se considera seguro tener ${str(p, "name")} en un acuario de ${aquariumTypeName(str(p, "aquariumType"))}. Elige un acuario aparte adecuado para el tipo de agua que admite su perfil.`,
    },
    salinityReadingNeeded: {
      title: fixed("Se necesita una medición de gravedad específica"),
      message: fixed("No se pudo evaluar la compatibilidad de salinidad de los animales marinos. Agrega una medición de gravedad específica tomada con un refractómetro o un densímetro."),
    },
    salinityOutOfRange: {
      title: fixed("Gravedad específica fuera del rango de los animales"),
      message: (p, f) => `Para ${f.number(num(p, "count"))} ${plural(num(p, "count"), "animal", "animales")}, la última medición de gravedad específica está fuera del rango seguro del catálogo.`,
    },
    // Motor 1.17.0 (karar 0042): ölçüm, aştığı sınırla aynı görünmez (Türkçe dosyadaki not).
    marineSpecificGravity: {
      title: fixed("Gravedad específica fuera del objetivo"),
      message: (p, f) =>
        `El objetivo de OATA para un ${marineTarget(p)} es ${sgRange(p, f)}${acceptableNote(p, f)}; última medición: ${f.specificGravity(num(p, "value"), str(p, "direction") === "high" ? num(p, "max") : hasAcceptable(p) ? num(p, "acceptableMin") : num(p, "min"))}.`,
    },
    marineSpecificGravityDanger: {
      title: fixed("Gravedad específica fuera del rango seguro"),
      message: (p, f) =>
        `Última medición: ${f.specificGravity(num(p, "value"), marineSpecificGravityDangerBound(str(p, "profile"), str(p, "direction")))}. Ninguno de los objetivos de OATA para acuarios domésticos cubre este valor (${f.specificGravity(MARINE_SPECIFIC_GRAVITY_SAFE_MIN)}–${f.specificGravity(MARINE_SPECIFIC_GRAVITY_SAFE_MAX)}). Lleva la salinidad al objetivo poco a poco.`,
    },
    marinePh: {
      title: fixed("pH fuera del objetivo"),
      message: (p, f) => `El objetivo de OATA para un ${marineTarget(p)} es pH ${marineRange(p, f)}; última medición: ${f.measurement(num(p, "value"), 2)}.`,
    },
    marineKh: {
      title: fixed("KH fuera del objetivo"),
      message: (p, f) => `El objetivo de OATA para un ${marineTarget(p)} es KH ${marineRange(p, f)} dKH; última medición: ${f.measurement(num(p, "value"), 2)} dKH.`,
    },
    marineNitrate: {
      title: fixed("Nitrato por encima del objetivo"),
      message: (p, f) => `El objetivo de OATA para un ${marineTarget(p)} es nitrato de ${f.measurement(num(p, "max"), 3)} mg/L como máximo; última medición: ${f.measurement(num(p, "value"), 2)} mg/L.`,
    },
    invalidReading: {
      title: fixed("Medición del agua no válida"),
      message: (p) => {
        const names = list(p, "fields").map(waterFieldName);
        return names.length > 1
          ? `Los valores de ${nameList(names)} de la última medición no son válidos (negativos o no son un número válido); no se evaluaron. Vuelve a medir y guarda.`
          : `El valor de ${names[0]} de la última medición no es válido (negativo o no es un número válido); no se evaluó. Vuelve a medir y guarda.`;
      },
    },
    ammoniaWorstCase: {
      title: fixed("El amoníaco puede ser tóxico"),
      message: (p, f) =>
        `Amoníaco total: ${f.measurement(num(p, "total"), 3, num(p, "limit"))} ppm. Como la medición de pH o de temperatura falta o no es válida, no se pudo calcular la parte tóxica (libre); en el peor de los casos se supera el límite superior seguro de ${f.measurement(num(p, "limit"), 3, num(p, "total"))} ppm. Mide también el pH y la temperatura y, mientras tanto, haz un cambio parcial de agua.`,
    },
    ammoniaToxic: {
      title: fixed("Amoníaco tóxico por encima del límite"),
      message: (p, f) =>
        `Con el pH y la temperatura medidos, el amoníaco libre (tóxico) es de aproximadamente ${f.measurement(num(p, "free"), 4, num(p, "limit"))} ppm; el límite superior seguro es ${f.measurement(num(p, "limit"), 3, num(p, "free"))} ppm. Haz un cambio parcial de agua ahora, reduce la alimentación y revisa el filtro.`,
    },
    ammoniaDetected: {
      title: fixed("Se detectó amoníaco"),
      message: (p, f) =>
        `Amoníaco total: ${f.measurement(num(p, "total"))} ppm. En un acuario maduro el amoníaco debe ser 0; los valores por encima de cero solo pueden tolerarse durante poco tiempo. Si el pH sube, la parte tóxica aumenta rápidamente.`,
    },
    nitriteHigh: {
      title: fixed("Nitrito por encima del límite"),
      message: (p, f) => `Nitrito: ${f.measurement(num(p, "value"), 3, num(p, "limit"))} ppm; el límite superior seguro es ${f.measurement(num(p, "limit"), 3, num(p, "value"))} ppm. Haz un cambio parcial de agua ahora y revisa el filtro.`,
    },
    nitriteDetected: {
      title: fixed("Se detectó nitrito"),
      message: (p, f) => `Nitrito: ${f.measurement(num(p, "value"))} ppm. El nitrito debe ser 0; los valores por encima de cero solo pueden tolerarse durante poco tiempo.`,
    },
    /** Motor 1.16.0 (karar 0041): canlı kaydı olmayan akvaryumda amonyak ya da nitrit sıfırın üstünde; yalnız sıfırın üstündeki değer yazılır. */
    cycleIncomplete: {
      title: fixed("Aún es pronto para agregar animales"),
      message: (p, f) =>
        `Última medición: ${nameList([...(p.ammonia !== undefined ? [`amoníaco ${f.measurement(num(p, "ammonia"))} ppm`] : []), ...(p.nitrite !== undefined ? [`nitrito ${f.measurement(num(p, "nitrite"))} ppm`] : [])])}. El amoníaco y el nitrito deben bajar a cero antes de agregar animales.`,
    },
    nitrateTooHighSaltwater: {
      title: fixed("Nitrato muy alto"),
      message: (p, f) =>
        `Nitrato: ${f.measurement(num(p, "value"), 3, MARINE_NITRATE_LIMIT_PPM)} ppm; el límite superior para un acuario marino es ${f.measurement(MARINE_NITRATE_LIMIT_PPM, 3, num(p, "value"))} ppm. Aumenta los cambios de agua.`,
    },
    nitrateTooHigh: {
      title: fixed("Nitrato muy alto"),
      message: (p, f) =>
        `Nitrato: ${f.measurement(num(p, "value"), 3, TAP_WATER_NITRATE_LIMIT_PPM + NITRATE_ABOVE_TAP_LIMIT_PPM)} ppm. Como el agua de la llave puede contener legalmente hasta ${f.measurement(TAP_WATER_NITRATE_LIMIT_PPM)} ppm de nitrato (el límite de la UE; en Estados Unidos el límite es menor), se superó el límite recomendado (como máximo ${f.measurement(NITRATE_ABOVE_TAP_LIMIT_PPM)} ppm por encima del agua de la llave). Aumenta los cambios de agua.`,
    },
    nitrateHigh: {
      title: fixed("El nitrato puede estar alto"),
      message: (p, f) =>
        `Nitrato: ${f.measurement(num(p, "value"), 3, NITRATE_ABOVE_TAP_LIMIT_PPM)} ppm. El límite recomendado es, como máximo, ${f.measurement(NITRATE_ABOVE_TAP_LIMIT_PPM)} ppm por encima del agua de la llave; mide también el nitrato de tu agua de la llave y aumenta los cambios de agua.`,
    },
    speciesTemperatureOutOfRange: {
      title: fixed("Temperatura fuera del rango de los animales"),
      message: (p, f) =>
        `Última medición: ${f.temperature(num(p, "value"), flag(p, "hasRange") ? (num(p, "value") > num(p, "max") ? num(p, "max") : num(p, "min")) : undefined)}; este valor está ${outsideRange(p)}${
          !flag(p, "hasRange")
            ? ""
            : num(p, "min") === num(p, "max")
              ? ` Los animales seleccionados solo tienen en común ${f.temperature(num(p, "min"), num(p, "value"))}; lleva la temperatura a este valor poco a poco.`
              : ` El rango común de los animales seleccionados es ${f.temperatureNumber(num(p, "min"), num(p, "value"))}–${f.temperature(num(p, "max"), num(p, "value"))}; lleva la temperatura a este rango poco a poco.`
        }`,
    },
    speciesPhOutOfRange: {
      title: fixed("pH fuera del rango de los animales"),
      message: (p, f) =>
        `Última medición: pH ${f.measurement(num(p, "value"), 2, flag(p, "hasRange") ? (num(p, "value") > num(p, "max") ? num(p, "max") : num(p, "min")) : undefined)}; este valor está ${outsideRange(p)}${
          !flag(p, "hasRange")
            ? ""
            : num(p, "min") === num(p, "max")
              ? ` Los animales seleccionados solo tienen en común el pH ${f.measurement(num(p, "min"), 2, num(p, "value"))}; lleva el pH a este valor poco a poco.`
              : ` El rango de pH común de los animales seleccionados es ${f.measurement(num(p, "min"), 2, num(p, "value"))}–${f.measurement(num(p, "max"), 2, num(p, "value"))}; lleva el pH a este rango poco a poco.`
        }`,
    },
    temperatureConflict: {
      title: fixed("Las necesidades de temperatura de las especies no coinciden"),
      message: fixed("No se encontró un rango de temperatura común y seguro para los animales seleccionados."),
    },
    coldwaterWithTropical: {
      title: fixed("Especie de agua fría junto con peces tropicales"),
      message: (p, f) =>
        `${nameList(list(p, "coldwater"))} ${plural(list(p, "coldwater").length, "es una especie de agua fría", "son especies de agua fría")} y ${nameList(list(p, "tropical"))} ${plural(list(p, "tropical").length, "es un pez tropical", "son peces tropicales")}.${
          num(p, "min") === num(p, "max")
            ? ` Los animales seleccionados solo tienen en común una temperatura: ${f.temperature(num(p, "min"))}.`
            : ` El rango de temperatura común de los animales seleccionados es solo ${f.temperatureNumber(num(p, "min"), num(p, "max"))}–${f.temperature(num(p, "max"), num(p, "min"))}.`
        } Considera mantener las especies de agua fría en un acuario separado de los peces tropicales.`,
    },
    temperatureRangeNarrow: {
      title: fixed("Las necesidades de temperatura de las especies coinciden en un solo valor"),
      message: (p, f) =>
        `Los rangos de temperatura de la fuente de los animales seleccionados solo tienen un punto en común: ${f.temperature(num(p, "value"))}. Si la temperatura se aleja aunque sea un poco de este valor, al menos un animal queda fuera de su rango; mide la temperatura con frecuencia o revisa la elección de especies.`,
    },
    phConflict: {
      title: fixed("Las necesidades de pH de las especies no coinciden"),
      message: fixed("No se encontró un rango de pH común y seguro para los animales seleccionados."),
    },
    flowConflict: {
      title: fixed("Las necesidades de corriente son distintas"),
      message: fixed("Se eligieron juntas especies que necesitan corriente baja y corriente alta. Deberían crearse en el acuario zonas de corriente tranquila y zonas de corriente fuerte."),
    },
    predation: {
      title: (p) => `Riesgo de depredación para ${str(p, "prey")}`,
      message: (p) => `Por la diferencia de tamaño adulto, puede no ser seguro que ${str(p, "predator")} comparta acuario con ${str(p, "prey")}.`,
    },
    speciesOnly: {
      title: (p) => `Se recomienda un acuario monoespecífico para ${str(p, "name")}`,
      message: fixed("Por su agresividad y su comportamiento alimentario especial, esta especie no se considera segura junto con otros animales."),
    },
    incompatibleGroup: {
      title: (p) => `Diferentes especies ${groupName(str(p, "group"))} juntas`,
      message: (p) =>
        `Según las fuentes, ${nameList(list(p, "fish"))} pelean entre sí; no se deben mantener diferentes especies ${groupName(str(p, "group"))} en el mismo acuario. Fuente: ${list(p, "sources").join(", ")}.`,
    },
    communityCaution: {
      title: (p) => `${str(p, "name")}: elige con cuidado a sus compañeros de acuario`,
      message: catalogNote,
    },
    smallFishPredation: {
      title: (p) => `${str(p, "prey")}: puede ser presa`,
      message: (p, f) =>
        str(p, "explicit") === "named"
          ? `La fuente menciona por su nombre a ${str(p, "prey")} entre los peces que ${str(p, "hunter")} puede comer. No mantengas estas dos especies en el mismo acuario.${sourceNote(p)}`
          : str(p, "explicit") === "size"
            ? `${str(p, "hunter")} puede comer peces pequeños; según la fuente, los peces de ${f.length(num(p, "maxPrey"))} o menos corren riesgo, y con su tamaño adulto ${str(p, "prey")} está dentro de ese límite. No mantengas estas dos especies en el mismo acuario.${sourceNote(p)}`
            : `${str(p, "hunter")} puede comer peces pequeños que le quepan en la boca; con su tamaño adulto, ${str(p, "prey")} corre este riesgo. Si conviven, ${str(p, "prey")} puede acabar siendo presa; es más seguro evitar esta combinación.${sourceNote(p)}`,
    },
    finNip: {
      title: (p) => `${str(p, "target")}: riesgo de mordisqueo de aletas`,
      message: (p) =>
        `${str(p, "nipper")} puede mordisquear aletas; no se recomienda que conviva con peces de aletas largas o de nado lento, como ${str(p, "target")}.${sourceNote(p)}`,
    },
    conspecificMales: {
      title: (p) => `${str(p, "name")}: los machos pelean`,
      message: (p, f) =>
        p.males !== undefined
          ? `Según la fuente, los machos de esta especie pelean entre sí; de los ${f.number(num(p, "count"))} individuos registrados, ${f.number(num(p, "males"))} se registraron como machos. Separa a los machos.${sourceNote(p)}`
          : `Según la fuente, los machos de esta especie pelean entre sí; si entre los ${f.number(num(p, "count"))} ${plural(num(p, "count"), "individuo registrado", "individuos registrados")} hay más de un macho, sepáralos.${sourceNote(p)}`,
    },
    conspecificAll: {
      title: (p) => `${str(p, "name")}: debe mantenerse en solitario`,
      message: (p) => `Según la fuente, esta especie es agresiva con individuos de su misma especie y, por lo general, debe mantenerse en solitario.${sourceNote(p)}`,
    },
    conspecificPair: {
      title: (p) => `${str(p, "name")}: solo una pareja compatible puede convivir`,
      message: (p) =>
        `Según la fuente, esta especie es agresiva con individuos de su misma especie; puede mantenerse en solitario o como una pareja compatible. Los 2 ejemplares registrados solo pueden convivir si forman una pareja compatible y ya emparejada; dos ejemplares reunidos al azar pueden pelear.${sourceNote(p)}`,
    },
    conspecificSmallGroup: {
      title: (p) => `${str(p, "name")}: pelea en grupos pequeños`,
      message: (p, f) =>
        `Según la fuente, esta especie es agresiva con individuos de su misma especie; puede mantenerse ${flag(p, "pairAccepted") ? "en solitario, como una pareja compatible " : "en solitario "}o en un grupo de al menos ${f.number(num(p, "groupFrom"))}. Los ${f.number(num(p, "count"))} individuos registrados quedan entre esas opciones; las peleas son frecuentes en grupos pequeños.${sourceNote(p)}`,
    },
    shrimpEaten: {
      title: fixed("Los camarones pueden ser comidos"),
      message: (p) =>
        `Según las fuentes, ${nameList(list(p, "eaters"))} ${plural(list(p, "eaters").length, "come", "comen")} camarones; ${nameList(list(p, "shrimp"))} y, sobre todo, sus crías están en riesgo. Fuente: ${list(p, "sources").join(", ")}.`,
    },
    snailEaten: {
      title: fixed("Los caracoles pueden ser comidos"),
      message: (p) => {
        const conditions = list(p, "noteConditions");
        const notes = list(p, "noteNames").map((name, index) => (conditions[index] ? ` ${name}: ${sentence(conditions[index])}` : "")).join("");
        return `Según las fuentes, ${nameList(list(p, "eaters"))} ${plural(list(p, "eaters").length, "come", "comen")} caracoles; ${nameList(list(p, "snails"))} ${plural(list(p, "snails").length, "puede", "pueden")} estar en riesgo.${notes} Fuente: ${list(p, "sources").join(", ")}.`;
      },
    },
    shrimpUnverified: {
      title: (p) => (flag(p, "conflict") ? `${list(p, "fish")[0]}: las fuentes se contradicen sobre los camarones` : "Compatibilidad con camarones sin confirmar"),
      message: (p) =>
        flag(p, "conflict")
          ? `Las fuentes se contradicen sobre la compatibilidad de ${list(p, "fish")[0]} con los camarones; no se pudo confirmar una convivencia segura. OATA recomienda no mantener camarones con peces en cuya boca puedan caber; las crías de ${nameList(list(p, "shrimp"))} y los camarones recién mudados están especialmente en riesgo.${sourceNote(p)}`
          : `No se encontró en las fuentes la indicación "seguro con camarones" para ${nameList(list(p, "fish"))}. OATA recomienda no mantener camarones con peces en cuya boca puedan caber; las crías de ${nameList(list(p, "shrimp"))} y los camarones recién mudados están especialmente en riesgo.`,
    },
    husbandryCaution: {
      title: (p) => `${str(p, "name")}: necesidades de cuidado especiales`,
      message: catalogNote,
    },
    tankLengthNote: {
      title: (p) => `${str(p, "name")}: datos limitados sobre la longitud del acuario`,
      message: catalogNote,
    },
    groupLow: {
      title: (p) => `${str(p, "name")}: tamaño de grupo bajo`,
      message: (p, f) => `Cantidad registrada: ${f.number(num(p, "count"))}; el catálogo recomienda al menos ${f.number(num(p, "min"))}.`,
    },
    spaceTotal: {
      title: fixed("Necesidad de espacio total elevada"),
      message: (p, f) =>
        `Según las fuentes, la suma de los volúmenes mínimos que necesitan ${nameList(list(p, "species"))} con las cantidades registradas es ${f.volume(num(p, "total"))}; el volumen neto del acuario es ${f.volume(num(p, "aquariumVolume"))}, menos de la mitad de esa suma. Aunque cada especie quepa por sí sola, juntas quedan apiñadas. Considera tener menos especies o individuos, o un acuario más grande.`,
    },
    spaceLimited: {
      title: (p) => `${str(p, "name")}: espacio al límite`,
      message: (p, f) => `${spaceReference(p, f)}${secondarySpaceNote(p)}`,
    },
    spaceNarrow: {
      title: (p) => `${str(p, "name")}: acuario estrecho para esta especie`,
      message: (p, f) =>
        `${spaceReference(p, f)} El ancho del acuario (${f.length(num(p, "width"))}) es menor que el doble del tamaño adulto del catálogo, ${f.length(num(p, "size"))}. AquaMind adapta esta recomendación de la regla de dimensiones de la Ordenanza de Protección de los Animales de Suiza (ancho 2× la longitud del cuerpo); la ordenanza usa la longitud del cuerpo sin la aleta caudal, mientras que AquaMind usa la longitud total en la mayoría de las especies. Es más adecuado un acuario de al menos ${f.length(num(p, "minWidth"))} de ancho.${secondarySpaceNote(p)}`,
    },
    spaceTooSmall: {
      title: (p) => `${str(p, "name")}: acuario demasiado pequeño`,
      message: (p, f) =>
        `${flag(p, "secondary") ? "Según varias fuentes de aficionados" : "Según las fuentes"}, ${str(p, "name")} necesita al menos ${f.volume(num(p, "volume"))} para ${num(p, "count") === 1 ? "el ejemplar registrado" : `los ${f.number(num(p, "count"))} ejemplares registrados`}; el volumen neto del acuario es de ${f.volume(num(p, "aquariumVolume"))}, menos de la mitad.${flag(p, "lengthShort") ? ` ${flag(p, "lengthSecondary") ? "Varias fuentes de aficionados" : "Las fuentes"} también piden un largo de al menos ${f.length(num(p, "length"))}; el acuario mide ${f.length(num(p, "tankLength"))} de largo.` : ""}${flag(p, "secondary") ? ` Esta especie necesita un acuario más grande.${secondarySpaceNote(p)}` : " Esta especie no debe mantenerse en este acuario."}`,
    },
    spaceSevere: {
      title: (p) => `${str(p, "name")}: el acuario es demasiado corto o poco profundo`,
      message: (p, f) =>
        `${spaceReference(p, f)} Además, el acuario está por debajo del límite de AquaMind adaptado de los límites de largo (3×) y de profundidad del agua (1× la longitud del cuerpo) de la regla de dimensiones de la Ordenanza de Protección de los Animales de Suiza. La ordenanza usa la longitud del cuerpo sin la aleta caudal; AquaMind aplica un criterio más estricto y usa el tamaño adulto del catálogo, ${f.length(num(p, "size"))} (longitud total en la mayoría de las especies): largo de al menos ${f.length(num(p, "minLength"))}, profundidad del agua de al menos ${f.length(num(p, "minDepth"))}.${secondarySpaceNote(p)}`,
    },
  },
  unevaluatedTitle: "Sin evaluar",
  unevaluatedIntro: "Este resultado no incluye lo siguiente; la evaluación se basa solo en lo que sabemos.",
  unevaluatedIntroNoLivestock: "Los registros de abajo no se tuvieron en cuenta.",
  unevaluated: {
    unknownAnimal: (p, f) => `${str(p, "name")} (${specimens(p, f)}) no está en el catálogo; no se tuvieron en cuenta sus necesidades ni su compatibilidad.`,
    unverifiedAnimal: (p, f) => `El registro del catálogo de ${str(p, "name")} (${specimens(p, f)}) aún no está verificado; no se tuvieron en cuenta sus necesidades ni su compatibilidad.`,
    behaviorUnknown: (p) =>
      flag(p, "conflict")
        ? `Las fuentes se contradicen sobre cómo se lleva ${str(p, "name")} con otros animales; no se pudo confirmar su compatibilidad.`
        : `Las fuentes no indican cómo se lleva ${str(p, "name")} con otros animales.`,
    unknownEquipment: (p) =>
      `${str(p, "name") ? `${str(p, "name")} (${deviceKind(str(p, "category"))})` : unnamedDevice(str(p, "category"))} no está en el catálogo; no se incluyó en el cálculo de ${deviceCalculation(str(p, "category"))}.`,
    equipmentNoCapacity: (p) =>
      `${str(p, "name") || unnamedDevice(str(p, "category"))}: faltan los datos de capacidad que necesita el cálculo; no se incluyó en el cálculo de ${deviceCalculation(str(p, "category"))}.${str(p, "note") ? ` ${sentence(str(p, "note"))}` : ""}`,
    noReading: fixed("No hay ninguna medición del agua; no se evaluaron la temperatura, el pH, el amoníaco, el nitrito ni el nitrato."),
  },
};
