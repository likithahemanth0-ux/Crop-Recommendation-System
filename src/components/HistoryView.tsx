import { useMemo, useState } from 'react';
import { FileText, Search, Trash2 } from 'lucide-react';
import { getDistrictLabel } from '../data/locations';
import { SEASON_SHORT, SOIL_LABELS, UI_TEXT } from '../data/translations';
import { Language, RecommendationRecord } from '../types';
import { formatShortDate } from '../utils/storage';

interface HistoryViewProps {
  history: RecommendationRecord[];
  language: Language;
  onOpenReport: (record: RecommendationRecord) => void;
  onDelete: (recordId: string) => void;
  onStartNew: () => void;
}

export function HistoryView({
  history,
  language,
  onOpenReport,
  onDelete,
  onStartNew,
}: HistoryViewProps) {
  const [query, setQuery] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return history;
    return history.filter((rec) => {
      const dateStr = `${rec.createdAt} ${formatShortDate(rec.createdAt, 'en')} ${formatShortDate(rec.createdAt, 'kn')}`.toLowerCase();
      const cropsStr = rec.results
        .slice(0, 5)
        .map((r) => `${r.cropName.en} ${r.cropName.kn}`)
        .join(' ')
        .toLowerCase();
      const locStr = `${rec.district} ${getDistrictLabel(rec.district, 'kn')}`.toLowerCase();
      return dateStr.includes(q) || cropsStr.includes(q) || locStr.includes(q);
    });
  }, [history, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#143D25] sm:text-3xl">
            {UI_TEXT.history.title[language]}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#4B5D52]">
            {UI_TEXT.history.subtitle[language]}
          </p>
        </div>
        <button
          type="button"
          onClick={onStartNew}
          className="rounded-md bg-[#16522F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#143D25] cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          {UI_TEXT.dashboard.newRecommendation[language]}
        </button>
      </div>

      {/* Search bar */}
      <div className="relative max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7E71]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={UI_TEXT.history.searchPlaceholder[language]}
          className="w-full rounded-md border border-[#C9D2C7] bg-white py-2.5 pl-9 pr-3.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#DDE2DA] bg-white px-6 py-14 text-center">
          <h2 className="text-base font-semibold text-[#17281E]">
            {UI_TEXT.history.emptyTitle[language]}
          </h2>
          <p className="mt-1.5 text-sm text-[#4B5D52]">
            {UI_TEXT.history.emptySubtitle[language]}
          </p>
          <button
            type="button"
            onClick={onStartNew}
            className="mt-5 rounded-md bg-[#16522F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#143D25] cursor-pointer"
          >
            {UI_TEXT.dashboard.runFirst[language]}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((rec) => {
            const top3 = rec.results.slice(0, 3);
            const isDeleting = pendingDeleteId === rec.id;

            return (
              <div
                key={rec.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#DDE2DA] bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5C6F62] tabular-nums">
                    <span className="font-mono">{rec.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatShortDate(rec.createdAt, language)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{getDistrictLabel(rec.district, language)}</span>
                  </div>

                  <div className="text-base font-bold text-[#143D25]">
                    {top3[0]?.cropName[language]}
                    {top3[0] && (
                      <span className="ml-2 font-mono text-sm font-semibold text-[#1F6F43] tabular-nums">
                        {top3[0].totalScore}/100
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#4B5D52] tabular-nums">
                    {SOIL_LABELS[rec.input.soilType][language]} · pH {rec.input.ph.toFixed(1)} ·{' '}
                    {rec.input.temperature}°C · {rec.input.rainfall} mm ·{' '}
                    {SEASON_SHORT[rec.input.season][language]}
                  </p>
                  {top3.length > 1 && (
                    <p className="text-xs text-[#5C6F62]">
                      {top3
                        .slice(1)
                        .map((c) => `${c.cropName[language]} (${c.totalScore})`)
                        .join(' · ')}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenReport(rec)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#16522F] px-3.5 py-2 text-xs font-semibold text-[#16522F] hover:bg-[#F2F8F3] cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    {UI_TEXT.history.openResult[language]}
                  </button>

                  {isDeleting ? (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onDelete(rec.id);
                          setPendingDeleteId(null);
                        }}
                        className="rounded-md bg-[#992C21] px-3 py-2 text-xs font-semibold text-white hover:bg-[#7A221A] cursor-pointer"
                      >
                        {UI_TEXT.history.confirmDelete[language]}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(null)}
                        className="rounded-md border border-[#CFD7CE] px-3 py-2 text-xs font-medium text-[#4B5D52] hover:bg-[#F3F5F2] cursor-pointer"
                      >
                        {UI_TEXT.history.cancelDelete[language]}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(rec.id)}
                      className="inline-flex items-center gap-1 rounded-md border border-[#E2D4D2] px-3 py-2 text-xs font-medium text-[#8F281E] hover:bg-[#FDF3F2] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {UI_TEXT.history.deleteRecord[language]}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
