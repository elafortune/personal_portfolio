import { useLanguage } from '../context/LanguageContext';
import { useLocalizedAbout } from '../hooks/useLocalizedData';
import { experienceHref, projectHref } from '../hooks/useHashRoute';
import { otherTools, shortTitle } from '../data/highlights';
import { profile } from '../data/profiles';

function Skills() {
  const { t, lang } = useLanguage();
  const { timeline } = useLocalizedAbout();
  const company = (id) => timeline.find((e) => e.id === id).organization;

  return (
    <section id="skills" className="wrap py-16 md:py-24">
      <h2 className="section-title max-w-2xl">{t('skills_heading')}</h2>
      <ul className="mt-10 border-b border-line">
        {profile.skills.map((group) => (
          <li key={group.en} className="border-t border-line py-5 grid md:grid-cols-[1fr_1.1fr_1.2fr] gap-x-8 gap-y-1">
            <h3 className="text-lg leading-snug">{group[lang]}</h3>
            <p className="text-muted">{group.tools}</p>
            <ul>
              {(group.experiences || []).map((id) => (
                <li key={id}><a href={experienceHref(id)} className="link inline-block py-1.5 md:py-0.5">{company(id)}</a></li>
              ))}
              {group.projects.map((id) => (
                <li key={id}><a href={projectHref(id)} className="link inline-block py-1.5 md:py-0.5">{shortTitle(id, lang)}</a></li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-muted"><span className="font-semibold text-ink">{t('skills_other')}</span> : {otherTools}</p>
    </section>
  );
}

export default Skills;
