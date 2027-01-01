import { useLanguage } from '../context/LanguageContext';
import { useLocalizedAbout } from '../hooks/useLocalizedData';
import { experienceHref } from '../hooks/useHashRoute';
import { clientSites } from '../data/highlights';
import { profile } from '../data/profiles';
import { formatPeriod } from '../utils/period';

const MAIN = ['exp-mbda', 'exp-1', 'exp-2'];

// part: 'all', or 'missions' / 'background' when the version shows the missions right after the hero
function About({ part = 'all' }) {
  const { t, lang } = useLanguage();
  const { timeline, certifications, languages } = useLocalizedAbout();
  const main = timeline.filter((e) => MAIN.includes(e.id));
  const others = timeline.filter((e) => !MAIN.includes(e.id));

  return (
    <section id={part === 'background' ? 'background' : 'about'} className="bg-mist">
      <div className="wrap py-16 md:py-24">
        {part !== 'background' && (
          <>
            <h2 className="section-title">{t(part === 'missions' ? 'path_missions' : 'path_title')}</h2>

            <div className="mt-10 grid lg:grid-cols-3 gap-10 lg:gap-12">
              {main.map((item) => (
                <article key={item.id} className="border-t-4 border-leaf pt-5">
                  <h3 className="text-2xl">{item.organization}</h3>
                  <p className="font-semibold mt-1 leading-snug">{item.title}</p>
                  <p className="text-base text-muted mt-1">{formatPeriod(item, lang)}</p>
                  <p className="mt-3 text-muted">{profile[lang].missions[item.id]}</p>
                  <a href={experienceHref(item.id)} className="link tap mt-1" aria-label={`${t('path_detail')} ${item.organization}`}>
                    {t('path_detail')}
                  </a>
                </article>
              ))}
            </div>
          </>
        )}

        {part !== 'missions' && (
          <>
            <div className={`${part === 'all' ? 'mt-14 md:mt-20 ' : ''}grid lg:grid-cols-[1.9fr_1fr] gap-12 lg:gap-16`}>
              <div>
                <h3 className="text-xl mb-4">{t('path_also')}</h3>
                <ul className="border-b border-line">
                  {others.map((item) => (
                    <li key={item.id} className="border-t border-line">
                      <a href={experienceHref(item.id)} className="group block py-3.5 sm:grid sm:grid-cols-[1fr_auto] gap-x-6">
                        <span>
                          <span className="block font-semibold group-hover:text-leaf transition-colors">{item.organization}</span>
                          <span className="block text-base text-muted">{item.title}</span>
                        </span>
                        <span className="text-base text-muted tnum">
                          {[...new Set([item.startDate.slice(0, 4), item.endDate.slice(0, 4)])].join('-')}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="space-y-5 text-muted">
                <div>
                  <dt className="font-semibold text-ink">{t('path_languages')}</dt>
                  {languages.map((l) => <dd key={l.name}>{l.name}, {l.level.toLowerCase()}</dd>)}
                </div>
                <div>
                  <dt className="font-semibold text-ink">{t('path_certifications')}</dt>
                  {certifications.map((c) => <dd key={c.id}>{c.name}, {c.issuer}</dd>)}
                </div>
                <div>
                  <dt className="font-semibold text-ink">{t('path_chess')}</dt>
                  <dd>{t('path_chess_text')}</dd>
                </div>
              </dl>
            </div>

            <div id="web-creation" className="mt-14 border-t border-line pt-8">
              <h3 className="text-xl">{t('sites_title')}</h3>
              <p className="mt-1 text-muted">{t('sites_text')}</p>
              <div className="mt-1 flex flex-wrap gap-x-7">
                {clientSites.map((site) => (
                  <a key={site.url} href={site.url} target="_blank" rel="noopener noreferrer" className="link tap">{site.name}</a>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default About;
