import { measuredGains } from '../../data/highlights';
import { projectHref } from '../../hooks/useHashRoute';
import { useLanguage } from '../../context/LanguageContext';

const pct = (value, row) => `${(value / Math.max(row.before, row.after)) * 100}%`;

function GainsChart() {
  const { t, lang } = useLanguage();

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-2">
        <h2 className="text-xl">{t('gains_title')}</h2>
        <p className="flex items-center gap-4 text-sm text-pine-pale" aria-hidden="true">
          <span className="flex items-center gap-2"><span className="w-4 h-2 bg-pine-pale/50" />{t('gains_before')}</span>
          <span className="flex items-center gap-2"><span className="w-4 h-2 bg-sun" />{t('gains_after')}</span>
        </p>
      </div>
      <ul>
        {measuredGains.map((row, i) => {
          const text = row[lang];
          return (
            <li key={row.id} className="border-t border-pine-light">
              <a href={projectHref(row.id)} className="group grid grid-cols-[1fr_auto] gap-x-5 py-3 -mx-3 px-3 hover:bg-pine-light transition-colors">
                <span className="min-w-0">
                  <span className="block text-[0.95rem] leading-snug mb-2">
                    <span className="font-semibold">{text.domain}.</span>{' '}
                    <span className="text-pine-pale">{text.metric}</span>
                  </span>
                  <span className="grid grid-cols-[1fr_4.25rem] items-center gap-x-3 gap-y-1 text-sm leading-none tnum">
                    <span className="h-2 bg-pine-pale/50" style={{ width: pct(row.before, row) }} />
                    <span className="text-pine-pale"><span className="sr-only">{t('gains_before')} </span>{text.before}</span>
                    <span
                      className="h-2 bg-sun bar-result"
                      style={{ width: pct(row.after, row), '--from': pct(row.before, row), animationDelay: `${300 + i * 110}ms` }}
                    />
                    <span><span className="sr-only">{t('gains_after')} </span>{text.after}</span>
                  </span>
                </span>
                <span className="self-center w-[4.9rem] text-right text-2xl font-semibold text-sun tnum whitespace-nowrap">{text.effect}</span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="border-t border-pine-light pt-3 text-sm text-pine-pale">{t('gains_note')}</p>
    </div>
  );
}

export default GainsChart;
