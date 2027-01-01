import { useLanguage } from '../context/LanguageContext';
import { useLocalizedAbout } from '../hooks/useLocalizedData';

function Contact() {
  const { t } = useLanguage();
  const { aboutInfo } = useLocalizedAbout();

  return (
    <section id="contact" className="on-pine bg-pine text-white">
      <div className="wrap py-16 md:py-24">
        <h2 className="section-title max-w-2xl">{t('contact_heading')}</h2>
        <p className="mt-4 text-lg text-pine-pale">{t('contact_text')}</p>
        <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <a href={`mailto:${aboutInfo.email}`} className="btn-sun break-all">{aboutInfo.email}</a>
          <a href={aboutInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">LinkedIn</a>
          <a href={aboutInfo.resume} target="_blank" rel="noopener noreferrer" className="btn-outline">{t('contact_cv')}</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
