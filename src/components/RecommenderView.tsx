import { FormEvent, useState } from 'react';
import { AlertTriangle, CheckCircle2, FileText, Info, RotateCcw } from 'lucide-react';
import { getCropById } from '../data/crops';
import { INDIAN_STATES, KARNATAKA_DISTRICTS } from '../data/locations';
import { SEASON_LABELS, SOIL_LABELS, UI_TEXT, WATER_LABELS } from '../data/translations';
import {
  FarmerProfile,
  IrrigationStatus,
  Language,
  RecommendationInput,
  RecommendationRecord,
  Season,
  SoilType,
  WaterLevel,
} from '../types';
import { generateRecommendations } from '../utils/recommendationEngine';
import { CropVisual } from './CropVisual';

interface RecommenderViewProps {
  farmer: FarmerProfile | null;
  language: Language;
  onSaveRecord: (record: RecommendationRecord) => void;
  onOpenReport: (record: RecommendationRecord) => void;
  onRequestLogin: () => void;
}

const SOIL_TYPES: SoilType[] = ['Red', 'Black', 'Alluvial', 'Sandy', 'Clay', 'Loamy'];
const SEASONS: Season[] = ['Kharif', 'Rabi', 'Zaid'];
const WATER_LEVELS: WaterLevel[] = ['Low', 'Medium', 'High'];

function getTierLabel(tier: 'high' | 'moderate' | 'marginal' | 'unsuitable', lang: Language) {
  if (tier === 'high') return { text: UI_TEXT.recommender.tierHigh[lang], color: 'text-[#14532D]' };
  if (tier === 'moderate') return { text: UI_TEXT.recommender.tierModerate[lang], color: 'text-[#1F6F43]' };
  if (tier === 'marginal') return { text: UI_TEXT.recommender.tierMarginal[lang], color: 'text-[#9A5B0A]' };
  return { text: UI_TEXT.recommender.tierUnsuitable[lang], color: 'text-[#992C21]' };
}

function getBarColor(tier: 'high' | 'moderate' | 'marginal' | 'unsuitable') {
  if (tier === 'high') return 'bg-[#166534]';
  if (tier === 'moderate') return 'bg-[#2E8555]';
  if (tier === 'marginal') return 'bg-[#C47E19]';
  return 'bg-[#B93A2E]';
}

export function RecommenderView({
  farmer,
  language,
  onSaveRecord,
  onOpenReport,
  onRequestLogin,
}: RecommenderViewProps) {
  const [soilType, setSoilType] = useState<SoilType>('Red');
  const [ph, setPh] = useState<string>('6.5');
  const [temperature, setTemperature] = useState<string>('27');
  const [rainfall, setRainfall] = useState<string>('750');
  const [season, setSeason] = useState<Season>('Kharif');
  const [waterAvailability, setWaterAvailability] = useState<WaterLevel>('Medium');
  const [stateVal, setStateVal] = useState<string>(farmer?.state ?? 'Karnataka');
  const [district, setDistrict] = useState<string>(farmer?.district ?? 'Mandya');
  const [irrigation, setIrrigation] = useState<IrrigationStatus>('irrigated');

  const [errors, setErrors] = useState<string[]>([]);
  const [activeRecord, setActiveRecord] = useState<RecommendationRecord | null>(null);
  const [showAll, setShowAll] = useState(false);

  function handleReset() {
    setSoilType('Red');
    setPh('6.5');
    setTemperature('27');
    setRainfall('750');
    setSeason('Kharif');
    setWaterAvailability('Medium');
    setStateVal(farmer?.state ?? 'Karnataka');
    setDistrict(farmer?.district ?? 'Mandya');
    setIrrigation('irrigated');
    setErrors([]);
    setActiveRecord(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: string[] = [];

    const phNum = Number(ph);
    const tempNum = Number(temperature);
    const rainNum = Number(rainfall);

    if (Number.isNaN(phNum) || phNum < 3.5 || phNum > 10.0) {
      nextErrors.push(UI_TEXT.recommender.validationPh[language]);
    }
    if (Number.isNaN(tempNum) || tempNum < 0 || tempNum > 55) {
      nextErrors.push(UI_TEXT.recommender.validationTemp[language]);
    }
    if (Number.isNaN(rainNum) || rainNum < 0 || rainNum > 5000) {
      nextErrors.push(UI_TEXT.recommender.validationRain[language]);
    }

    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors([]);

    const input: RecommendationInput = {
      soilType,
      ph: Math.round(phNum * 10) / 10,
      temperature: Math.round(tempNum * 10) / 10,
      rainfall: Math.round(rainNum),
      season,
      waterAvailability,
      state: stateVal,
      district: district.trim() || 'Mandya',
      irrigation,
    };

    const output = generateRecommendations(input);
    const record: RecommendationRecord = {
      id: `REC-${Date.now().toString(36).toUpperCase()}`,
      farmerId: farmer?.id ?? 'guest',
      farmerName: farmer?.name ?? (language === 'en' ? 'Guest Farmer' : 'ಅತಿಥಿ ರೈತರು'),
      district: input.district,
      state: input.state,
      createdAt: new Date().toISOString(),
      input,
      results: output.results,
      warnings: output.warnings,
      overallSuitability: output.overallSuitability,
    };

    setActiveRecord(record);
    setShowAll(false);

    if (farmer) {
      onSaveRecord(record);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const displayedResults = activeRecord
    ? showAll
      ? activeRecord.results
      : activeRecord.results.slice(0, 6)
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#143D25] sm:text-3xl">
          {UI_TEXT.recommender.title[language]}
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm text-[#4B5D52]">
          {UI_TEXT.recommender.subtitle[language]}
        </p>
        <p className="mt-2 text-xs text-[#5C6F62]">
          {UI_TEXT.recommender.weightsCaption[language]}
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[#DDE2DA] bg-white p-6 sm:p-8 space-y-6"
      >
        {errors.length > 0 && (
          <div
            role="alert"
            className="rounded-md border border-[#E6B8B3] bg-[#FDF3F2] px-4 py-3 text-sm text-[#8F281E]"
          >
            <p className="font-semibold">{UI_TEXT.recommender.validationErrorTitle[language]}</p>
            <ul className="mt-1 list-disc pl-5 text-xs space-y-0.5">
              {errors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Column 1: Soil & Location */}
          <div className="space-y-4">
            <h2 className="border-b border-[#ECEFE9] pb-2 text-sm font-semibold text-[#143D25]">
              {UI_TEXT.recommender.formSectionField[language]}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="rec-soil" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.recommender.soilType[language]}
                </label>
                <select
                  id="rec-soil"
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value as SoilType)}
                  className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                >
                  {SOIL_TYPES.map((s) => (
                    <option key={s} value={s}>
                      {SOIL_LABELS[s][language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="rec-ph" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.recommender.soilPh[language]}
                </label>
                <input
                  id="rec-ph"
                  type="number"
                  step="0.1"
                  min="3.5"
                  max="10.0"
                  required
                  value={ph}
                  onChange={(e) => setPh(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                />
              </div>

              <div>
                <label htmlFor="rec-state" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.recommender.state[language]}
                </label>
                <select
                  id="rec-state"
                  value={stateVal}
                  onChange={(e) => setStateVal(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st.value} value={st.value}>
                      {st.label[language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="rec-district" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.recommender.district[language]}
                </label>
                {stateVal === 'Karnataka' ? (
                  <select
                    id="rec-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                  >
                    {KARNATAKA_DISTRICTS.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label[language]}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="rec-district"
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 text-sm focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Climate, Season & Water */}
          <div className="space-y-4">
            <h2 className="border-b border-[#ECEFE9] pb-2 text-sm font-semibold text-[#143D25]">
              {UI_TEXT.recommender.formSectionClimate[language]}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="rec-temp" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.recommender.temperature[language]}
                </label>
                <input
                  id="rec-temp"
                  type="number"
                  step="0.5"
                  min="0"
                  max="55"
                  required
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                />
              </div>

              <div>
                <label htmlFor="rec-rain" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.recommender.rainfall[language]}
                </label>
                <input
                  id="rec-rain"
                  type="number"
                  step="10"
                  min="0"
                  max="5000"
                  required
                  value={rainfall}
                  onChange={(e) => setRainfall(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                />
              </div>

              <div>
                <label htmlFor="rec-season" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.recommender.season[language]}
                </label>
                <select
                  id="rec-season"
                  value={season}
                  onChange={(e) => setSeason(e.target.value as Season)}
                  className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                >
                  {SEASONS.map((s) => (
                    <option key={s} value={s}>
                      {SEASON_LABELS[s][language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="rec-water" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.recommender.waterAvailability[language]}
                </label>
                <select
                  id="rec-water"
                  value={waterAvailability}
                  onChange={(e) => setWaterAvailability(e.target.value as WaterLevel)}
                  className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                >
                  {WATER_LEVELS.map((w) => (
                    <option key={w} value={w}>
                      {WATER_LABELS[w][language]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-sm font-medium text-[#17281E]">
                {UI_TEXT.recommender.irrigation[language]}
              </span>
              <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setIrrigation('irrigated')}
                  className={`rounded-md border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                    irrigation === 'irrigated'
                      ? 'border-[#16522F] bg-[#F2F8F3] text-[#143D25]'
                      : 'border-[#CFD7CE] bg-white text-[#4B5D52] hover:border-[#8AA190]'
                  }`}
                >
                  {UI_TEXT.recommender.irrigated[language]}
                </button>
                <button
                  type="button"
                  onClick={() => setIrrigation('rainfed')}
                  className={`rounded-md border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                    irrigation === 'rainfed'
                      ? 'border-[#16522F] bg-[#F2F8F3] text-[#143D25]'
                      : 'border-[#CFD7CE] bg-white text-[#4B5D52] hover:border-[#8AA190]'
                  }`}
                >
                  {UI_TEXT.recommender.rainfed[language]}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEFE9] pt-5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-md border border-[#CFD7CE] px-4 py-2.5 text-sm font-medium text-[#3B4F43] hover:bg-[#F4F6F3] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {UI_TEXT.recommender.resetBtn[language]}
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-md bg-[#16522F] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#143D25] transition-colors cursor-pointer"
          >
            {UI_TEXT.recommender.analyzeBtn[language]}
          </button>
        </div>
      </form>

      {/* Results Section */}
      {activeRecord && (
        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center border-b border-[#DDE2DA] pb-4">
            <div>
              <h2 className="text-xl font-bold text-[#143D25]">
                {UI_TEXT.recommender.resultsTitle[language]}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#4B5D52]">
                {farmer ? (
                  <span className="inline-flex items-center gap-1 text-[#16522F] font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {UI_TEXT.recommender.savedNotice[language]}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={onRequestLogin}
                    className="inline-flex items-center gap-1 text-[#8C5A0E] font-medium hover:underline cursor-pointer"
                  >
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    {UI_TEXT.recommender.loginToSaveNotice[language]}
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenReport(activeRecord)}
              className="inline-flex items-center gap-2 rounded-md border border-[#16522F] bg-white px-4 py-2 text-sm font-semibold text-[#16522F] hover:bg-[#F2F8F3] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {UI_TEXT.recommender.openPrintableReport[language]}
            </button>
          </div>

          {/* Agronomic Warnings */}
          {activeRecord.warnings.length > 0 && (
            <div className="rounded-lg border border-[#E5C993] bg-[#FDF8EC] p-4 space-y-2">
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#8A5207]">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                {UI_TEXT.recommender.warningsHeading[language]}
              </p>
              <ul className="space-y-1 text-sm text-[#6E4309]">
                {activeRecord.warnings.map((w, i) => (
                  <li key={i}>{w.message[language]}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Ranked Crop List */}
          <div className="space-y-4">
            {displayedResults.map((res, index) => {
              const crop = getCropById(res.cropId);
              const tier = getTierLabel(res.suitabilityTier, language);
              return (
                <article
                  key={res.cropId}
                  className="overflow-hidden rounded-xl border border-[#DDE2DA] bg-white"
                >
                  <div className="grid md:grid-cols-12">
                    {crop && (
                      <div className="md:col-span-3">
                        <CropVisual crop={crop} className="h-44 w-full md:h-full" />
                      </div>
                    )}
                    <div className={`p-5 sm:p-6 ${crop ? 'md:col-span-9' : 'md:col-span-12'}`}>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="text-xs font-medium text-[#5C6F62] tabular-nums">
                            #{index + 1} · <span className={tier.color}>{tier.text}</span>
                          </div>
                          <h3 className="mt-1 text-lg font-bold text-[#143D25]">
                            {res.cropName[language]}
                          </h3>
                          <p className="text-xs text-[#4B5D52]">
                            {res.cropName[language === 'en' ? 'kn' : 'en']} ·{' '}
                            <span className="italic">{res.scientificName}</span>
                          </p>
                        </div>

                        <div className="text-right">
                          <div className="font-mono text-2xl font-bold text-[#143D25] tabular-nums">
                            {res.totalScore}
                            <span className="text-sm font-normal text-[#5C6F62]">/100</span>
                          </div>
                          <div className="text-xs text-[#5C6F62]">
                            {UI_TEXT.recommender.scoreLabel[language]}
                          </div>
                        </div>
                      </div>

                      {/* Score progress bar */}
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#ECEFE9]">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${getBarColor(res.suitabilityTier)}`}
                          style={{ width: `${res.totalScore}%` }}
                        />
                      </div>

                      {/* Factor breakdown inline */}
                      <div className="mt-4 grid grid-cols-3 gap-x-4 gap-y-2 border-y border-[#F0F2EE] py-3 text-xs sm:grid-cols-6">
                        {(
                          [
                            [UI_TEXT.recommender.factorSoil[language], res.factors.soil],
                            [UI_TEXT.recommender.factorPh[language], res.factors.ph],
                            [UI_TEXT.recommender.factorTemp[language], res.factors.temperature],
                            [UI_TEXT.recommender.factorRain[language], res.factors.rainfall],
                            [UI_TEXT.recommender.factorSeason[language], res.factors.season],
                            [UI_TEXT.recommender.factorWater[language], res.factors.water],
                          ] as const
                        ).map(([label, factor]) => (
                          <div key={label}>
                            <div className="text-[#5C6F62]">{label}</div>
                            <div className="font-mono font-semibold text-[#17281E] tabular-nums">
                              {factor.score}/{factor.maxScore}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Reasons & Cautions */}
                      <div className="mt-4 grid gap-4 sm:grid-cols-2 text-xs leading-relaxed">
                        <div>
                          <p className="font-semibold text-[#143D25]">
                            {UI_TEXT.recommender.whyRecommended[language]}
                          </p>
                          <ul className="mt-1 space-y-1 text-[#3D5044]">
                            {res.reasons.slice(0, 4).map((r, i) => (
                              <li key={i}>• {r[language]}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          {res.cautions.length > 0 && (
                            <div className="mb-3">
                              <p className="font-semibold text-[#8A5207]">
                                {UI_TEXT.recommender.cautionLabel[language]}
                              </p>
                              <ul className="mt-1 space-y-1 text-[#6E4309]">
                                {res.cautions.slice(0, 3).map((c, i) => (
                                  <li key={i}>• {c[language]}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {crop && (
                            <div className="text-[#4B5D52] tabular-nums">
                              <span className="font-semibold text-[#17281E]">
                                {UI_TEXT.recommender.requirementsLabel[language]}:{' '}
                              </span>
                              pH {crop.phMin}–{crop.phMax} · {crop.tempMin}–{crop.tempMax}°C ·{' '}
                              {crop.rainfallMin}–{crop.rainfallMax} mm ·{' '}
                              {WATER_LABELS[crop.waterRequirement][language]}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-md border border-[#CFD7CE] bg-white px-5 py-2.5 text-sm font-semibold text-[#16522F] hover:bg-[#F2F8F3] transition-colors cursor-pointer"
            >
              {showAll
                ? UI_TEXT.recommender.showTopToggle[language]
                : UI_TEXT.recommender.showAllToggle[language]}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
