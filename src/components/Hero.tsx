import { useLanguage } from '../i18n/useLanguage.ts'
import { profile } from '../data/profile.ts'
import { Icon } from './Icon.tsx'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="flex min-h-screen items-center bg-gradient-to-br from-navy via-dark-blue to-navy px-4 pt-16 text-white sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-3 text-lg text-orange">{t.hero.greeting}</p>
        <h1 id="home-title" className="text-5xl font-black sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-2xl font-medium text-coral sm:text-3xl">{t.hero.role}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{t.hero.description}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-coral px-7 py-3 font-semibold text-white transition hover:bg-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.hero.viewProjects}
          </a>
          <a
            href="#contact"
            className="rounded-full border-2 border-white/70 px-7 py-3 font-semibold transition hover:bg-white hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.hero.contactMe}
          </a>
          <a
            href={profile.cv}
            download
            className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-orange transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Icon name="download" className="h-5 w-5" />
            {t.hero.downloadCv}
          </a>
        </div>
      </div>
    </section>
  )
}
