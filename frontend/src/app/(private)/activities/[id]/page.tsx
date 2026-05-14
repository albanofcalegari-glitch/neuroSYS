'use client'

import { use } from 'react'
import Link from 'next/link'
import { ArrowLeft, Printer, CheckCircle, BookOpen, Wrench } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockActivities } from '@/lib/mock-data'

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Atención': 'bg-blue-100 text-blue-800 border-blue-200',
    'Emociones': 'bg-rose-100 text-rose-800 border-rose-200',
    'Comunicación': 'bg-cyan-100 text-cyan-800 border-cyan-200',
    'Habilidades sociales': 'bg-teal-100 text-teal-800 border-teal-200',
    'Lectoescritura': 'bg-amber-100 text-amber-800 border-amber-200',
    'Motricidad': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Regulación emocional': 'bg-orange-100 text-orange-800 border-orange-200',
    'Funciones ejecutivas': 'bg-indigo-100 text-indigo-800 border-indigo-200',
    'Autonomía': 'bg-violet-100 text-violet-800 border-violet-200',
  }
  return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200'
}

function getTagColor(tag: string): string {
  const colors: Record<string, string> = {
    'TDAH': 'bg-blue-100 text-blue-800 border-blue-200',
    'TEA': 'bg-purple-100 text-purple-800 border-purple-200',
    'Dislexia': 'bg-amber-100 text-amber-800 border-amber-200',
    'Discalculia': 'bg-rose-100 text-rose-800 border-rose-200',
    'Trastorno del lenguaje': 'bg-cyan-100 text-cyan-800 border-cyan-200',
    'Dificultades sensoriales': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Funciones ejecutivas': 'bg-indigo-100 text-indigo-800 border-indigo-200',
    'Regulación emocional': 'bg-orange-100 text-orange-800 border-orange-200',
    'Habilidades sociales': 'bg-teal-100 text-teal-800 border-teal-200',
  }
  return colors[tag] || 'bg-gray-100 text-gray-800 border-gray-200'
}

function renderDifficulty(level: number) {
  return (
    <div className="flex gap-1.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`size-3 rounded-full ${i <= level ? 'bg-primary' : 'bg-muted-foreground/20'}`}
        />
      ))}
    </div>
  )
}

export default function ActivityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const activity = mockActivities.find((a) => a.id === id)

  if (!activity) {
    return (
      <div className="space-y-6">
        <Link href="/activities">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="size-4" />
            Volver a actividades
          </Button>
        </Link>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-lg font-medium">Actividad no encontrada</p>
            <p className="text-sm text-muted-foreground mt-1">
              La actividad solicitada no existe.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Link href="/activities">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="size-4" />
          Volver a actividades
        </Button>
      </Link>

      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight">{activity.title}</h1>
          <Button
            className="gap-2 shrink-0"
            onClick={() => alert('Función disponible próximamente: Usar en sesión')}
          >
            <BookOpen className="size-4" />
            Usar en sesión
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium ${getCategoryColor(activity.category)}`}
          >
            {activity.category}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Dificultad:</span>
            {renderDifficulty(activity.difficulty)}
          </div>
        </div>
      </div>

      <p className="text-muted-foreground leading-relaxed">{activity.description}</p>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="text-center space-y-1">
            <p className="text-sm text-muted-foreground">Edad sugerida</p>
            <p className="text-lg font-semibold">
              {activity.suggestedAgeMin} - {activity.suggestedAgeMax} años
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center space-y-1">
            <p className="text-sm text-muted-foreground">Dificultad</p>
            <p className="text-lg font-semibold">Nivel {activity.difficulty}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center space-y-1">
            <p className="text-sm text-muted-foreground">Imprimible</p>
            <p className="text-lg font-semibold flex items-center justify-center gap-1.5">
              {activity.printable ? (
                <>
                  <Printer className="size-4 text-emerald-600" />
                  Sí
                </>
              ) : (
                'No'
              )}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Diagnósticos relacionados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {activity.diagnosticTags.map((tag) => (
                <span
                  key={tag}
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getTagColor(tag)}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Habilidades trabajadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {activity.skillsWorked.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-full border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                >
                  <CheckCircle className="size-3" />
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="size-5" />
            Instrucciones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {activity.instructions.split('\n').map((line, i) => (
              <p key={i} className="text-sm leading-relaxed">
                {line}
              </p>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="size-5" />
            Materiales
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed">{activity.materials}</p>
        </CardContent>
      </Card>
    </div>
  )
}
