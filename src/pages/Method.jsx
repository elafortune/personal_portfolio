import { useLanguage } from '../context/LanguageContext';
import { projectHref } from '../hooks/useHashRoute';
import { methodPoints, shortTitle } from '../data/highlights';

function Method() {
  const { t, lang } = useLanguage();

  return (
    <section id="method" className="bg-mist">
      <div className="wrap py-16 md:py-24 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
        <div>
          <h2 className="section-title">{t('method_title')}</h2>
          <p className="mt-3 text-lg text-muted">{t('method_intro')}</p>
        </div>
        <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
          {methodPoints.map((point) => (
            <li key={point.id}>
              <h3 className="text-xl leading-snug">{point[lang].title}</h3>
              <p className="mt-2 text-muted">{point[lang].proof}</p>
              <a href={projectHref(point.id)} className="link tap mt-1" aria-label={`${t('method_link')} : ${shortTitle(point.id, lang)}`}>
                {t('method_link')}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Method;
