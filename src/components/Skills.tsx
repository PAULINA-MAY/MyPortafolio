import { useLanguage } from '../i18n/useLanguage.ts'
import { useReveal } from '../hooks/useReveal.ts'
import { useCountUp } from '../hooks/useCountUp.ts'
import { skillCategories, type Skill } from '../data/skills.ts'
import { Section } from './Section.tsx'

function SkillRow({ skill, active }: { skill: Skill; active: boolean }) {
  const { t } = useLanguage()
  const value = useCountUp(skill.level, active)
  const label = skill.key ? t.skills.items[skill.key] : skill.name

  return (
    <li>
      <div className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-semibold text-accent-light" aria-hidden="true">
          {value}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={skill.level}
        className="h-2 overflow-hidden rounded-full bg-white/10"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-light to-accent-2-light transition-[width] duration-1000 ease-out motion-reduce:transition-none"
          style={{ width: active ? `${skill.level}%` : '0%' }}
        />
      </div>
    </li>
  )
}

export function Skills() {
  const { t } = useLanguage()
  const { ref, visible } = useReveal<HTMLDivElement>(0.2)

  return (
    <Section id="skills" title={t.skills.title}>
      <div ref={ref} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => (
          <article key={cat.id} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-accent-light/40 hover:bg-white/10">
            <h3 className="mb-4 text-lg font-bold text-white">{t.skills.categories[cat.id]}</h3>
            <ul className="space-y-3">
              {cat.skills.map((skill) => (
                <SkillRow key={skill.name} skill={skill} active={visible} />
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
