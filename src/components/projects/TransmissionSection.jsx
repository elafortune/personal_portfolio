import { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

function TransmissionSection({ project }) {
  const { t } = useLanguage();
  const { transmission } = project;
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => { if (e.key === 'Escape') setLightbox(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  if (!transmission) return null;

  return (
    <section id="resultats" className="scroll-mt-36">
      <h2 className="text-2xl md:text-3xl mb-8">{t('projectdetail_tab_results')}</h2>

      {transmission.liveUrl ? (
        <div className="on-pine bg-pine text-white p-6 md:p-10">
          <p className="max-w-3xl">{transmission.liveDescription}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={transmission.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-sun">
              {t('projectdetail_view_live')}
            </a>
            {transmission.secondaryLink && (
              <a href={transmission.secondaryLink.url} target="_blank" rel="noopener noreferrer" className="btn-outline py-2">
                {transmission.secondaryLink.label}
              </a>
            )}
          </div>
          {transmission.secondaryLink?.description && (
            <p className="mt-4 max-w-3xl text-base text-pine-pale">{transmission.secondaryLink.description}</p>
          )}
          <p className="mt-4 text-base text-pine-pale">{transmission.hostLabel || t('transmission_deployed_default')}</p>
        </div>
      ) : (
        <div className="max-w-3xl space-y-4">
          <h3 className="text-xl">{t('transmission_deliverables_title')}</h3>
          {transmission.visualDescription.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      )}

      {transmission.images && transmission.images.length > 0 && (
        <div className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {transmission.images.map((img, i) => (
              <figure
                key={i}
                className="border border-line overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(img)}
                  className="block w-full group relative cursor-zoom-in"
                  aria-label={`${t('transmission_enlarge_alt')}: ${img.caption}`}
                >
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-auto block"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                    </svg>
                  </div>
                </button>
                <figcaption className="px-5 py-4 text-muted text-base border-t border-line">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-ink/95 flex items-center justify-center p-4 md:p-10"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label={t('transmission_close_alt')}
            className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <figure
            className="max-w-5xl max-h-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <figcaption className="text-white text-base text-center mt-4 max-w-2xl">
              {lightbox.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

export default TransmissionSection;
