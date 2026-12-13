import { FormEvent, useState } from 'react';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { INDIAN_STATES, KARNATAKA_DISTRICTS } from '../data/locations';
import { UI_TEXT } from '../data/translations';
import { AppView, FarmerProfile, Language } from '../types';
import { loginFarmer, registerFarmer } from '../utils/storage';
import { LanguageToggle } from './LanguageToggle';

interface AuthViewProps {
  mode: 'login' | 'register';
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (view: AppView) => void;
  onAuthenticated: (profile: FarmerProfile) => void;
}

export function AuthView({
  mode,
  language,
  onLanguageChange,
  onNavigate,
  onAuthenticated,
}: AuthViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [stateVal, setStateVal] = useState('Karnataka');
  const [district, setDistrict] = useState('Mandya');
  const [prefLang, setPrefLang] = useState<Language>(language);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isRegister = mode === 'register';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (isRegister && !name.trim()) {
      setError(UI_TEXT.auth.errNameRequired[language]);
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError(UI_TEXT.auth.errEmailInvalid[language]);
      return;
    }
    if (password.length < 6) {
      setError(UI_TEXT.auth.errShortPassword[language]);
      return;
    }

    setSubmitting(true);
    try {
      if (isRegister) {
        const res = await registerFarmer({
          name,
          email,
          password,
          district,
          state: stateVal,
          language: prefLang,
        });
        if (!res.ok) {
          setError(
            res.error === 'email_exists'
              ? UI_TEXT.auth.errEmailExists[language]
              : UI_TEXT.auth.errEmailInvalid[language],
          );
          return;
        }
        onAuthenticated(res.profile);
      } else {
        const res = await loginFarmer(email, password);
        if (!res.ok) {
          setError(UI_TEXT.auth.errInvalidCreds[language]);
          return;
        }
        onAuthenticated(res.profile);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#344A3D] hover:text-[#143D25] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {UI_TEXT.nav.home[language]}
          </button>
          <LanguageToggle language={language} onChange={onLanguageChange} />
        </div>

        <div className="mt-8 grid overflow-hidden rounded-xl border border-[#DDE2DA] bg-white lg:grid-cols-12 items-stretch">
          {/* Left visual panel */}
          <div className="relative hidden lg:col-span-5 lg:block bg-[#143D25]">
            <img
              src="/src/assets/images/crop_ragi_millet_1797172760953.jpg"
              alt="Ragi millet field in Karnataka"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C2416]/90 via-[#0C2416]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="text-xs font-medium text-[#CFE5D3]">
                {UI_TEXT.fullTitle.en}
              </p>
              <p className="mt-1 font-kannada text-base font-semibold text-white">
                {UI_TEXT.fullTitle.kn}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#E1ECE3]">
                {UI_TEXT.auth.authLocalNote[language]}
              </p>
            </div>
          </div>

          {/* Form panel */}
          <div className="p-6 sm:p-10 lg:col-span-7">
            <h1 className="text-2xl font-bold text-[#143D25]">
              {isRegister ? UI_TEXT.auth.registerTitle[language] : UI_TEXT.auth.loginTitle[language]}
            </h1>
            <p className="mt-2 text-sm text-[#4B5D52]">
              {isRegister ? UI_TEXT.auth.registerSubtitle[language] : UI_TEXT.auth.loginSubtitle[language]}
            </p>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-md border border-[#E6B8B3] bg-[#FDF3F2] px-4 py-3 text-sm text-[#8F281E]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {isRegister && (
                <div>
                  <label htmlFor="auth-name" className="block text-sm font-medium text-[#17281E]">
                    {UI_TEXT.auth.fullName[language]}
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={UI_TEXT.auth.fullNamePlaceholder[language]}
                    className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.auth.email[language]}
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={UI_TEXT.auth.emailPlaceholder[language]}
                  className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-sm font-medium text-[#17281E]">
                  {UI_TEXT.auth.password[language]}
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={UI_TEXT.auth.passwordPlaceholder[language]}
                  className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                />
              </div>

              {isRegister && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="auth-state" className="block text-sm font-medium text-[#17281E]">
                      {UI_TEXT.auth.state[language]}
                    </label>
                    <select
                      id="auth-state"
                      value={stateVal}
                      onChange={(e) => setStateVal(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st.value} value={st.value}>
                          {st.label[language]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="auth-district" className="block text-sm font-medium text-[#17281E]">
                      {UI_TEXT.auth.district[language]}
                    </label>
                    {stateVal === 'Karnataka' ? (
                      <select
                        id="auth-district"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                      >
                        {KARNATAKA_DISTRICTS.map((d) => (
                          <option key={d.value} value={d.value}>
                            {d.label[language]}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id="auth-district"
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        placeholder={language === 'en' ? 'Enter district' : 'ಜಿಲ್ಲೆ ನಮೂದಿಸಿ'}
                        className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3.5 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                      />
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="auth-lang" className="block text-sm font-medium text-[#17281E]">
                      {UI_TEXT.auth.preferredLanguage[language]}
                    </label>
                    <select
                      id="auth-lang"
                      value={prefLang}
                      onChange={(e) => setPrefLang(e.target.value as Language)}
                      className="mt-1.5 w-full rounded-md border border-[#C9D2C7] bg-white px-3 py-2.5 text-sm text-[#17281E] focus:border-[#19683A] focus:outline-none focus:ring-1 focus:ring-[#19683A]"
                    >
                      <option value="en">English</option>
                      <option value="kn">ಕನ್ನಡ (Kannada)</option>
                    </select>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 w-full rounded-md bg-[#16522F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#143D25] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting
                  ? language === 'en'
                    ? 'Please wait...'
                    : 'ದಯವಿಟ್ಟು ನಿರೀಕ್ಷಿಸಿ...'
                  : isRegister
                    ? UI_TEXT.auth.submitRegister[language]
                    : UI_TEXT.auth.submitLogin[language]}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#4B5D52]">
              {isRegister ? UI_TEXT.auth.hasAccount[language] : UI_TEXT.auth.noAccount[language]}{' '}
              <button
                type="button"
                onClick={() => onNavigate(isRegister ? 'login' : 'register')}
                className="font-semibold text-[#16522F] hover:underline cursor-pointer"
              >
                {isRegister ? UI_TEXT.auth.goLogin[language] : UI_TEXT.auth.goRegister[language]}
              </button>
            </p>

            <p className="mt-6 border-t border-[#E6EAE4] pt-4 text-xs leading-relaxed text-[#5C6F62] lg:hidden">
              {UI_TEXT.auth.authLocalNote[language]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
