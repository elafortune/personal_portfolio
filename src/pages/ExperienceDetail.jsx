import { useLanguage } from '../context/LanguageContext';
import { formatPeriod } from '../utils/period';

function Points({ items }) {
  return (
    <ul className="list-disc pl-5 space-y-2.5 marker:text-leaf">
      {items.map((item) => <li key={item} className="pl-1">{item}</li>)}
    </ul>
  );
}

function ExperienceDetail({ experience }) {
  const { t, lang } = useLanguage();
  const { caseStudy, achievements } = experience;

  const blocks = caseStudy
    ? [
        ['context', <p key="c">{caseStudy.context}</p>],
        ['contribution', <p key="c">{caseStudy.contribution}</p>],
        ['challenge', <p key="c">{caseStudy.challenge}</p>],
        ['impact', <Points key="c" items={caseStudy.impact} />],
      ]
    : [['keypoints', <Points key="c" items={achievements} />]];

  return (
    <article>
      <div className="bg-mist">
        <div className="wrap py-8 md:py-12">
          <a href="#about" className="link tap">{t('experiencedetail_back_full')}</a>
          <h1 className="mt-4 text-3xl md:text-[2.6rem] leading-[1.12] max-w-4xl">{experience.organization}</h1>
          <p className="mt-3 text-xl font-semibold max-w-3xl">{experience.title}</p>
          <p className="mt-1 text-muted">{formatPeriod(experience, lang)}, {experience.location}</p>
          <p className="mt-5 max-w-3xl text-muted">{experience.description}</p>
          <p className="mt-5 max-w-3xl text-base text-muted">{experience.technologies.join(', ')}</p>
        </div>
      </div>
      <div className="wrap py-12 md:py-16 space-y-10 md:space-y-12">
        {blocks.map(([key, content]) => (
          <section key={key} className="grid md:grid-cols-[14rem_1fr] gap-x-10 gap-y-2">
            <h2 className="text-xl leading-snug">{t(`experiencedetail_${key}_title`)}</h2>
            <div className="max-w-[44rem]">{content}</div>
          </section>
        ))}
      </div>
    </article>
  );
}

export default ExperienceDetail;
