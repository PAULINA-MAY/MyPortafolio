import type { Translations } from '../i18n/translations.ts'

export type ServiceId = keyof Translations['services']['items']

export const serviceIds: ServiceId[] = [
  'frontend',
  'backend',
  'api',
  'database',
  'fullstack',
  'integration',
]
