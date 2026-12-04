import { use } from 'react'
import { LanguageContext } from './LanguageContext.tsx'

export function useLanguage() {
  const ctx = use(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de LanguageProvider')
  return ctx
}
