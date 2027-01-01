import { useLanguage } from '../../context/LanguageContext';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-pine text-pine-pale text-base">
      <div className="wrap py-6 border-t border-pine-light">
        © {new Date().getFullYear()} Emerick Lafortune. {t('footer_rights')}
      </div>
    </footer>
  );
}

export default Footer;
