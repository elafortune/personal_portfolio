import CodeBlock from './CodeBlock';
import { useLanguage } from '../../context/LanguageContext';

function CodeSection({ project }) {
  const { t } = useLanguage();
  const { code } = project;
  if (!code) return null;

  return (
    <section id="code" className="mb-20 scroll-mt-36">
      <h2 className="text-2xl md:text-3xl mb-8">{t('projectdetail_tab_code')}</h2>

      <div className="space-y-6">
        {code.highlights.map((highlight, i) => (
          <CodeBlock key={i} {...highlight} />
        ))}
      </div>
    </section>
  );
}

export default CodeSection;
