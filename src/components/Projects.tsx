import { useLanguage } from '../i18n/useLanguage.ts'
import { projects } from '../data/projects.ts'
import { Section } from './Section.tsx'
import { Icon } from './Icon.tsx'

export function Projects() {
  const { t } = useLanguage()

  return (
    <Section id="projects" title={t.projects.title} flip>
      <div className="grid gap-8 lg:grid-cols-3">
        {projects.map((project) => {
          const copy = t.projects.items[project.id]
          return (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-accent-light/40 hover:bg-white/10"
            >
              <div className="relative">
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
                    className="flex aspect-video items-center justify-center bg-gradient-to-br from-secondary to-tertiary text-white/60"
                  >
                    <Icon name="fullstack" className="h-12 w-12 transition group-hover:scale-110 group-hover:text-accent-2-light" />
                  </div>
                )}

                <span
                  className={`absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur-md ${
                    project.visibility === 'private'
                      ? 'border-accent-2-light/50 bg-primary/80 text-accent-2-light'
                      : 'border-accent-light/50 bg-primary/80 text-accent-light'
                  }`}
                >
                  <Icon
                    name={project.visibility === 'private' ? 'lock' : 'globe'}
                    className="h-4 w-4"
                  />
                  {t.projects.visibility[project.visibility]}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-white">{copy.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">{copy.description}</p>

                <h4 className="mt-4 text-sm font-bold uppercase tracking-wide text-accent-light">
                  {t.projects.functionalities}
                </h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/85">
                  {copy.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <h4 className="mt-4 text-sm font-bold uppercase tracking-wide text-accent-light">
                  {t.projects.technologies}
                </h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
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
                        className="inline-flex items-center gap-1 font-semibold text-accent-light hover:text-accent-2-light"
                      >
                        <Icon name="github" className="h-5 w-5" /> {t.projects.code}
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-accent-light hover:text-accent-2-light"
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
