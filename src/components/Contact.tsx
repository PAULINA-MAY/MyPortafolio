import { useState, type FormEvent } from 'react'
import { useLanguage } from '../i18n/useLanguage.ts'
import { profile } from '../data/profile.ts'
import { Section } from './Section.tsx'
import { Icon } from './Icon.tsx'

type Status = 'idle' | 'sending' | 'success' | 'error' | 'notConfigured'
type Errors = Partial<Record<'name' | 'email' | 'message', 'required' | 'invalidEmail'>>

const formspreeId = import.meta.env.VITE_FORMSPREE_ID as string | undefined

const fieldClass =
  'mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-white backdrop-blur focus:border-accent-light focus:outline-2 focus:outline-accent-light'

export function Contact() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const next: Errors = {}
    if (!name) next.name = 'required'
    if (!email) next.email = 'required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'invalidEmail'
    if (!message) next.message = 'required'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    if (!formspreeId) {
      setStatus('notConfigured')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const statusText =
    status === 'success'
      ? t.contact.success
      : status === 'error'
        ? t.contact.error
        : status === 'notConfigured'
          ? t.contact.notConfigured
          : ''

  const field = (id: 'name' | 'email' | 'message', label: string, type = 'text') => (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-white">
        {label}
      </label>
      {id === 'message' ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          aria-invalid={!!errors[id]}
          aria-describedby={errors[id] ? `${id}-error` : undefined}
          className={fieldClass}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          autoComplete={id}
          aria-invalid={!!errors[id]}
          aria-describedby={errors[id] ? `${id}-error` : undefined}
          className={fieldClass}
        />
      )}
      {errors[id] && (
        <p id={`${id}-error`} className="mt-1 text-sm text-accent-light">
          {t.contact[errors[id]]}
        </p>
      )}
    </div>
  )

  return (
    <Section id="contact" title={t.contact.title} flip>
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-lg">{t.contact.intro}</p>
          <ul className="mt-6 space-y-4">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 hover:text-accent-light">
                <Icon name="mail" className="h-6 w-6 text-accent-light" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-accent-light">
                <Icon name="github" className="h-6 w-6 text-accent-light" /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-accent-light">
                <Icon name="linkedin" className="h-6 w-6 text-accent-light" /> LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {field('name', t.contact.name)}
          {field('email', t.contact.email, 'email')}
          {field('message', t.contact.message)}
          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-accent-light px-8 py-3 font-semibold text-primary transition hover:bg-accent-2-light disabled:opacity-60"
          >
            {status === 'sending' ? t.contact.sending : t.contact.send}
          </button>
          <p role="status" aria-live="polite" className={status === 'success' ? 'text-green-300' : 'text-accent-light'}>
            {statusText}
          </p>
        </form>
      </div>
    </Section>
  )
}
