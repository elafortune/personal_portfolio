import { useLanguage } from '../../context/LanguageContext';

const LANGS = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
];

function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex">
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          lang={code}
          onClick={() => setLang(code)}
          aria-label={label}
          aria-pressed={lang === code}
          className={`min-w-[44px] min-h-[44px] text-base transition-colors ${
            lang === code ? 'font-bold text-white' : 'text-pine-pale hover:text-white'
          }`}
        >
          {code === 'fr' ? 'Fr' : 'En'}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
