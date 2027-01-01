import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';

function BeforeAfter({ bare = false }) {
  const { t } = useLanguage();
  const [position, setPosition] = useState(75);

  return (
    <div className="max-w-2xl">
      <div className="relative aspect-[640/466] overflow-hidden select-none has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-leaf">
        <img src="/images/projects/object-removal-after.webp" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <img
          src="/images/projects/object-removal-before.webp"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <span className="absolute left-3 bottom-3 bg-ink text-white text-sm px-2.5 py-1">{t('compare_before')}</span>
        <span className="absolute right-3 bottom-3 bg-ink text-white text-sm px-2.5 py-1">{t('compare_after')}</span>
        <div className="absolute inset-y-0 w-1 -ml-0.5 bg-white pointer-events-none" style={{ left: `${position}%` }}>
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-ink flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={t('compare_label')}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-pan-y"
        />
      </div>
      {!bare && <p className="mt-3 text-base text-muted">{t('compare_caption')}</p>}
    </div>
  );
}

export default BeforeAfter;
