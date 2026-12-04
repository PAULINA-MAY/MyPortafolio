import { useLanguage } from '../i18n/useLanguage.ts'
import { serviceIds } from '../data/services.ts'
import { Section } from './Section.tsx'
import { Icon } from './Icon.tsx'

export function Services() {
  const { t } = useLanguage()

  return (
    <Section id="services" title={t.services.title}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {serviceIds.map((id) => (
          <article
            key={id}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent-light/40 hover:bg-white/10"
          >
            <div className="mb-4 inline-flex rounded-xl bg-white/10 p-3 text-accent-light">
              <Icon name={id} className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-bold text-white">{t.services.items[id].title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">{t.services.items[id].description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
