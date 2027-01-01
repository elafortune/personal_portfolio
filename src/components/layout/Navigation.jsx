import { useState } from 'react';
import { NAV_LINKS } from '../../data/constants';
import { useLanguage } from '../../context/LanguageContext';
import { useLocalizedAbout } from '../../hooks/useLocalizedData';
import LanguageSwitcher from '../common/LanguageSwitcher';

function Navigation() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const { aboutInfo } = useLocalizedAbout();
  const close = () => setOpen(false);

  return (
    <header className="on-pine sticky top-0 z-40 bg-pine text-white border-b border-pine-light">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-sun focus:text-ink focus:p-3 focus:z-50">
        {t('skip_to_content')}
      </a>
      <div className="wrap flex items-center justify-between h-[68px]">
        <a href="#home" onClick={close} className="tap font-semibold text-lg" style={{ fontStretch: '112%' }}>
          Emerick Lafortune
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-base">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={link.href} className="tap text-pine-pale hover:text-white transition-colors">
              {t(link.labelKey)}
            </a>
          ))}
          <a href={aboutInfo.resume} target="_blank" rel="noopener noreferrer" className="tap text-pine-pale hover:text-white transition-colors">
            {t('nav_cv')}
          </a>
          <LanguageSwitcher />
        </nav>

        <div className="flex items-center lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t(open ? 'nav_menu_close' : 'nav_menu_open')}
            className="w-11 h-11 -mr-2 flex items-center justify-center"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="lg:hidden wrap pb-4 border-t border-pine-light">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={link.href} onClick={close} className="block py-3 text-lg">
              {t(link.labelKey)}
            </a>
          ))}
          <a href={aboutInfo.resume} target="_blank" rel="noopener noreferrer" onClick={close} className="block py-3 text-lg">
            {t('contact_cv')}
          </a>
        </nav>
      )}
    </header>
  );
}

export default Navigation;
