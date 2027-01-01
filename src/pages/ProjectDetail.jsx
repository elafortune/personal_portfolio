import { useEffect, useState } from 'react';
import ResearchSection from '../components/projects/ResearchSection';
import CodeSection from '../components/projects/CodeSection';
import TransmissionSection from '../components/projects/TransmissionSection';
import BeforeAfter from '../components/projects/BeforeAfter';
import { useLanguage } from '../context/LanguageContext';
import { featuredProjects, otherProjects } from '../data/highlights';
import { formatMonth } from '../utils/period';

const SECTIONS = [
  { id: 'presentation', labelKey: 'projectdetail_tab_presentation', field: 'research' },
  { id: 'code', labelKey: 'projectdetail_tab_code', field: 'code' },
  { id: 'resultats', labelKey: 'projectdetail_tab_results', field: 'transmission' },
];

function ProjectDetail({ project }) {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState('presentation');
  const sections = SECTIONS.filter((s) => project[s.field]);
  const featured = featuredProjects.find((p) => p.id === project.id);
  const other = otherProjects.find((p) => p.id === project.id);
  const result = featured ? featured[lang].value : other?.[lang].result;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
        else if (e.target.id === 'presentation' && e.boundingClientRect.top > 0) setActive('presentation');
      }),
      { rootMargin: '-30% 0px -60% 0px' }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <article>
      <div className="bg-mist">
        <div className="wrap py-8 md:py-12">
          <a href="#projects" className="link tap">{t('projectdetail_back_full')}</a>
          <h1 className="mt-4 text-3xl md:text-[2.6rem] leading-[1.12] max-w-4xl">{project.title}</h1>
          {result && <p className="mt-5 text-xl font-semibold text-leaf max-w-3xl">{result}</p>}
          <p className="mt-4 max-w-3xl text-muted">{project.shortDescription}</p>
          <p className="mt-5 max-w-3xl text-base text-muted">
            {project.technologies.join(', ')}
            <span className="block first-letter:uppercase">{formatMonth(project.date, lang)}</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6">
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link tap">{t('work_demo')}</a>}
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="link tap">{t('code_view_source')}</a>}
          </div>
        </div>
      </div>

      <div className="sticky top-[68px] z-30 bg-white border-b border-line">
        <div className="wrap flex gap-6 sm:gap-9">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              aria-current={active === section.id ? 'true' : undefined}
              onClick={() => document.getElementById(section.id)?.scrollIntoView()}
              className={`min-h-[48px] border-b-[3px] transition-colors ${
                active === section.id ? 'font-semibold border-leaf' : 'text-muted border-transparent hover:text-ink'
              }`}
            >
              {t(section.labelKey)}
            </button>
          ))}
        </div>
      </div>

      <div className="wrap py-12 md:py-16">
        {project.id === 'object-removal-diffusion' && <div className="mb-16"><BeforeAfter /></div>}
        <ResearchSection project={project} />
        <CodeSection project={project} />
        <TransmissionSection project={project} />
      </div>
    </article>
  );
}

export default ProjectDetail;
