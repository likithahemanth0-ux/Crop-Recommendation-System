import { ArrowRight, BookOpen, Calculator, FileCheck2 } from 'lucide-react';
import { CROP_DATABASE } from '../data/crops';
import { SEASON_SHORT, SOIL_LABELS, UI_TEXT } from '../data/translations';
import { AppView, FarmerProfile, Language } from '../types';
import { CropVisual } from './CropVisual';
import { LanguageToggle } from './LanguageToggle';

interface HomeViewProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (view: AppView) => void;
  farmer: FarmerProfile | null;
}

const HERO_IMAGE = '/src/assets/images/hero_karnataka_farm_1797172759616.jpg';

const FEATURED_IDS = ['rice', 'ragi', 'maize', 'cotton', 'sugarcane', 'jowar'];

export function HomeView({ language, onLanguageChange, onNavigate, farmer }: HomeViewProps) {
  const featuredCrops = FEATURED_IDS.map((id) => CROP_DATABASE.find((c) => c.id === id)).filter(
    (c): c is (typeof CROP_DATABASE)[number] => Boolean(c),
  );

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#17281E]">
      {/* Top Bar Contract: clean single row */}
      <header className="sticky top-0 z-30 border-b border-[#DDE2DA] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-lg font-bold tracking-tight text-[#143D25] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {UI_TEXT.brandTitle[language]}
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#3C4F43]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#143D25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.home[language]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('recommend')}
              className="hover:text-[#143D25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.recommend[language]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('crops')}
              className="hover:text-[#143D25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.crops[language]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('firebase-guide')}
              className="hover:text-[#143D25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.firebaseGuide[language]}
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageToggle language={language} onChange={onLanguageChange} compact />
            {farmer ? (
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="rounded-md bg-[#16522F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143D25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {UI_TEXT.nav.dashboard[language]}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="hidden sm:inline-flex rounded-md border border-[#CBD4C9] px-3.5 py-2 text-xs font-semibold text-[#17281E] hover:bg-[#F2F5F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {UI_TEXT.nav.login[language]}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('register')}
                  className="rounded-md bg-[#16522F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#143D25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {UI_TEXT.nav.register[language]}
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Banner with measured scrim */}
      <section className="relative overflow-hidden bg-[#143D25]">
        <img
          src={HERO_IMAGE}
          alt="Terraced green agricultural fields in Karnataka during morning light"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0C2416]/90 via-[#0F2C1B]/72 to-[#0C2416]/35"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#CFE5D3]">
              {UI_TEXT.home.eyebrow[language]}
              <span className="mx-2 text-[#9BC4A2]" aria-hidden="true">·</span>
              {UI_TEXT.fullTitle[language === 'en' ? 'kn' : 'en']}
            </p>
            <h1
              className={`mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.15] tracking-tight text-white ${
                language === 'kn' ? 'font-kannada leading-[1.32]' : ''
              }`}
            >
              {UI_TEXT.home.heroTitle[language]}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E7EFE8] sm:text-lg">
              {UI_TEXT.home.heroSubtitle[language]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate(farmer ? 'recommend' : 'register')}
                className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#143D25] hover:bg-[#EDF4EE] transition-colors cursor-pointer whitespace-nowrap"
              >
                {UI_TEXT.home.getStarted[language]}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('crops')}
                className="inline-flex items-center gap-2 rounded-md border border-white/60 bg-[#0F2C1B]/50 px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F2C1B]/75 transition-colors cursor-pointer whitespace-nowrap"
              >
                {UI_TEXT.home.exploreCrops[language]}
              </button>
              {!farmer && (
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="sm:hidden inline-flex items-center rounded-md border border-white/40 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {UI_TEXT.nav.login[language]}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full-width 4-column reference strip */}
      <section className="border-b border-[#DDE2DA] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-[#DDE2DA] sm:grid-cols-4 sm:divide-x sm:divide-y-0 px-4 sm:px-6 lg:px-8">
          <div className="py-6 sm:pr-6">
            <div className="font-mono text-2xl font-semibold text-[#143D25] tabular-nums">
              {UI_TEXT.home.statsValue1[language]}
            </div>
            <div className="mt-1 text-xs font-medium text-[#4B5D52]">
              {UI_TEXT.home.statsLabel1[language]}
            </div>
          </div>
          <div className="py-6 pl-4 sm:px-6">
            <div className="font-mono text-2xl font-semibold text-[#143D25] tabular-nums">
              {UI_TEXT.home.statsValue2[language]}
            </div>
            <div className="mt-1 text-xs font-medium text-[#4B5D52]">
              {UI_TEXT.home.statsLabel2[language]}
            </div>
          </div>
          <div className="py-6 sm:px-6">
            <div className="font-mono text-2xl font-semibold text-[#143D25] tabular-nums">
              {UI_TEXT.home.statsValue3[language]}
            </div>
            <div className="mt-1 text-xs font-medium text-[#4B5D52]">
              {UI_TEXT.home.statsLabel3[language]}
            </div>
          </div>
          <div className="py-6 pl-4 sm:pl-6">
            <div className="font-mono text-xl font-semibold text-[#143D25]">
              {UI_TEXT.home.statsValue4[language]}
            </div>
            <div className="mt-1 text-xs font-medium text-[#4B5D52]">
              {UI_TEXT.home.statsLabel4[language]}
            </div>
          </div>
        </div>
      </section>

      {/* Transparent 3-step Methodology */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#143D25] sm:text-3xl">
            {UI_TEXT.home.howTitle[language]}
          </h2>
          <p className="mt-3 text-base text-[#4B5D52]">
            {UI_TEXT.home.howSubtitle[language]}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-[#DDE2DA] bg-white p-6">
            <Calculator className="h-5 w-5 text-[#19683A]" aria-hidden="true" />
            <h3 className="mt-4 text-base font-semibold text-[#17281E]">
              {UI_TEXT.home.step1Title[language]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5D52]">
              {UI_TEXT.home.step1Desc[language]}
            </p>
          </div>

          <div className="rounded-lg border border-[#DDE2DA] bg-white p-6">
            <BookOpen className="h-5 w-5 text-[#19683A]" aria-hidden="true" />
            <h3 className="mt-4 text-base font-semibold text-[#17281E]">
              {UI_TEXT.home.step2Title[language]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5D52]">
              {UI_TEXT.home.step2Desc[language]}
            </p>
          </div>

          <div className="rounded-lg border border-[#DDE2DA] bg-white p-6">
            <FileCheck2 className="h-5 w-5 text-[#19683A]" aria-hidden="true" />
            <h3 className="mt-4 text-base font-semibold text-[#17281E]">
              {UI_TEXT.home.step3Title[language]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5D52]">
              {UI_TEXT.home.step3Desc[language]}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Crop Gallery */}
      <section className="border-t border-[#DDE2DA] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#143D25] sm:text-3xl">
                {UI_TEXT.home.featuredCropsTitle[language]}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('crops')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16522F] hover:text-[#0F291A] transition-colors cursor-pointer whitespace-nowrap"
            >
              {UI_TEXT.home.viewAllCrops[language]}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCrops.map((crop) => (
              <button
                key={crop.id}
                type="button"
                onClick={() => onNavigate('crops')}
                className="group overflow-hidden rounded-lg border border-[#DDE2DA] bg-[#FAF8F3] text-left transition-colors hover:border-[#19683A] cursor-pointer"
              >
                <CropVisual crop={crop} className="aspect-[4/3] w-full" />
                <div className="p-4">
                  <div className="text-base font-semibold text-[#17281E]">
                    {crop.name[language]}
                  </div>
                  <div className="mt-0.5 text-xs text-[#4B5D52]">
                    {crop.name[language === 'en' ? 'kn' : 'en']}
                    <span className="mx-1.5 text-[#9EA9A1]" aria-hidden="true">·</span>
                    <span className="italic">{crop.scientificName}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-x-1.5 text-xs text-[#4B5D52] tabular-nums">
                    <span>{crop.primarySoils.map((s) => SOIL_LABELS[s][language]).join(', ')}</span>
                    <span aria-hidden="true">·</span>
                    <span>pH {crop.phMin}–{crop.phMax}</span>
                    <span aria-hidden="true">·</span>
                    <span>{crop.seasons.map((s) => SEASON_SHORT[s][language]).join('/')}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Notice + Local Mode Notice */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-[#DDE2DA] bg-[#F2F8F3] p-6 md:col-span-2">
            <h3 className="text-sm font-semibold text-[#143D25]">
              {UI_TEXT.home.disclaimerTitle[language]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#35493C]">
              {UI_TEXT.home.disclaimerBody[language]}
            </p>
          </div>
          <div className="rounded-lg border border-[#E4DDD0] bg-[#FDFCF9] p-6 flex flex-col justify-between gap-4">
            <p className="text-xs leading-relaxed text-[#4B5D52]">
              {UI_TEXT.home.localModeNotice[language]}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('firebase-guide')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16522F] hover:underline cursor-pointer self-start"
            >
              {UI_TEXT.nav.firebaseGuide[language]}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DDE2DA] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-[#4B5D52] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>{UI_TEXT.home.footerCopy[language]}</p>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => onNavigate('crops')} className="hover:text-[#143D25] cursor-pointer">
              {UI_TEXT.nav.crops[language]}
            </button>
            <button type="button" onClick={() => onNavigate('recommend')} className="hover:text-[#143D25] cursor-pointer">
              {UI_TEXT.nav.recommend[language]}
            </button>
            <button type="button" onClick={() => onNavigate('firebase-guide')} className="hover:text-[#143D25] cursor-pointer">
              {UI_TEXT.nav.firebaseGuide[language]}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
