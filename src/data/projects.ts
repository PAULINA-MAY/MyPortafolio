import type { Translations } from '../i18n/translations.ts'

export interface Project {
  id: keyof Translations['projects']['items']
  technologies: string[]
  /** TODO: agregar captura en public/projects/<id>.webp */
  image?: string
  repo?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'recipes',
    technologies: ['NestJS', 'Prisma', 'SQL Server', 'TypeScript', 'Cloudinary', 'PostgreSQL', 'JWT', 'AI'],
  },
  {
    id: 'business',
    technologies: ['NestJS', 'TypeScript', 'TypeORM', 'SQL Server', 'Angular', 'REST APIs', 'JWT'],
  },
  {
    id: 'realtime',
    technologies: ['React', 'Angular', 'Node.js', 'TypeScript', 'Socket.IO', 'REST APIs'],
  },
]
