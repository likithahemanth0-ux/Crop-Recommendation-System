import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { INDIAN_STATES, KARNATAKA_DISTRICTS } from '../data/locations';
import { UI_TEXT } from '../data/translations';
import { FarmerProfile, Language } from '../types';
import { formatShortDate } from '../utils/storage';

interface ProfileViewProps {
  farmer: FarmerProfile;
  language: Language;
  onUpdate: (patch: Partial<Pick<FarmerProfile, 'name' | 'district' | 'state' | 'language'>>) => void;
}

export function ProfileView({ farmer, language, onUpdate }: ProfileViewProps) {
  const [name, setName] = useState(farmer.name);
  const [stateVal, setStateVal] = useState(farmer.state);
  const [district, setDistrict] = useState(farmer.district);
  const [prefLang, setPrefLang] = useState<Language>(farmer.language);
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    onUpdate({
      name: name.trim(),
      state: stateVal,
      district: district.trim() || 'Mandya',
      language: prefLang,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#143D25] sm:text-3xl">
          {UI_TEXT.profile.title[language]}
        </h1>
        <p className="mt-1.5 text-sm text-[#4B5D52]">
          {UI_TEXT.profile.subtitle[language]}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[#DDE2DA] bg-white p-6 sm:p-8 space-y-5"
      >
        {saved && (
          <div className="flex items-center gap-2 rounded-md border border-[#B9D8BF] bg-[#F2F8F3] px-4 py-3 text-sm font-medium text-[#14532D]">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            {UI_TEXT.profile.savedSuccess[language]}
          </div>
        )}

        <div>
          <label htmlFor="prof-email" className="block text-sm font-medium text-[#17281E]">
            {UI_TEXT.auth.email[language]}
          </label>
          <input
            id="prof-email"
            type="email"
            value={farmer.email}
            disabled
            className="mt-1.5 w-full rounded-md border border-[#DDE2DA] bg-[#F5F7F4] px-3.5 py-2.5 text-sm text-[#5C6F62]"
          />
        </div>

        <div>
          <label htmlFor="prof-name" className="block text-sm font-medium text-[#17281E]">
            {UI_TEXT.auth.fullName[language]}
          </label>
          <input
            id="prof-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-state" className="block text-sm font-medium text-[#17281E]">
              {UI_TEXT.auth.state[language]}
            </label>
            <select
              id="prof-state"
              value={stateVal}
              onChange={(e) => setStateVal(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none"
            >
              {INDIAN_STATES.map((st) => (
                <option key={st.value} value={st.value}>
                  {st.label[language]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prof-district" className="block text-sm font-medium text-[#17281E]">
              {UI_TEXT.auth.district[language]}
            </label>
            {stateVal === 'Karnataka' ? (
              <select
                id="prof-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none"
              >
                {KARNATAKA_DISTRICTS.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label[language]}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="prof-district"
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none"
              />
            )}
          </div>
        </div>

        <div>
          <label htmlFor="prof-lang" className="block text-sm font-medium text-[#17281E]">
            {UI_TEXT.auth.preferredLanguage[language]}
          </label>
          <select
            id="prof-lang"
            value={prefLang}
            onChange={(e) => setPrefLang(e.target.value as Language)}
            className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none"
          >
            <option value="en">English</option>
            <option value="kn">ಕನ್ನಡ (Kannada)</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ECEFE9] pt-5">
          <div className="text-xs text-[#5C6F62] tabular-nums">
            {UI_TEXT.profile.accountCreated[language]}: {formatShortDate(farmer.createdAt, language)}
          </div>
          <button
            type="submit"
            className="rounded-md bg-[#16522F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#143D25] transition-colors cursor-pointer"
          >
            {UI_TEXT.profile.saveBtn[language]}
          </button>
        </div>
      </form>

      <p className="text-xs leading-relaxed text-[#5C6F62]">
        {UI_TEXT.profile.storageNote[language]}
      </p>
    </div>
  );
}
