export type Language = 'en' | 'kn';

export type SoilType = 'Red' | 'Black' | 'Alluvial' | 'Sandy' | 'Clay' | 'Loamy';

export type Season = 'Kharif' | 'Rabi' | 'Zaid';

export type WaterLevel = 'Low' | 'Medium' | 'High';

export type IrrigationStatus = 'irrigated' | 'rainfed';

export type AppView =
  | 'home'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'recommend'
  | 'crops'
  | 'history'
  | 'report'
  | 'profile'
  | 'firebase-guide';

export interface BilingualText {
  en: string;
  kn: string;
}

export interface CropRecord {
  id: string;
  name: BilingualText;
  scientificName: string;
  category: 'cereal' | 'millet' | 'pulse' | 'oilseed' | 'cash' | 'spice' | 'vegetable';
  imageUrl?: string;
  svgTheme:
    | 'jowar'
    | 'bajra'
    | 'wheat'
    | 'groundnut'
    | 'soybean'
    | 'turmeric'
    | 'sunflower'
    | 'tomato'
    | 'onion'
    | 'pulses';
  primarySoils: SoilType[];
  secondarySoils: SoilType[];
  phMin: number;
  phMax: number;
  tempMin: number;
  tempMax: number;
  rainfallMin: number;
  rainfallMax: number;
  waterRequirement: WaterLevel;
  seasons: Season[];
  secondarySeasons: Season[];
  durationDays: string;
  majorDistricts: BilingualText;
  cultivationSummary: BilingualText;
  soilTip: BilingualText;
  waterTip: BilingualText;
  referenceNote: BilingualText;
  isSampleVerifiedNote: boolean;
}

export interface FarmerProfile {
  id: string;
  name: string;
  email: string;
  district: string;
  state: string;
  language: Language;
  createdAt: string;
  updatedAt: string;
}

export interface StoredAccount {
  profile: FarmerProfile;
  passwordSalt: string;
  passwordHash: string;
}

export interface RecommendationInput {
  soilType: SoilType;
  ph: number;
  temperature: number;
  rainfall: number;
  season: Season;
  waterAvailability: WaterLevel;
  state: string;
  district: string;
  irrigation: IrrigationStatus;
}

export interface FactorScore {
  score: number;
  maxScore: number;
  status: 'optimal' | 'moderate' | 'marginal' | 'unsuitable';
  note: BilingualText;
}

export interface CropRecommendationResult {
  cropId: string;
  cropName: BilingualText;
  scientificName: string;
  totalScore: number; // 0 to 100
  suitabilityTier: 'high' | 'moderate' | 'marginal' | 'unsuitable';
  factors: {
    soil: FactorScore;
    ph: FactorScore;
    temperature: FactorScore;
    rainfall: FactorScore;
    season: FactorScore;
    water: FactorScore;
  };
  reasons: BilingualText[];
  cautions: BilingualText[];
}

export interface RecommendationWarning {
  severity: 'warning' | 'caution' | 'info';
  message: BilingualText;
}

export interface RecommendationRecord {
  id: string;
  farmerId: string;
  farmerName: string;
  district: string;
  state: string;
  createdAt: string; // ISO date string
  input: RecommendationInput;
  results: CropRecommendationResult[];
  warnings: RecommendationWarning[];
  overallSuitability: 'good' | 'moderate' | 'low';
}
