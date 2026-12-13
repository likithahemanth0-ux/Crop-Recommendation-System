import { Language } from '../types';

interface LanguageToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
  compact?: boolean;
}

export function LanguageToggle({ language, onChange, compact = false }: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-md border border-[#D4DCD1] bg-[#F2F5F0] p-0.5 shrink-0"
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'en'
            ? 'bg-[#16522F] text-white'
            : 'text-[#314438] hover:text-[#16522F]'
        } ${compact ? 'px-2 py-0.5' : ''}`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('kn')}
        className={`rounded px-2.5 py-1 text-xs font-semibold font-kannada transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'kn'
            ? 'bg-[#16522F] text-white'
            : 'text-[#314438] hover:text-[#16522F]'
        } ${compact ? 'px-2 py-0.5' : ''}`}
      >
        ಕನ್ನಡ
      </button>
    </div>
  );
}
