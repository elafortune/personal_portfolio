import { useLanguage } from '../context/LanguageContext';
import { useLocalizedAbout } from '../hooks/useLocalizedData';
import { profile } from '../data/profiles';
import GainsChart from '../components/home/GainsChart';

function Hero() {
  const { t, lang } = useLanguage();
  const { aboutInfo } = useLocalizedAbout();

  return (
    <section id="home" className="on-pine bg-pine text-white">
      <div className="wrap py-10 md:py-14 lg:py-16 grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <h1 className="text-[2.35rem] sm:text-5xl lg:text-[3.3rem] leading-[1.05]">{profile[lang].title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-pine-pale max-w-[34rem]">{profile[lang].intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {profile.groups ? (
              profile.groups.map((group) => (
                <a key={group.id} href={`#${group.id}`} className="btn-sun">{group[lang].name}</a>
              ))
            ) : (
              <a href="#projects" className="btn-sun">{t('hero_see_projects')}</a>
            )}
            <a href={`mailto:${aboutInfo.email}`} className="btn-outline">{t('hero_write')}</a>
          </div>
          {!profile.groups && (
            <a href={import.meta.env.BASE_URL} className="tap mt-3 text-pine-pale underline underline-offset-4 hover:text-white transition-colors">
              {t('hero_overview')}
            </a>
          )}
          <div className="mt-10 flex items-center gap-4">
            <img src="/images/profile-480.webp" alt="" width="72" height="72" className="w-[72px] h-[72px] rounded-full object-cover" />
            <p className="leading-snug">
              <span className="block font-semibold">{t('hero_person')}</span>
              <span className="text-pine-pale">{t('hero_place')}</span>
            </p>
          </div>
        </div>
        <GainsChart />
      </div>
    </section>
  );
}

export default Hero;
