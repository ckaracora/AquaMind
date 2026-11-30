export type AquariumType = "freshwater" | "saltwater" | "brackish";

export interface WaterParameters {
  id: string;
  aquariumId: string;
  measuredAt: string;
  temperature?: number;
  ph?: number;
  gh?: number;
  kh?: number;
  tds?: number;
  ammonia?: number;
  nitrite?: number;
  nitrate?: number;
  phosphate?: number;
  iron?: number;
  /** Kalsiyum (mg/L); yalnız omurgasızlı tuzlu su akvaryumunda girilir, bilgidir (motor 1.22.0, karar 0048). */
  calcium?: number;
  /** Magnezyum (mg/L); yalnız omurgasızlı tuzlu su akvaryumunda girilir, bilgidir (motor 1.22.0, karar 0048). */
  magnesium?: number;
  specificGravity?: number;
}

export type MaintenanceType =
  | "water_change" | "glass_cleaning" | "filter_cleaning"
  | "filter_media_change" | "trimming" | "fertilizing"
  | "co2_refill" | "medication" | "note";

export interface MaintenanceTask {
  id: string;
  aquariumId: string;
  type: MaintenanceType;
  title: string;
  dueAt: string;
  completedAt?: string;
  recurrenceDays?: number;
  amountLiters?: number;
  amountPercent?: number;
  notes?: string;
}

export interface Aquarium {
  id: string;
  name: string;
  type: AquariumType;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  netVolumeLiters: number;
  setupDate: string;
  description?: string;
  imageUrl?: string;
}

export interface Livestock {
  id: string;
  aquariumId: string;
  commonName: string;
  scientificName?: string;
  category: "fish" | "shrimp" | "snail" | "other";
  quantity: number;
  gender?: "male" | "female" | "mixed" | "unknown";
  addedAt: string;
  notes?: string;
  imageUrl?: string;
  catalogId?: string;
}

export interface Plant {
  id: string;
  aquariumId: string;
  name: string;
  scientificName?: string;
  quantity: number;
  position?: string;
  addedAt: string;
  notes?: string;
  imageUrl?: string;
  /** Bitki kataloğundaki kayıt (src/data/catalog-plants.ts); elle eklenen ve eski kayıtlarda yok. */
  catalogId?: string;
}

export interface Equipment {
  id: string;
  aquariumId: string;
  category: "filter" | "lighting" | "heater" | "co2" | "uv" | "air_pump" | "dosing_pump" | "other";
  brand?: string;
  model?: string;
  installedAt: string;
  specifications?: string;
  notes?: string;
  catalogId?: string;
  /**
   * Kullanıcının cihaz etiketinden girdiği debi (L/saat); filtre ve hava motoru için.
   * Yalnızca katalogda doğrulanmış kapasite verisi yoksa hesaba katılır
   * (docs/DECISIONS/0017-elle-girilen-ekipman-degerleri.md).
   */
  userRatedFlowLph?: number;
  /** Kullanıcının cihaz etiketinden girdiği güç (W); ısıtıcı için. Aynı kuralla kullanılır. */
  userPowerW?: number;
  /**
   * Kullanıcının beyanı: cihaz harici bir termostata bağlı. Yalnız üreticisi sabit sıcaklık kontrolü olmadığını yazan ısıtıcıda etkilidir
   * (docs/DECISIONS/0051-harici-termostata-bagli-secenegi.md); doğrulanmış bilgi değildir. İşaretsiz kayıtta alan bulunmaz.
   */
  externalThermostatConnected?: boolean;
}
