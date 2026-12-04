import { useLanguage } from '../i18n/useLanguage.ts'
import { projects } from '../data/projects.ts'
import { Section } from './Section.tsx'
import { Icon } from './Icon.tsx'

export function Projects() {
  const { t } = useLanguage()

  return (
    <Section id="projects" title={t.projects.title}>
      <div className="grid gap-8 lg:grid-cols-3">
        {projects.map((project) => {
          const copy = t.projects.items[project.id]
          return (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${t.projects.preview}: ${copy.title}`}
                  loading="lazy"
                  width={640}
                  height={360}
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`${t.projects.preview}: ${copy.title}`}
                  className="flex aspect-video items-center justify-center bg-gradient-to-br from-navy to-dark-blue text-white/60"
                >
                  <Icon name="fullstack" className="h-12 w-12 transition group-hover:scale-110 group-hover:text-orange" />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-navy">{copy.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{copy.description}</p>

                <h4 className="mt-4 text-sm font-bold uppercase tracking-wide text-coral">
                  {t.projects.functionalities}
                </h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  {copy.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <h4 className="mt-4 text-sm font-bold uppercase tracking-wide text-coral">
                  {t.projects.technologies}
                </h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded-full bg-navy/10 px-3 py-1 text-xs font-semibold text-navy">
                      {tech}
                    </li>
                  ))}
                </ul>

                {(project.repo || project.demo) && (
                  <div className="mt-auto flex gap-4 pt-6">
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-coral hover:text-orange"
                      >
                        <Icon name="github" className="h-5 w-5" /> {t.projects.code}
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-coral hover:text-orange"
                      >
                        <Icon name="external" className="h-5 w-5" /> {t.projects.demo}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
