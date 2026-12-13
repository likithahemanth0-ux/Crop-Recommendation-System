import { ArrowLeft, Printer } from 'lucide-react';
import { getCropById } from '../data/crops';
import { getDistrictLabel, getStateLabel } from '../data/locations';
import { SEASON_LABELS, SOIL_LABELS, UI_TEXT, WATER_LABELS } from '../data/translations';
import { Language, RecommendationRecord } from '../types';
import { formatShortDate } from '../utils/storage';

interface ReportViewProps {
  record: RecommendationRecord;
  language: Language;
  onBack: () => void;
}

export function ReportView({ record, language, onBack }: ReportViewProps) {
  const topCrops = record.results.slice(0, 8);

  return (
    <div className="space-y-6">
      {/* Toolbar hidden on print */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-md border border-[#CFD7CE] bg-white px-4 py-2 text-sm font-medium text-[#2A3F32] hover:bg-[#F4F6F3] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {UI_TEXT.report.backBtn[language]}
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <span className="hidden text-xs text-[#5C6F62] md:inline">
            {UI_TEXT.report.printHint[language]}
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md bg-[#16522F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#143D25] cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            {UI_TEXT.report.printBtn[language]}
          </button>
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <article className="print-container mx-auto max-w-4xl rounded-xl border border-[#DDE2DA] bg-white p-8 sm:p-10 text-[#17281E]">
        {/* Report Header */}
        <header className="flex flex-col justify-between gap-4 border-b-2 border-[#16522F] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#16522F]">
              {UI_TEXT.fullTitle.en}
            </p>
            <p className="font-kannada text-sm font-semibold text-[#143D25]">
              {UI_TEXT.fullTitle.kn}
            </p>
            <h1 className="mt-2 text-2xl font-bold text-[#111827]">
              {UI_TEXT.report.reportTitle[language]}
            </h1>
          </div>

          <div className="text-xs text-[#4B5D52] sm:text-right tabular-nums space-y-0.5">
            <div>
              <span className="font-semibold text-[#17281E]">{UI_TEXT.report.refId[language]}:</span>{' '}
              <span className="font-mono">{record.id}</span>
            </div>
            <div>
              <span className="font-semibold text-[#17281E]">
                {UI_TEXT.report.generatedOn[language]}:
              </span>{' '}
              {formatShortDate(record.createdAt, language)}
            </div>
          </div>
        </header>

        {/* Farmer & Field Summary */}
        <section className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="text-xs font-semibold text-[#16522F]">
              {UI_TEXT.report.farmerInfo[language]}
            </h2>
            <dl className="mt-2 space-y-1.5 text-sm">
              <div className="flex justify-between gap-4 border-b border-[#ECEFE9] pb-1">
                <dt className="text-[#5C6F62]">{UI_TEXT.report.farmerName[language]}</dt>
                <dd className="font-semibold text-[#111827]">{record.farmerName}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#ECEFE9] pb-1">
                <dt className="text-[#5C6F62]">{UI_TEXT.report.location[language]}</dt>
                <dd className="font-medium text-[#111827]">
                  {getDistrictLabel(record.district, language)}, {getStateLabel(record.state, language)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#ECEFE9] pb-1">
                <dt className="text-[#5C6F62]">{UI_TEXT.recommender.irrigation[language]}</dt>
                <dd className="font-medium text-[#111827]">
                  {record.input.irrigation === 'irrigated'
                    ? UI_TEXT.recommender.irrigated[language]
                    : UI_TEXT.recommender.rainfed[language]}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-[#16522F]">
              {UI_TEXT.report.submittedConditions[language]}
            </h2>
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm tabular-nums">
              <div className="border-b border-[#ECEFE9] pb-1">
                <dt className="text-xs text-[#5C6F62]">{UI_TEXT.recommender.soilType[language]}</dt>
                <dd className="font-medium">{SOIL_LABELS[record.input.soilType][language]}</dd>
              </div>
              <div className="border-b border-[#ECEFE9] pb-1">
                <dt className="text-xs text-[#5C6F62]">{UI_TEXT.recommender.soilPh[language]}</dt>
                <dd className="font-mono font-medium">{record.input.ph.toFixed(1)}</dd>
              </div>
              <div className="border-b border-[#ECEFE9] pb-1">
                <dt className="text-xs text-[#5C6F62]">
                  {UI_TEXT.recommender.temperature[language]}
                </dt>
                <dd className="font-mono font-medium">{record.input.temperature}°C</dd>
              </div>
              <div className="border-b border-[#ECEFE9] pb-1">
                <dt className="text-xs text-[#5C6F62]">{UI_TEXT.recommender.rainfall[language]}</dt>
                <dd className="font-mono font-medium">{record.input.rainfall} mm</dd>
              </div>
              <div className="border-b border-[#ECEFE9] pb-1">
                <dt className="text-xs text-[#5C6F62]">{UI_TEXT.recommender.season[language]}</dt>
                <dd className="font-medium text-xs">{SEASON_LABELS[record.input.season][language]}</dd>
              </div>
              <div className="border-b border-[#ECEFE9] pb-1">
                <dt className="text-xs text-[#5C6F62]">
                  {UI_TEXT.recommender.waterAvailability[language]}
                </dt>
                <dd className="font-medium">{WATER_LABELS[record.input.waterAvailability][language]}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Warnings */}
        {record.warnings.length > 0 && (
          <section className="print-avoid-break mt-6 rounded-md border border-[#E5C993] bg-[#FDF8EC] p-4">
            <h2 className="text-xs font-semibold text-[#8A5207]">
              {UI_TEXT.recommender.warningsHeading[language]}
            </h2>
            <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[#6E4309]">
              {record.warnings.map((w, idx) => (
                <li key={idx}>• {w.message[language]}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Ranked Table */}
        <section className="mt-8">
          <h2 className="text-sm font-bold text-[#143D25]">
            {UI_TEXT.report.rankedCrops[language]}
          </h2>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-y border-[#CBD4C9] bg-[#F4F6F3] text-[#2F4136]">
                  <th className="py-2.5 pl-2 pr-2 font-semibold w-12">
                    {UI_TEXT.report.rankCol[language]}
                  </th>
                  <th className="py-2.5 px-2 font-semibold w-44">
                    {UI_TEXT.report.cropCol[language]}
                  </th>
                  <th className="py-2.5 px-2 font-semibold text-right w-20">
                    {UI_TEXT.report.scoreCol[language]}
                  </th>
                  <th className="py-2.5 pl-3 pr-2 font-semibold">
                    {UI_TEXT.report.explanationCol[language]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E8E2]">
                {topCrops.map((res, idx) => {
                  const crop = getCropById(res.cropId);
                  return (
                    <tr key={res.cropId} className="print-avoid-break align-top">
                      <td className="py-3 pl-2 pr-2 font-mono font-semibold text-[#4B5D52] tabular-nums">
                        #{idx + 1}
                      </td>
                      <td className="py-3 px-2">
                        <div className="font-bold text-[#111827]">{res.cropName.en}</div>
                        <div className="font-kannada text-[#2E4236]">{res.cropName.kn}</div>
                        <div className="italic text-[11px] text-[#5C6F62]">{res.scientificName}</div>
                      </td>
                      <td className="py-3 px-2 text-right font-mono text-sm font-bold text-[#143D25] tabular-nums">
                        {res.totalScore}/100
                      </td>
                      <td className="py-3 pl-3 pr-2 leading-relaxed text-[#2F4136]">
                        <p>{res.reasons.slice(0, 3).map((r) => r[language]).join(' ')}</p>
                        {res.cautions.length > 0 && (
                          <p className="mt-1 text-[#8A5207]">
                            {res.cautions[0][language]}
                          </p>
                        )}
                        {crop && (
                          <p className="mt-1 text-[11px] text-[#5C6F62] tabular-nums">
                            pH {crop.phMin}–{crop.phMax} · {crop.tempMin}–{crop.tempMax}°C ·{' '}
                            {crop.rainfallMin}–{crop.rainfallMax} mm · {crop.durationDays}
                          </p>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer Disclaimer */}
        <footer className="mt-8 border-t border-[#DDE2DA] pt-4 text-[11px] leading-relaxed text-[#5C6F62]">
          <p>{UI_TEXT.report.footerDisclaimer[language]}</p>
          <p className="mt-2 font-mono text-[10px] text-[#7D8C82]">
            {UI_TEXT.recommender.weightsCaption[language]}
          </p>
        </footer>
      </article>
    </div>
  );
}
