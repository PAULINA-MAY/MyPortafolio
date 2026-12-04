import { useLanguage } from '../i18n/useLanguage.ts'
import { Section } from './Section.tsx'
import { Icon } from './Icon.tsx'

export function About() {
  const { t } = useLanguage()

  return (
    <Section id="about" title={t.about.title} flip>
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4 text-lg leading-relaxed text-white/90">
          <p>{t.about.summary1}</p>
          <p>{t.about.summary2}</p>
          <p>{t.about.summary3}</p>
          <p className="flex items-center gap-2 pt-2 font-semibold text-white">
            <Icon name="pin" className="h-5 w-5 text-accent-light" />
            {t.about.location}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <h3 className="text-xl font-bold text-white">{t.about.experienceTitle}</h3>
          <p className="mt-2 text-white/75">{t.about.experienceIntro}</p>
          <ul className="mt-4 space-y-2 text-white/90">
            {t.about.responsibilities.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent-2-light" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
