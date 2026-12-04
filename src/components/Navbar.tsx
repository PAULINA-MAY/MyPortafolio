import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/useLanguage.ts'
import { Icon } from './Icon.tsx'
import type { Lang } from '../i18n/translations.ts'

const links = ['home', 'about', 'skills', 'projects', 'services', 'contact'] as const

export function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const langButton = (code: Lang) => (
    <button
      type="button"
      onClick={() => setLang(code)}
      aria-pressed={lang === code}
      className={`rounded-full px-3 py-1 text-sm font-semibold uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral ${
        lang === code ? 'bg-coral text-white' : 'text-white/80 hover:text-white'
      }`}
    >
      {code}
    </button>
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? 'bg-navy shadow-lg' : 'bg-navy/80 backdrop-blur'
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="font-heading text-lg font-bold text-white">
          Fernanda<span className="text-coral">.</span>
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="text-sm text-white/85 transition hover:text-orange">
                {t.nav[id]}
              </a>
            </li>
          ))}
          <li role="group" aria-label={t.nav.language} className="flex gap-1">
            {langButton('es')}
            {langButton('en')}
          </li>
        </ul>

        <button
          type="button"
          className="text-white md:hidden"
          aria-label={t.nav.menu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="space-y-1 border-t border-white/10 px-4 pb-4 md:hidden">
          {links.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-white/90 hover:bg-white/10"
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
          <li role="group" aria-label={t.nav.language} className="flex gap-1 px-3 pt-2">
            {langButton('es')}
            {langButton('en')}
          </li>
        </ul>
      )}
    </header>
  )
}
