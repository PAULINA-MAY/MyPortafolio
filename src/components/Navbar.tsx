import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/useLanguage.ts'
import { useScrollSpy } from '../hooks/useScrollSpy.ts'
import { Icon } from './Icon.tsx'
import type { Lang } from '../i18n/translations.ts'

const links = ['home', 'about', 'skills', 'projects', 'services', 'contact'] as const

export function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const { ref: headerRef, active, scrolled } = useScrollSpy<HTMLElement>(links)

  const listRef = useRef<HTMLUListElement>(null)
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({})

  /** Coloca la píldora sobre el enlace activo (posición y ancho como variables CSS). */
  const measure = useCallback(() => {
    const list = listRef.current
    const item = itemRefs.current[active]
    if (!list || !item) return
    list.style.setProperty('--pill-x', `${item.offsetLeft}px`)
    list.style.setProperty('--pill-w', `${item.offsetWidth}px`)
  }, [active])

  useLayoutEffect(measure, [measure, lang])

  useEffect(() => {
    window.addEventListener('resize', measure)
    void document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const langButton = (code: Lang) => (
    <button
      type="button"
      onClick={() => setLang(code)}
      aria-pressed={lang === code}
      className={`rounded-full px-3 py-1 text-sm font-semibold uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light ${
        lang === code ? 'bg-accent-light text-primary' : 'text-white/80 hover:text-white'
      }`}
    >
      {code}
    </button>
  )

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? 'bg-primary/95 shadow-lg' : 'bg-primary/60'
      }`}
    >
      <nav
        aria-label="Principal"
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-[height] duration-300 sm:px-6 ${
          scrolled ? 'h-14' : 'h-20'
        }`}
      >
        <a href="#home" className="font-heading text-lg font-bold text-white">
          Fernanda<span className="text-accent-light">.</span>
        </a>

        <ul ref={listRef} className="relative hidden items-center gap-1 md:flex">
          <li aria-hidden="true" className="nav-pill pointer-events-none absolute left-0 top-1/2 h-9 rounded-full border border-accent-light/50 bg-white/10" />
          {links.map((id) => (
            <li key={id} ref={(el) => { itemRefs.current[id] = el }}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`relative block rounded-full px-3 py-2 text-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-accent-light ${
                  active === id ? 'text-white' : 'text-white/75'
                }`}
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
          <li role="group" aria-label={t.nav.language} className="ml-3 flex gap-1">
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
                aria-current={active === id ? 'location' : undefined}
                className={`block rounded-lg px-3 py-2 hover:bg-white/10 ${
                  active === id ? 'bg-white/10 text-white' : 'text-white/80'
                }`}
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

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-white/5">
        <div className="nav-progress h-full origin-left bg-gradient-to-r from-accent-light to-accent-2-light" />
      </div>
    </header>
  )
}
