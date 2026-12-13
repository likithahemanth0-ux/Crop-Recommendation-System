import { ArrowRight, BookOpen, History, Sprout, User } from 'lucide-react';
import { getDistrictLabel, getStateLabel } from '../data/locations';
import { SEASON_SHORT, SOIL_LABELS, UI_TEXT } from '../data/translations';
import { AppView, FarmerProfile, Language, RecommendationRecord } from '../types';
import { formatShortDate } from '../utils/storage';

interface DashboardViewProps {
  farmer: FarmerProfile;
  history: RecommendationRecord[];
  language: Language;
  onNavigate: (view: AppView) => void;
  onOpenReport: (record: RecommendationRecord) => void;
}

export function DashboardView({
  farmer,
  history,
  language,
  onNavigate,
  onOpenReport,
}: DashboardViewProps) {
  const totalRecs = history.length;
  const avgTopScore =
    totalRecs > 0
      ? Math.round(
          history.reduce((sum, rec) => sum + (rec.results[0]?.totalScore ?? 0), 0) / totalRecs,
        )
      : null;
  const latestSeason = history[0] ? SEASON_SHORT[history[0].input.season][language] : '—';
  const recentRecords = history.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Greeting Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#DDE2DA] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-[#4B5D52]">
            {getDistrictLabel(farmer.district, language)} · {getStateLabel(farmer.state, language)}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#143D25] sm:text-3xl">
            {UI_TEXT.dashboard.welcome[language]}, {farmer.name}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#4B5D52]">
            {UI_TEXT.dashboard.subtitle[language]}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('recommend')}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#16522F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#143D25] transition-colors shrink-0 cursor-pointer whitespace-nowrap"
        >
          <Sprout className="h-4 w-4" aria-hidden="true" />
          {UI_TEXT.dashboard.newRecommendation[language]}
        </button>
      </div>

      {/* KPI Metric Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-[#DDE2DA] bg-white p-5">
          <p className="text-xs font-medium text-[#4B5D52]">{UI_TEXT.dashboard.totalRecs[language]}</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#143D25] tabular-nums">
            {totalRecs}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE2DA] bg-white p-5">
          <p className="text-xs font-medium text-[#4B5D52]">{UI_TEXT.dashboard.avgScore[language]}</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-[#143D25] tabular-nums">
            {avgTopScore !== null ? `${avgTopScore}/100` : '—'}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE2DA] bg-white p-5">
          <p className="text-xs font-medium text-[#4B5D52]">{UI_TEXT.dashboard.lastSeason[language]}</p>
          <p className="mt-2 text-xl font-semibold text-[#17281E] truncate">
            {latestSeason}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE2DA] bg-white p-5">
          <p className="text-xs font-medium text-[#4B5D52]">{UI_TEXT.dashboard.savedDistrict[language]}</p>
          <p className="mt-2 text-xl font-semibold text-[#17281E] truncate">
            {getDistrictLabel(farmer.district, language)}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <section>
        <h2 className="text-base font-semibold text-[#143D25]">
          {UI_TEXT.dashboard.quickActions[language]}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('recommend')}
            className="flex flex-col items-start rounded-lg border border-[#DDE2DA] bg-white p-5 text-left transition-colors hover:border-[#19683A] cursor-pointer"
          >
            <Sprout className="h-5 w-5 text-[#19683A]" aria-hidden="true" />
            <span className="mt-3 text-sm font-semibold text-[#17281E]">
              {UI_TEXT.dashboard.newRecommendation[language]}
            </span>
            <span className="mt-1 text-xs leading-relaxed text-[#4B5D52]">
              {UI_TEXT.dashboard.newRecDesc[language]}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('crops')}
            className="flex flex-col items-start rounded-lg border border-[#DDE2DA] bg-white p-5 text-left transition-colors hover:border-[#19683A] cursor-pointer"
          >
            <BookOpen className="h-5 w-5 text-[#19683A]" aria-hidden="true" />
            <span className="mt-3 text-sm font-semibold text-[#17281E]">
              {UI_TEXT.dashboard.openDatabase[language]}
            </span>
            <span className="mt-1 text-xs leading-relaxed text-[#4B5D52]">
              {UI_TEXT.dashboard.openDbDesc[language]}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('history')}
            className="flex flex-col items-start rounded-lg border border-[#DDE2DA] bg-white p-5 text-left transition-colors hover:border-[#19683A] cursor-pointer"
          >
            <History className="h-5 w-5 text-[#19683A]" aria-hidden="true" />
            <span className="mt-3 text-sm font-semibold text-[#17281E]">
              {UI_TEXT.dashboard.openHistory[language]}
            </span>
            <span className="mt-1 text-xs leading-relaxed text-[#4B5D52]">
              {UI_TEXT.dashboard.openHistoryDesc[language]}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="flex flex-col items-start rounded-lg border border-[#DDE2DA] bg-white p-5 text-left transition-colors hover:border-[#19683A] cursor-pointer"
          >
            <User className="h-5 w-5 text-[#19683A]" aria-hidden="true" />
            <span className="mt-3 text-sm font-semibold text-[#17281E]">
              {UI_TEXT.dashboard.editProfile[language]}
            </span>
            <span className="mt-1 text-xs leading-relaxed text-[#4B5D52]">
              {farmer.email}
            </span>
          </button>
        </div>
      </section>

      {/* Recently Recommended Crops */}
      <section className="rounded-xl border border-[#DDE2DA] bg-white">
        <div className="flex items-center justify-between border-b border-[#DDE2DA] px-6 py-4">
          <h2 className="text-base font-semibold text-[#143D25]">
            {UI_TEXT.dashboard.recentTitle[language]}
          </h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#16522F] hover:underline cursor-pointer"
            >
              {UI_TEXT.nav.history[language]}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {recentRecords.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="mx-auto max-w-md text-sm text-[#4B5D52]">
              {UI_TEXT.dashboard.noRecsYet[language]}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('recommend')}
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#16522F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#143D25] transition-colors cursor-pointer"
            >
              {UI_TEXT.dashboard.runFirst[language]}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E7ECE6] bg-[#FAF8F3] text-xs font-semibold text-[#4B5D52]">
                <tr>
                  <th className="px-6 py-3">{UI_TEXT.history.dateLabel[language]}</th>
                  <th className="px-4 py-3">{UI_TEXT.history.topCropLabel[language]}</th>
                  <th className="px-4 py-3">{UI_TEXT.history.conditionsLabel[language]}</th>
                  <th className="px-4 py-3 text-right">{UI_TEXT.recommender.scoreLabel[language]}</th>
                  <th className="px-6 py-3 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEFE9]">
                {recentRecords.map((rec) => {
                  const top = rec.results[0];
                  return (
                    <tr key={rec.id} className="hover:bg-[#FAFBF9]">
                      <td className="px-6 py-3.5 text-xs text-[#4B5D52] tabular-nums whitespace-nowrap">
                        {formatShortDate(rec.createdAt, language)}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-[#17281E]">
                          {top ? top.cropName[language] : '—'}
                        </div>
                        {top && (
                          <div className="text-xs text-[#5C6F62]">
                            {top.cropName[language === 'en' ? 'kn' : 'en']}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#4B5D52] tabular-nums">
                        {SOIL_LABELS[rec.input.soilType][language]} · pH {rec.input.ph.toFixed(1)} ·{' '}
                        {rec.input.temperature}°C · {rec.input.rainfall} mm
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-sm font-semibold text-[#143D25] tabular-nums">
                        {top ? `${top.totalScore}/100` : '—'}
                      </td>
                      <td className="px-6 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onOpenReport(rec)}
                          className="text-xs font-semibold text-[#16522F] hover:underline cursor-pointer"
                        >
                          {UI_TEXT.dashboard.viewReport[language]}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
