import { Navbar } from './components/Navbar.tsx'
import { Hero } from './components/Hero.tsx'
import { About } from './components/About.tsx'
import { Skills } from './components/Skills.tsx'
import { Projects } from './components/Projects.tsx'
import { Services } from './components/Services.tsx'
import { Contact } from './components/Contact.tsx'
import { useLanguage } from './i18n/useLanguage.ts'
import { profile } from './data/profile.ts'

export default function App() {
  const { t } = useLanguage()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <footer className="border-t border-white/10 bg-quinary px-4 py-6 text-center text-sm text-white/70">
        © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
      </footer>
    </>
  )
}
