import type { Translations } from '../i18n/translations.ts'

type CategoryKey = keyof Translations['skills']['categories']
type ItemKey = keyof Translations['skills']['items']

/** Nombre literal (tecnología) o clave traducible (concepto). */
export interface Skill {
  name: string
  key?: ItemKey
  level: number
}

export interface SkillCategory {
  id: CategoryKey
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Angular', level: 80 },
      { name: 'TypeScript', level: 85 },
      { name: 'JavaScript', level: 90 },
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 85 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    id: 'backend',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'NestJS', level: 85 },
      { name: 'Express.js', level: 80 },
      { name: 'REST APIs', key: 'restApis', level: 90 },
      { name: 'WebSockets', level: 75 },
      { name: 'JWT', key: 'jwt', level: 85 },
      { name: 'Prisma', level: 80 },
      { name: 'TypeORM', level: 80 },
    ],
  },
  {
    id: 'databases',
    skills: [
      { name: 'Microsoft SQL Server', level: 85 },
      { name: 'Relational design', key: 'relationalDesign', level: 85 },
      { name: 'SQL', level: 90 },
      { name: 'Stored procedures', key: 'storedProcedures', level: 80 },
      { name: 'Optimization', key: 'dbOptimization', level: 75 },
    ],
  },
  {
    id: 'tools',
    skills: [
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 85 },
      { name: 'Postman', level: 85 },
      { name: 'Swagger', level: 80 },
      { name: 'Cloudinary', level: 75 },
      { name: 'Visual Studio Code', level: 90 },
    ],
  },
  {
    id: 'additional',
    skills: [
      { name: 'AI', key: 'aiIntegration', level: 70 },
      { name: 'API', key: 'apiIntegration', level: 85 },
      { name: 'Architecture', key: 'architecture', level: 75 },
      { name: 'Responsive', key: 'responsive', level: 90 },
      { name: 'OOP', key: 'oop', level: 85 },
    ],
  },
]
