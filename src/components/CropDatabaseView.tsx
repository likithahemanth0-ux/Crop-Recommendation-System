import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CROP_DATABASE } from '../data/crops';
import {
  CATEGORY_LABELS,
  SEASON_SHORT,
  SOIL_LABELS,
  UI_TEXT,
  WATER_LABELS,
} from '../data/translations';
import { CropRecord, Language, Season, SoilType, WaterLevel } from '../types';
import { CropVisual } from './CropVisual';

interface CropDatabaseViewProps {
  language: Language;
}

const SOIL_OPTIONS: SoilType[] = ['Red', 'Black', 'Alluvial', 'Sandy', 'Clay', 'Loamy'];
const SEASON_OPTIONS: Season[] = ['Kharif', 'Rabi', 'Zaid'];
const WATER_OPTIONS: WaterLevel[] = ['Low', 'Medium', 'High'];

export function CropDatabaseView({ language }: CropDatabaseViewProps) {
  const [query, setQuery] = useState('');
  const [soilFilter, setSoilFilter] = useState<string>('all');
  const [seasonFilter, setSeasonFilter] = useState<string>('all');
  const [waterFilter, setWaterFilter] = useState<string>('all');
  const [selectedCrop, setSelectedCrop] = useState<CropRecord | null>(null);

  const filteredCrops = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CROP_DATABASE.filter((crop) => {
      if (q) {
        const hay = `${crop.name.en} ${crop.name.kn} ${crop.scientificName} ${crop.majorDistricts.en} ${crop.majorDistricts.kn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (
        soilFilter !== 'all' &&
        !crop.primarySoils.includes(soilFilter as SoilType) &&
        !crop.secondarySoils.includes(soilFilter as SoilType)
      ) {
        return false;
      }
      if (
        seasonFilter !== 'all' &&
        !crop.seasons.includes(seasonFilter as Season) &&
        !crop.secondarySeasons.includes(seasonFilter as Season)
      ) {
        return false;
      }
      if (waterFilter !== 'all' && crop.waterRequirement !== waterFilter) {
        return false;
      }
      return true;
    });
  }, [query, soilFilter, seasonFilter, waterFilter]);

  const hasFilters =
    query.trim() !== '' || soilFilter !== 'all' || seasonFilter !== 'all' || waterFilter !== 'all';

  function clearAll() {
    setQuery('');
    setSoilFilter('all');
    setSeasonFilter('all');
    setWaterFilter('all');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#143D25] sm:text-3xl">
          {UI_TEXT.crops.title[language]}
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm text-[#4B5D52]">
          {UI_TEXT.crops.subtitle[language]}
        </p>
      </div>

      {/* Search & Filters */}
      <div className="rounded-xl border border-[#DDE2DA] bg-white p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7E71]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={UI_TEXT.crops.searchPlaceholder[language]}
              className="w-full rounded-md border border-[#C9D2C7] bg-white py-2.5 pl-9 pr-3.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
            />
          </div>

          <select
            aria-label={UI_TEXT.crops.filterSoil[language]}
            value={soilFilter}
            onChange={(e) => setSoilFilter(e.target.value)}
            className="rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none md:col-span-2"
          >
            <option value="all">{UI_TEXT.crops.filterSoil[language]}</option>
            {SOIL_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {SOIL_LABELS[s][language]}
              </option>
            ))}
          </select>

          <select
            aria-label={UI_TEXT.crops.filterSeason[language]}
            value={seasonFilter}
            onChange={(e) => setSeasonFilter(e.target.value)}
            className="rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none md:col-span-3"
          >
            <option value="all">{UI_TEXT.crops.filterSeason[language]}</option>
            {SEASON_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {SEASON_SHORT[s][language]}
              </option>
            ))}
          </select>

          <select
            aria-label={UI_TEXT.crops.filterWater[language]}
            value={waterFilter}
            onChange={(e) => setWaterFilter(e.target.value)}
            className="rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none md:col-span-2"
          >
            <option value="all">{UI_TEXT.crops.filterWater[language]}</option>
            {WATER_OPTIONS.map((w) => (
              <option key={w} value={w}>
                {WATER_LABELS[w][language]}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5D52]">
          <span className="tabular-nums">
            {UI_TEXT.crops.showingCount[language]} {filteredCrops.length}{' '}
            {UI_TEXT.crops.ofLabel[language]} {CROP_DATABASE.length}{' '}
            {UI_TEXT.crops.cropsUnit[language]}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="font-semibold text-[#16522F] hover:underline cursor-pointer"
            >
              {UI_TEXT.crops.clearFilters[language]}
            </button>
          )}
        </div>
      </div>

      {/* Crop Grid */}
      {filteredCrops.length === 0 ? (
        <div className="rounded-xl border border-[#DDE2DA] bg-white px-6 py-12 text-center text-sm text-[#4B5D52]">
          {UI_TEXT.crops.noMatches[language]}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCrops.map((crop) => (
            <button
              key={crop.id}
              type="button"
              onClick={() => setSelectedCrop(crop)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DDE2DA] bg-white text-left transition-colors hover:border-[#19683A] cursor-pointer"
            >
              <CropVisual crop={crop} className="aspect-[4/3] w-full" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-[#5C6F62]">
                  {CATEGORY_LABELS[crop.category][language]}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  {crop.seasons.map((s) => SEASON_SHORT[s][language]).join(', ')}
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#143D25]">
                  {crop.name[language]}
                </h2>
                <p className="text-xs text-[#4B5D52]">
                  {crop.name[language === 'en' ? 'kn' : 'en']}
                  <span className="mx-1.5 text-[#9EA9A1]" aria-hidden="true">·</span>
                  <span className="italic">{crop.scientificName}</span>
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#ECEFE9] pt-3 text-xs tabular-nums">
                  <div>
                    <dt className="text-[#6B7E71]">{UI_TEXT.crops.phLabel[language]}</dt>
                    <dd className="font-mono font-medium text-[#17281E]">
                      {crop.phMin}–{crop.phMax}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6B7E71]">{UI_TEXT.crops.tempLabel[language]}</dt>
                    <dd className="font-mono font-medium text-[#17281E]">
                      {crop.tempMin}–{crop.tempMax}°C
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6B7E71]">{UI_TEXT.crops.rainLabel[language]}</dt>
                    <dd className="font-mono font-medium text-[#17281E]">
                      {crop.rainfallMin}–{crop.rainfallMax} mm
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6B7E71]">{UI_TEXT.crops.waterLabel[language]}</dt>
                    <dd className="font-medium text-[#17281E]">
                      {WATER_LABELS[crop.waterRequirement][language]}
                    </dd>
                  </div>
                </dl>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Crop Detail Modal */}
      {selectedCrop && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="crop-detail-title"
          onClick={() => setSelectedCrop(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#DDE2DA] bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <CropVisual crop={selectedCrop} className="h-56 w-full" />
              <button
                type="button"
                onClick={() => setSelectedCrop(null)}
                aria-label={UI_TEXT.crops.detailClose[language]}
                className="absolute right-4 top-4 rounded-md bg-white/95 p-2 text-[#17281E] hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#4B5D52]">
                  {CATEGORY_LABELS[selectedCrop.category][language]} ·{' '}
                  <span className="italic">{selectedCrop.scientificName}</span>
                </p>
                <h2 id="crop-detail-title" className="mt-1 text-2xl font-bold text-[#143D25]">
                  {selectedCrop.name[language]}
                </h2>
                <p className="text-sm text-[#4B5D52]">
                  {selectedCrop.name[language === 'en' ? 'kn' : 'en']}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-4 rounded-lg border border-[#E4E8E2] bg-[#FAF8F3] p-4 text-sm sm:grid-cols-3 tabular-nums">
                <div>
                  <dt className="text-xs text-[#5C6F62]">{UI_TEXT.crops.soilLabel[language]}</dt>
                  <dd className="mt-0.5 font-medium text-[#17281E]">
                    {selectedCrop.primarySoils.map((s) => SOIL_LABELS[s][language]).join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5C6F62]">{UI_TEXT.crops.phLabel[language]}</dt>
                  <dd className="mt-0.5 font-mono font-medium text-[#17281E]">
                    {selectedCrop.phMin}–{selectedCrop.phMax}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5C6F62]">{UI_TEXT.crops.tempLabel[language]}</dt>
                  <dd className="mt-0.5 font-mono font-medium text-[#17281E]">
                    {selectedCrop.tempMin}–{selectedCrop.tempMax}°C
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5C6F62]">{UI_TEXT.crops.rainLabel[language]}</dt>
                  <dd className="mt-0.5 font-mono font-medium text-[#17281E]">
                    {selectedCrop.rainfallMin}–{selectedCrop.rainfallMax} mm
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5C6F62]">{UI_TEXT.crops.waterLabel[language]}</dt>
                  <dd className="mt-0.5 font-medium text-[#17281E]">
                    {WATER_LABELS[selectedCrop.waterRequirement][language]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5C6F62]">{UI_TEXT.crops.durationLabel[language]}</dt>
                  <dd className="mt-0.5 font-medium text-[#17281E]">
                    {selectedCrop.durationDays}
                  </dd>
                </div>
              </dl>

              <div className="space-y-4 text-sm leading-relaxed text-[#2F4136]">
                <div>
                  <h3 className="font-semibold text-[#143D25]">
                    {UI_TEXT.crops.cultivationLabel[language]}
                  </h3>
                  <p className="mt-1">{selectedCrop.cultivationSummary[language]}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#143D25]">
                    {UI_TEXT.crops.districtsLabel[language]}
                  </h3>
                  <p className="mt-1">{selectedCrop.majorDistricts[language]}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-md border border-[#E6EAE4] p-3.5">
                    <h4 className="text-xs font-semibold text-[#143D25]">
                      {UI_TEXT.crops.soilTipLabel[language]}
                    </h4>
                    <p className="mt-1 text-xs text-[#4B5D52]">{selectedCrop.soilTip[language]}</p>
                  </div>
                  <div className="rounded-md border border-[#E6EAE4] p-3.5">
                    <h4 className="text-xs font-semibold text-[#143D25]">
                      {UI_TEXT.crops.waterTipLabel[language]}
                    </h4>
                    <p className="mt-1 text-xs text-[#4B5D52]">{selectedCrop.waterTip[language]}</p>
                  </div>
                </div>

                <p className="border-t border-[#ECEFE9] pt-3 text-xs text-[#5C6F62]">
                  <span className="font-semibold">{UI_TEXT.crops.referenceLabel[language]}: </span>
                  {selectedCrop.referenceNote[language]}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedCrop(null)}
                  className="rounded-md bg-[#16522F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#143D25] cursor-pointer"
                >
                  {UI_TEXT.crops.detailClose[language]}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
