export interface Student {
  id: string
  firstName: string
  lastName: string
  dateOfBirth: string // ISO date
  diagnosticTags: string[]
  objectives: string
  notes: string
  createdAt: string
}

export interface Activity {
  id: string
  title: string
  description: string
  category: ActivityCategory
  suggestedAgeMin: number
  suggestedAgeMax: number
  difficulty: 1 | 2 | 3 | 4 | 5
  diagnosticTags: string[]
  skillsWorked: string[]
  instructions: string
  materials: string
  printable: boolean
}

export interface Session {
  id: string
  studentId: string
  activityId: string
  date: string
  durationMinutes: number
  objective: string
  observations: string
  performanceScore: 1 | 2 | 3 | 4 | 5
  emotionalState: string
  attentionLevel: string
  frustrationTolerance: string
  nextSteps: string
}

export type ActivityCategory =
  | 'Atención'
  | 'Emociones'
  | 'Comunicación'
  | 'Habilidades sociales'
  | 'Lectoescritura'
  | 'Motricidad'
  | 'Regulación emocional'
  | 'Funciones ejecutivas'
  | 'Autonomía'

export const DIAGNOSTIC_TAGS = [
  'TDAH',
  'TEA',
  'Dislexia',
  'Discalculia',
  'Trastorno del lenguaje',
  'Dificultades sensoriales',
  'Funciones ejecutivas',
  'Regulación emocional',
  'Habilidades sociales',
] as const

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  'Atención',
  'Emociones',
  'Comunicación',
  'Habilidades sociales',
  'Lectoescritura',
  'Motricidad',
  'Regulación emocional',
  'Funciones ejecutivas',
  'Autonomía',
]
