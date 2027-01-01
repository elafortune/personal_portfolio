import { lazy, Suspense, useEffect } from 'react'
import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import Hero from './pages/Hero'
import Projects from './pages/Projects'
import Method from './pages/Method'
import Skills from './pages/Skills'
import About from './pages/About'
import Contact from './pages/Contact'
import { useHashRoute } from './hooks/useHashRoute'
import { profile } from './data/profiles'
import { useLanguage } from './context/LanguageContext'
import { useLocalizedProjects, useLocalizedAbout } from './hooks/useLocalizedData'

const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const ExperienceDetail = lazy(() => import('./pages/ExperienceDetail'))

function App() {
  const { page, id } = useHashRoute()
  const { t, lang } = useLanguage()
  const projects = useLocalizedProjects()
  const { timeline } = useLocalizedAbout()

  const project = page === 'projets' ? projects.find((p) => p.id === id) : null
  const experience = page === 'parcours' ? timeline.find((e) => e.id === id) : null
  const pageTitle = project?.title || experience?.organization

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | Emerick Lafortune` : `Emerick Lafortune, ${profile[lang].role}`
  }, [pageTitle, lang])

  return (
    <>
      <Navigation />
      <main id="main">
        {page === 'home' ? (
          <>
            <Hero />
            {profile.missionsFirst && <About part="missions" />}
            <Projects />
            <Method />
            <Skills />
            <About part={profile.missionsFirst ? 'background' : 'all'} />
          </>
        ) : (
          <Suspense fallback={<div className="min-h-screen" />}>
            {project && <ProjectDetail key={id} project={project} />}
            {experience && <ExperienceDetail key={id} experience={experience} />}
            {!project && !experience && (
              <div className="wrap py-24 min-h-[60vh]">
                <h1 className="section-title">{t('not_found')}</h1>
                <a href="#projects" className="link tap mt-4">{t('projectdetail_back_full')}</a>
              </div>
            )}
          </Suspense>
        )}
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
