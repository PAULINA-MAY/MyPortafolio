import type { Translations } from '../i18n/translations.ts'

export interface Project {
  id: keyof Translations['projects']['items']
  visibility: 'public' | 'private'
  technologies: string[]
  /** TODO: agregar captura en public/projects/<id>.webp */
  image?: string
  repo?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'recipes',
    visibility: 'private',
    technologies: ['NestJS', 'Prisma', 'SQL Server', 'TypeScript', 'Cloudinary', 'PostgreSQL', 'JWT', 'AI'],
  },
  {
    id: 'business',
    visibility: 'private',
    technologies: ['NestJS', 'TypeScript', 'TypeORM', 'SQL Server', 'Angular', 'REST APIs', 'JWT'],
  },
  {
    id: 'realtime',
    visibility: 'private',
    technologies: ['React', 'Angular', 'Node.js', 'TypeScript', 'Socket.IO', 'REST APIs'],
  },
]
