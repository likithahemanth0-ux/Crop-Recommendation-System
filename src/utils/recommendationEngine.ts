import { CROP_DATABASE } from '../data/crops';
import { SEASON_SHORT, SOIL_LABELS, WATER_LABELS } from '../data/translations';
import {
  BilingualText,
  CropRecommendationResult,
  CropRecord,
  FactorScore,
  RecommendationInput,
  RecommendationWarning,
  WaterLevel,
} from '../types';

/**
 * Documented Rule-Based Crop Suitability Algorithm
 * ------------------------------------------------
 * Total Score: 100 points (deterministic, no random elements)
 *   - Soil Type Match        : 25 pts (exact primary=25, secondary=14, mismatch=0)
 *   - Soil pH Match          : 20 pts (within range=20, linear decay to 0 at 1.6 pH outside)
 *   - Temperature Match      : 20 pts (within range=20, linear decay to 0 at 10°C outside)
 *   - Rainfall / Effective   : 15 pts (irrigation provides partial compensation when rainfall is low)
 *   - Season Match           : 15 pts (primary=15, secondary=8, mismatch=0)
 *   - Water Availability     :  5 pts (sufficient=5, slight deficit=2, severe deficit=0)
 */

const WATER_RANK: Record<WaterLevel, number> = {
  Low: 1,
  Medium: 2,
  High: 3,
};

function clampScore(value: number, max: number): number {
  return Math.max(0, Math.min(max, Math.round(value)));
}

function tierFromScore(score: number): 'high' | 'moderate' | 'marginal' | 'unsuitable' {
  if (score >= 78) return 'high';
  if (score >= 58) return 'moderate';
  if (score >= 40) return 'marginal';
  return 'unsuitable';
}

function scoreSoil(crop: CropRecord, input: RecommendationInput): FactorScore {
  const soilEn = SOIL_LABELS[input.soilType].en;
  const soilKn = SOIL_LABELS[input.soilType].kn;

  if (crop.primarySoils.includes(input.soilType)) {
    return {
      score: 25,
      maxScore: 25,
      status: 'optimal',
      note: {
        en: `${soilEn} is an ideal primary soil for ${crop.name.en}.`,
        kn: `${crop.name.kn} ಬೆಳೆಗೆ ${soilKn} ಅತ್ಯುತ್ತಮ ಪ್ರಾಥಮಿಕ ಮಣ್ಣಾಗಿದೆ.`,
      },
    };
  }
  if (crop.secondarySoils.includes(input.soilType)) {
    return {
      score: 14,
      maxScore: 25,
      status: 'moderate',
      note: {
        en: `${soilEn} is moderately compatible with organic matter and drainage care.`,
        kn: `ಸಾವಯವ ಗೊಬ್ಬರ ಮತ್ತು ಬಸಿಗಾಲುವೆ ನಿರ್ವಹಣೆಯೊಂದಿಗೆ ${soilKn} ಮಧ್ಯಮವಾಗಿ ಸೂಕ್ತವಾಗಿದೆ.`,
      },
    };
  }
  return {
    score: 0,
    maxScore: 25,
    status: 'unsuitable',
    note: {
      en: `${soilEn} is not preferred; ideal soils are ${crop.primarySoils.join(', ')}.`,
      kn: `${soilKn} ಸೂಕ್ತವಲ್ಲ; ಉತ್ತಮ ಮಣ್ಣು: ${crop.primarySoils.map((s) => SOIL_LABELS[s].kn).join(', ')}.`,
    },
  };
}

function scorePh(crop: CropRecord, ph: number): FactorScore {
  if (ph >= crop.phMin && ph <= crop.phMax) {
    return {
      score: 20,
      maxScore: 20,
      status: 'optimal',
      note: {
        en: `Soil pH ${ph.toFixed(1)} is inside the optimal range (${crop.phMin}–${crop.phMax}).`,
        kn: `ಮಣ್ಣಿನ ಪಿಎಚ್ ${ph.toFixed(1)} ಸೂಕ್ತ ಶ್ರೇಣಿಯೊಳಗಿದೆ (${crop.phMin}–${crop.phMax}).`,
      },
    };
  }
  const distance = ph < crop.phMin ? crop.phMin - ph : ph - crop.phMax;
  const raw = 20 * (1 - distance / 1.6);
  const score = clampScore(raw, 20);
  const isAcidic = ph < crop.phMin;

  return {
    score,
    maxScore: 20,
    status: score >= 12 ? 'moderate' : score >= 5 ? 'marginal' : 'unsuitable',
    note: {
      en: isAcidic
        ? `Soil pH ${ph.toFixed(1)} is slightly acidic for this crop (ideal ${crop.phMin}–${crop.phMax}); agricultural lime may help after lab testing.`
        : `Soil pH ${ph.toFixed(1)} is alkaline for this crop (ideal ${crop.phMin}–${crop.phMax}); organic matter or gypsum advice from KVK is recommended.`,
      kn: isAcidic
        ? `ಮಣ್ಣಿನ ಪಿಎಚ್ ${ph.toFixed(1)} ಸ್ವಲ್ಪ ಹುಳಿಯಾಗಿದೆ (ಸೂಕ್ತ ${crop.phMin}–${crop.phMax}); ಮಣ್ಣು ಪರೀಕ್ಷೆ ನಂತರ ಸುಣ್ಣ ಬಳಕೆಯ ಬಗ್ಗೆ ಸಲಹೆ ಪಡೆಯಿರಿ.`
        : `ಮಣ್ಣಿನ ಪಿಎಚ್ ${ph.toFixed(1)} ಕ್ಷಾರೀಯವಾಗಿದೆ (ಸೂಕ್ತ ${crop.phMin}–${crop.phMax}); ಸಾವಯವ ಗೊಬ್ಬರ ಅಥವಾ ಜಿಪ್ಸಮ್ ಬಗ್ಗೆ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ.`,
    },
  };
}

function scoreTemperature(crop: CropRecord, temp: number): FactorScore {
  if (temp >= crop.tempMin && temp <= crop.tempMax) {
    return {
      score: 20,
      maxScore: 20,
      status: 'optimal',
      note: {
        en: `${temp}°C falls inside the optimal temperature range (${crop.tempMin}–${crop.tempMax}°C).`,
        kn: `${temp}°C ಉಷ್ಣಾಂಶವು ಸೂಕ್ತ ಶ್ರೇಣಿಯೊಳಗಿದೆ (${crop.tempMin}–${crop.tempMax}°C).`,
      },
    };
  }
  const distance = temp < crop.tempMin ? crop.tempMin - temp : temp - crop.tempMax;
  const raw = 20 * (1 - distance / 10);
  const score = clampScore(raw, 20);
  const isCool = temp < crop.tempMin;

  return {
    score,
    maxScore: 20,
    status: score >= 12 ? 'moderate' : score >= 5 ? 'marginal' : 'unsuitable',
    note: {
      en: isCool
        ? `${temp}°C is cooler than preferred (${crop.tempMin}–${crop.tempMax}°C).`
        : `${temp}°C is warmer than preferred (${crop.tempMin}–${crop.tempMax}°C), which can cause heat stress.`,
      kn: isCool
        ? `${temp}°C ಉಷ್ಣಾಂಶವು ಅಗತ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ ಇದೆ (${crop.tempMin}–${crop.tempMax}°C).`
        : `${temp}°C ಉಷ್ಣಾಂಶವು ಅಗತ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು ಇದೆ (${crop.tempMin}–${crop.tempMax}°C).`,
    },
  };
}

function scoreRainfall(crop: CropRecord, input: RecommendationInput): FactorScore {
  const { rainfall, irrigation, waterAvailability } = input;
  // Irrigation provides supplementary water capacity when rainfall is below minimum
  let effectiveRain = rainfall;
  if (irrigation === 'irrigated' && rainfall < crop.rainfallMin) {
    const bonus = waterAvailability === 'High' ? 600 : waterAvailability === 'Medium' ? 350 : 120;
    effectiveRain = Math.min(crop.rainfallMax, rainfall + bonus);
  }

  if (effectiveRain >= crop.rainfallMin && effectiveRain <= crop.rainfallMax) {
    const usedIrrigation = irrigation === 'irrigated' && rainfall < crop.rainfallMin;
    return {
      score: usedIrrigation ? 13 : 15,
      maxScore: 15,
      status: usedIrrigation ? 'moderate' : 'optimal',
      note: {
        en: usedIrrigation
          ? `Rainfall (${rainfall} mm) is below range (${crop.rainfallMin}–${crop.rainfallMax} mm), but available irrigation can offset the gap.`
          : `Rainfall (${rainfall} mm) fits well within ${crop.rainfallMin}–${crop.rainfallMax} mm.`,
        kn: usedIrrigation
          ? `ಮಳೆ (${rainfall} ಮಿಮೀ) ಕಡಿಮೆ ಇದ್ದರೂ ನೀರಾವರಿ ಸೌಲಭ್ಯದಿಂದ ಬೆಳೆ ಬೆಳೆಯಬಹುದು (ಅಗತ್ಯ ${crop.rainfallMin}–${crop.rainfallMax} ಮಿಮೀ).`
          : `ಮಳೆ ಪ್ರಮಾಣ (${rainfall} ಮಿಮೀ) ಸೂಕ್ತ ಶ್ರೇಣಿಯಲ್ಲಿದೆ (${crop.rainfallMin}–${crop.rainfallMax} ಮಿಮೀ).`,
      },
    };
  }

  const isLow = effectiveRain < crop.rainfallMin;
  const distance = isLow ? crop.rainfallMin - effectiveRain : effectiveRain - crop.rainfallMax;
  const span = isLow ? Math.max(400, crop.rainfallMin * 0.7) : Math.max(600, crop.rainfallMax * 0.6);
  const raw = 15 * (1 - distance / span);
  const score = clampScore(raw, 15);

  return {
    score,
    maxScore: 15,
    status: score >= 10 ? 'moderate' : score >= 5 ? 'marginal' : 'unsuitable',
    note: {
      en: isLow
        ? `Rainfall (${rainfall} mm) is low for this crop (${crop.rainfallMin}–${crop.rainfallMax} mm needed).`
        : `Rainfall (${rainfall} mm) exceeds ideal range (${crop.rainfallMin}–${crop.rainfallMax} mm); drainage is essential.`,
      kn: isLow
        ? `ಮಳೆ ಪ್ರಮಾಣ (${rainfall} ಮಿಮೀ) ಈ ಬೆಳೆಗೆ ಕಡಿಮೆ (${crop.rainfallMin}–${crop.rainfallMax} ಮಿಮೀ ಅಗತ್ಯ).`
        : `ಮಳೆ ಪ್ರಮಾಣ (${rainfall} ಮಿಮೀ) ಹೆಚ್ಚಾಗಿದೆ (${crop.rainfallMin}–${crop.rainfallMax} ಮಿಮೀ); ಬಸಿಗಾಲುವೆ ಅಗತ್ಯ.`,
    },
  };
}

function scoreSeason(crop: CropRecord, input: RecommendationInput): FactorScore {
  const sEn = SEASON_SHORT[input.season].en;
  const sKn = SEASON_SHORT[input.season].kn;

  if (crop.seasons.includes(input.season)) {
    return {
      score: 15,
      maxScore: 15,
      status: 'optimal',
      note: {
        en: `${sEn} is a primary recommended growing season.`,
        kn: `${sKn} ಈ ಬೆಳೆಗೆ ಪ್ರಮುಖ ಸೂಕ್ತ ಋತುವಾಗಿದೆ.`,
      },
    };
  }
  if (crop.secondarySeasons.includes(input.season)) {
    return {
      score: 8,
      maxScore: 15,
      status: 'moderate',
      note: {
        en: `${sEn} is a secondary season; assured irrigation and proper variety selection are advised.`,
        kn: `${sKn} ಪರ್ಯಾಯ ಋತುವಾಗಿದೆ; ನೀರಾವರಿ ಮತ್ತು ಸೂಕ್ತ ತಳಿ ಆಯ್ಕೆ ಅಗತ್ಯ.`,
      },
    };
  }
  return {
    score: 0,
    maxScore: 15,
    status: 'unsuitable',
    note: {
      en: `Not typically sown in ${sEn}; primary seasons: ${crop.seasons.join(', ')}.`,
      kn: `${sKn} ಋತುವಿನಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ ಬಿತ್ತನೆ ಮಾಡಲಾಗುವುದಿಲ್ಲ; ಸೂಕ್ತ ಋತು: ${crop.seasons.map((s) => SEASON_SHORT[s].kn).join(', ')}.`,
    },
  };
}

function scoreWater(crop: CropRecord, input: RecommendationInput): FactorScore {
  const availRank = WATER_RANK[input.waterAvailability] + (input.irrigation === 'irrigated' && input.waterAvailability === 'Low' ? 0.5 : 0);
  const needRank = WATER_RANK[crop.waterRequirement];
  const needEn = WATER_LABELS[crop.waterRequirement].en;
  const needKn = WATER_LABELS[crop.waterRequirement].kn;

  if (availRank >= needRank) {
    return {
      score: 5,
      maxScore: 5,
      status: 'optimal',
      note: {
        en: `Water supply satisfies ${needEn.toLowerCase()} water requirement.`,
        kn: `ಲಭ್ಯವಿರುವ ನೀರು ${needKn} ನೀರಿನ ಅಗತ್ಯಕ್ಕೆ ಸಾಕಾಗುತ್ತದೆ.`,
      },
    };
  }
  if (needRank - availRank <= 1) {
    return {
      score: 2,
      maxScore: 5,
      status: 'marginal',
      note: {
        en: `Tight water supply for a ${needEn.toLowerCase()} water-demand crop.`,
        kn: `${needKn} ನೀರು ಬಯಸುವ ಈ ಬೆಳೆಗೆ ನೀರಿನ ಲಭ್ಯತೆ ಸ್ವಲ್ಪ ಕಡಿಮೆಯಾಗಿದೆ.`,
      },
    };
  }
  return {
    score: 0,
    maxScore: 5,
    status: 'unsuitable',
    note: {
      en: `Insufficient water supply; this crop requires ${needEn.toLowerCase()} water.`,
      kn: `ನೀರಿನ ಲಭ್ಯತೆ ಸಾಕಷ್ಟಿಲ್ಲ; ಈ ಬೆಳೆಗೆ ${needKn} ನೀರು ಬೇಕಾಗುತ್ತದೆ.`,
    },
  };
}

export function generateRecommendations(input: RecommendationInput): {
  results: CropRecommendationResult[];
  warnings: RecommendationWarning[];
  overallSuitability: 'good' | 'moderate' | 'low';
} {
  const warnings: RecommendationWarning[] = [];

  // Input-level agronomic boundary warnings
  if (input.ph < 4.8) {
    warnings.push({
      severity: 'warning',
      message: {
        en: `Strongly acidic soil detected (pH ${input.ph.toFixed(1)}). Most field crops face nutrient lock-up below pH 5.0; test soil and consult KVK regarding lime amendment.`,
        kn: `ಮಣ್ಣು ಹೆಚ್ಚು ಹುಳಿಯಾಗಿದೆ (ಪಿಎಚ್ ${input.ph.toFixed(1)}). 5.0 ಕ್ಕಿಂತ ಕಡಿಮೆ ಪಿಎಚ್ ಇದ್ದರೆ ಪೋಷಕಾಂಶಗಳ ಹೀರಿಕೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ. ಮಣ್ಣು ಪರೀಕ್ಷಿಸಿ ಸುಣ್ಣ ಬಳಕೆ ಬಗ್ಗೆ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರದ ಸಲಹೆ ಪಡೆಯಿರಿ.`,
      },
    });
  } else if (input.ph > 8.6) {
    warnings.push({
      severity: 'warning',
      message: {
        en: `Strongly alkaline soil detected (pH ${input.ph.toFixed(1)}). High alkalinity limits micronutrient availability; gypsum or organic reclamation is often needed.`,
        kn: `ಮಣ್ಣು ಹೆಚ್ಚು ಕ್ಷಾರೀಯವಾಗಿದೆ (ಪಿಎಚ್ ${input.ph.toFixed(1)}). ಇದರಿಂದ ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳು ಲಭ್ಯವಾಗುವುದಿಲ್ಲ. ಜಿಪ್ಸಮ್ ಅಥವಾ ಸಾವಯವ ಸುಧಾರಣೆ ಕುರಿತು ಪರೀಕ್ಷಿಸಿ.`,
      },
    });
  }

  if (input.temperature > 42) {
    warnings.push({
      severity: 'warning',
      message: {
        en: `Extreme heat (${input.temperature}°C). High temperatures severely stress flowering and fruit set across most crops.`,
        kn: `ಅತಿ ಹೆಚ್ಚಿನ ಉಷ್ಣಾಂಶ (${input.temperature}°C). ಇದು ಹೂವು ಮತ್ತು ಕಾಯಿ ಕಟ್ಟುವಿಕೆಯ ಮೇಲೆ ತೀವ್ರ ದುಷ್ಪರಿಣಾಮ ಬೀರುತ್ತದೆ.`,
      },
    });
  } else if (input.temperature < 12) {
    warnings.push({
      severity: 'caution',
      message: {
        en: `Cool temperature (${input.temperature}°C) limits most warm-season tropical crops; only cool-season Rabi crops fit well.`,
        kn: `ಕಡಿಮೆ ಉಷ್ಣಾಂಶ (${input.temperature}°C) ಹೆಚ್ಚಿನ ಬೆಚ್ಚಗಿನ ಬೆಳೆಗಳಿಗೆ ಸೂಕ್ತವಲ್ಲ; ಚಳಿಗಾಲದ ರಬಿ ಬೆಳೆಗಳನ್ನು ಮಾತ್ರ ಪರಿಗಣಿಸಿ.`,
      },
    });
  }

  if (input.rainfall < 250 && input.irrigation === 'rainfed') {
    warnings.push({
      severity: 'warning',
      message: {
        en: `Very low rainfall (${input.rainfall} mm) with no irrigation poses a high drought risk for rainfed cultivation.`,
        kn: `ನೀರಾವರಿ ಇಲ್ಲದೆ ಅತಿ ಕಡಿಮೆ ಮಳೆ (${input.rainfall} ಮಿಮೀ) ಇರುವುದರಿಂದ ಮಳೆಯಾಶ್ರಿತ ಬೆಳೆಗಳಿಗೆ ಬರದ ಅಪಾಯ ಹೆಚ್ಚು.`,
      },
    });
  } else if (input.rainfall > 2400) {
    warnings.push({
      severity: 'caution',
      message: {
        en: `Very high rainfall (${input.rainfall} mm). Raised beds and effective drainage are important to prevent root rot and nutrient leaching.`,
        kn: `ಅತಿ ಹೆಚ್ಚಿನ ಮಳೆ (${input.rainfall} ಮಿಮೀ). ಬೇರು ಕೊಳೆ ರೋಗ ತಡೆಯಲು ಏರುಮಡಿ ಮತ್ತು ಬಸಿಗಾಲುವೆ ನಿರ್ಮಿಸಿ.`,
      },
    });
  }

  const results: CropRecommendationResult[] = CROP_DATABASE.map((crop) => {
    const soil = scoreSoil(crop, input);
    const ph = scorePh(crop, input.ph);
    const temperature = scoreTemperature(crop, input.temperature);
    const rainfall = scoreRainfall(crop, input);
    const season = scoreSeason(crop, input);
    const water = scoreWater(crop, input);

    const totalScore = Math.min(
      100,
      soil.score + ph.score + temperature.score + rainfall.score + season.score + water.score,
    );

    const reasons: BilingualText[] = [];
    const cautions: BilingualText[] = [];

    [soil, ph, temperature, rainfall, season, water].forEach((f) => {
      if (f.status === 'optimal') {
        reasons.push(f.note);
      } else if (f.status === 'moderate') {
        reasons.push(f.note);
      } else {
        cautions.push(f.note);
      }
    });

    return {
      cropId: crop.id,
      cropName: crop.name,
      scientificName: crop.scientificName,
      totalScore,
      suitabilityTier: tierFromScore(totalScore),
      factors: { soil, ph, temperature, rainfall, season, water },
      reasons,
      cautions,
    };
  }).sort((a, b) => b.totalScore - a.totalScore);

  const topScore = results[0]?.totalScore ?? 0;
  let overallSuitability: 'good' | 'moderate' | 'low' = 'good';

  if (topScore < 55) {
    overallSuitability = 'low';
    warnings.push({
      severity: 'warning',
      message: {
        en: 'Conditions appear unsuitable or marginal for all 15 reference crops (highest score below 55). Verify your entered values or consult your district agriculture officer for specialized crops.',
        kn: 'ನೀವು ನೀಡಿದ ಪರಿಸ್ಥಿತಿಗಳು ಎಲ್ಲಾ 15 ಬೆಳೆಗಳಿಗೂ ಕಡಿಮೆ ಸೂಕ್ತವಾಗಿವೆ (ಅಗ್ರ ಅಂಕ 55 ಕ್ಕಿಂತ ಕಡಿಮೆ). ದಯವಿಟ್ಟು ಮೌಲ್ಯಗಳನ್ನು ಮರುಪರಿಶೀಲಿಸಿ ಅಥವಾ ಸ್ಥಳೀಯ ಕೃಷಿ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      },
    });
  } else if (topScore < 72) {
    overallSuitability = 'moderate';
    warnings.push({
      severity: 'info',
      message: {
        en: 'Only moderately suitable crops matched these conditions. Pay attention to soil pH, drainage, and irrigation notes for each crop.',
        kn: 'ಈ ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಮಧ್ಯಮವಾಗಿ ಸೂಕ್ತವಾದ ಬೆಳೆಗಳು ಮಾತ್ರ ಲಭ್ಯವಿವೆ. ಪ್ರತಿ ಬೆಳೆಯ ಪಿಎಚ್ ಮತ್ತು ನೀರಾವರಿ ಸಲಹೆಗಳನ್ನು ಗಮನಿಸಿ.',
      },
    });
  }

  return { results, warnings, overallSuitability };
}
