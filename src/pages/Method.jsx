import { useLanguage } from '../context/LanguageContext';
import { experienceHref, projectHref } from '../hooks/useHashRoute';
import { shortTitle } from '../data/highlights';
import { profile } from '../data/profiles';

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
          {profile.method.map((point) => (
            <li key={point.en.title}>
              <h3 className="text-xl leading-snug">{point[lang].title}</h3>
              <p className="mt-2 text-muted">{point[lang].proof}</p>
              <a href={point.project ? projectHref(point.project) : experienceHref(point.experience)} className="link tap mt-1" aria-label={point.project ? `${t('method_link')} : ${shortTitle(point.project, lang)}` : undefined}>
                {t(point.project ? 'method_link' : 'path_detail')}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Method;
