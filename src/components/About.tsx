import { useLanguage } from '../i18n/useLanguage.ts'
import { Section } from './Section.tsx'
import { Icon } from './Icon.tsx'

export function About() {
  const { t } = useLanguage()

  return (
    <Section id="about" title={t.about.title}>
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4 text-lg leading-relaxed">
          <p>{t.about.summary1}</p>
          <p>{t.about.summary2}</p>
          <p>{t.about.summary3}</p>
          <p className="flex items-center gap-2 pt-2 font-semibold text-navy">
            <Icon name="pin" className="h-5 w-5 text-coral" />
            {t.about.location}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-6 shadow-sm">
          <h3 className="text-xl font-bold text-navy">{t.about.experienceTitle}</h3>
          <p className="mt-2 text-dark-blue/80">{t.about.experienceIntro}</p>
          <ul className="mt-4 space-y-2">
            {t.about.responsibilities.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
