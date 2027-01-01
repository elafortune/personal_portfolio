import { useLanguage } from '../context/LanguageContext';
import { useLocalizedProjects } from '../hooks/useLocalizedData';
import { projectHref } from '../hooks/useHashRoute';
import { featuredProjects, otherProjects } from '../data/highlights';
import Figure from '../components/home/Figures';

function Projects() {
  const { t, lang } = useLanguage();
  const projects = useLocalizedProjects();
  const byId = (id) => projects.find((p) => p.id === id);

  return (
    <section id="projects" className="wrap py-16 md:py-24">
      <h2 className="section-title">{t('work_title')}</h2>
      <p className="mt-3 text-lg text-muted">{t('work_intro')}</p>

      <div className="mt-10 md:mt-14 space-y-14 md:space-y-20">
        {featuredProjects.map((item) => {
          const text = item[lang];
          const { liveUrl, githubUrl } = byId(item.id);
          return (
            <article key={item.id} className="grid lg:grid-cols-2 gap-7 lg:gap-14 items-center">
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
        })}
      </div>

      <h3 className="mt-20 md:mt-28 mb-5 text-2xl md:text-[1.75rem]">{t('more_title')}</h3>
      <ul className="border-b border-line">
        {otherProjects.map((item) => (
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
