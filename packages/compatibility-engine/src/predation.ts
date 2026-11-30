// Avcılık kurallarının sabitleri. Motor (index.ts) ve benzer tür listesi (src/lib/similar-species.ts) aynı değeri okur; liste motorun tamamını
// yüklemez (`@aquamind/compatibility-engine/predation`).
// Kural seti 1.4.0 (docs/DECISIONS/0010-davranis-uyarilari.md).
/** Av, avcının yetişkin boyunun bu oranı veya altındaysa avlanabilir (asıl ve fırsatçı avcılar için aynı). */
export const PREY_SIZE_RATIO=.4;
/**
 * Cüce karides: yetişkin boyu bu değer veya altındaki karidesler (OATA: cüce karidesler yaklaşık 3 cm). 1.16.0'dan beri (karar 0041) yalnız iki yerde
 * kullanılır: kaynağı riski küçük karidesle sınırlayan "karides yer" kaydı (`smallShrimpOnly`) ve "karides uyumu doğrulanmadı" uyarısı.
 */
export const DWARF_SHRIMP_MAX_CM=4;
