import { useLanguage } from '../context/LanguageContext';
import { useLocalizedProjects } from '../hooks/useLocalizedData';
import { projectHref } from '../hooks/useHashRoute';
import { profile } from '../data/profiles';
import Figure from '../components/home/Figures';

function FeaturedProject({ item }) {
  const { t, lang } = useLanguage();
  const text = item[lang];
  const { liveUrl, githubUrl } = useLocalizedProjects().find((p) => p.id === item.id);

  return (
    <article className="grid lg:grid-cols-2 gap-7 lg:gap-14 items-center">
      <div>
        <h3 className="text-2xl md:text-[1.75rem] leading-tight">
          <a href={projectHref(item.id)} className="hover:text-leaf transition-colors">{text.title}</a>
        </h3>
        <dl className="mt-5 space-y-3">
          {['problem', 'approach', 'value'].map((key) => (
            <div key={key} className="sm:grid sm:grid-cols-[6.5rem_1fr]">
              <dt className="font-semibold">{t(`work_${key}`)}</dt>
              <dd className={key === 'value' ? 'font-semibold text-leaf' : 'text-muted'}>{text[key]}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-base text-muted">{text.stack}</p>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <a href={projectHref(item.id)} className="link tap">{t('work_read')}</a>
          {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="link tap">{t('work_demo')}</a>}
          {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="link tap">{t('work_code')}</a>}
        </div>
      </div>
      <Figure name={item.figure} />
    </article>
  );
}

const FeaturedList = ({ items }) => (
  <div className="mt-10 md:mt-14 space-y-14 md:space-y-20">
    {items.map((item) => <FeaturedProject key={item.id} item={item} />)}
  </div>
);

function Projects() {
  const { t, lang } = useLanguage();

  return (
    <section id="projects" className="wrap py-16 md:py-24">
      {profile.groups ? (
        profile.groups.map((group, i) => (
          <section key={group.id} id={group.id} className={i ? 'mt-16 md:mt-24 pt-16 md:pt-24 border-t border-line' : ''}>
            <h2 className="section-title">{group[lang].name}</h2>
            <p className="mt-3 text-lg text-muted max-w-[42rem]">{group[lang].intro}</p>
            <FeaturedList items={group.featured} />
            <a href={`?profil=${group.profil}`} className="btn-leaf mt-10 md:mt-14">{group[lang].more}</a>
          </section>
        ))
      ) : (
        <>
          <h2 className="section-title">{profile[lang].workTitle}</h2>
          <p className="mt-3 text-lg text-muted">{t('work_intro')}</p>
          <FeaturedList items={profile.featured} />
        </>
      )}

      <h3 className="mt-20 md:mt-28 mb-5 text-2xl md:text-[1.75rem]">{t('more_title')}</h3>
      <ul className="border-b border-line">
        {profile.others.map((item) => (
          <li key={item.id} className="border-t border-line">
            <a
              href={projectHref(item.id)}
              className="group grid md:grid-cols-[7rem_1fr_1.15fr] gap-x-6 gap-y-0.5 py-4 md:items-baseline hover:bg-mist transition-colors -mx-3 px-3"
            >
              <span className="order-2 md:order-1 text-base text-muted hidden md:block">{item[lang].domain}</span>
              <span className="order-1 md:order-2 font-semibold group-hover:text-leaf transition-colors">{item[lang].title}</span>
              <span className="order-3 text-base text-muted">{item[lang].result}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;
