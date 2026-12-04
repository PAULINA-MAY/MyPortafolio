import { useLanguage } from '../i18n/useLanguage.ts'
import { useTypewriter } from '../hooks/useTypewriter.ts'
import { profile } from '../data/profile.ts'
import { Icon } from './Icon.tsx'
import { FuturisticBackground } from './FuturisticBackground.tsx'

export function Hero() {
  const { t } = useLanguage()
  const { typed } = useTypewriter(profile.name)

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-primary via-secondary to-tertiary px-4 pt-16 text-white sm:px-6"
    >
      <FuturisticBackground />

      <div className="relative mx-auto w-full max-w-6xl">
        <p className="hero-fade mb-3 text-lg text-accent-2-light">{t.hero.greeting}</p>
        <h1 id="home-title" className="text-5xl font-black sm:text-7xl">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden="true">
            {typed}
            <span className="hero-caret ml-1 inline-block h-[0.85em] w-1 translate-y-1 bg-accent-light" />
          </span>
        </h1>
        <p className="hero-fade mt-3 text-2xl font-medium text-accent-light sm:text-3xl">{t.hero.role}</p>
        <p className="hero-fade mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{t.hero.description}</p>

        <div className="hero-fade mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-accent-light px-7 py-3 font-semibold text-primary transition hover:bg-accent-2-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.hero.viewProjects}
          </a>
          <a
            href="#contact"
            className="rounded-full border-2 border-white/70 px-7 py-3 font-semibold transition hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.hero.contactMe}
          </a>
          <a
            href={profile.cv}
            download
            className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-accent-2-light transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Icon name="download" className="h-5 w-5" />
            {t.hero.downloadCv}
          </a>
        </div>
      </div>
    </section>
  )
}
