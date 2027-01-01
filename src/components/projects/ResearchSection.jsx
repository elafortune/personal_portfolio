import FormulaBlock from './FormulaBlock';
import { useLanguage } from '../../context/LanguageContext';

function ResearchSection({ project }) {
  const { t } = useLanguage();
  const { research } = project;
  if (!research) return null;

  return (
    <section id="presentation" className="mb-20 scroll-mt-36">
      <h2 className="text-2xl md:text-3xl mb-8">{t('projectdetail_tab_presentation')}</h2>

      {research.objective && (
        <div className="mb-12 max-w-3xl">
          <h3 className="text-xl mb-4">
            {t('research_objective_title')}
          </h3>
          <div className="text-ink leading-relaxed space-y-4 ">
            {research.objective.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      )}

      {research.interest && (
        <div className="text-ink leading-relaxed space-y-4 mb-12 max-w-3xl">
          {research.interest.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      )}

      {research.formulas && research.formulas.length > 0 && (
        <div className="mb-4">
          <h3 className="text-xl mb-5">
            {t('research_math_title')}
          </h3>
          <div className="space-y-4">
            {research.formulas.map((formula, i) => (
              <FormulaBlock key={i} {...formula} />
            ))}
          </div>
        </div>
      )}

      {research.subsections && research.subsections.length > 0 && (
        <div className="space-y-12">
          {research.subsections.map((sub, i) => (
            <div key={i}>
              <h3 className="text-xl mb-4">
                {sub.title}
              </h3>
              <div className="text-ink leading-relaxed space-y-4 max-w-3xl mb-6">
                {sub.content.split('\n\n').map((paragraph, j) => (
                  <p key={j}>{paragraph}</p>
                ))}
              </div>
              {sub.formulas && sub.formulas.length > 0 && (
                <div className="space-y-4">
                  {sub.formulas.map((formula, j) => (
                    <FormulaBlock key={j} {...formula} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ResearchSection;
