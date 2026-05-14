'use client'

import Link from 'next/link'
import { Plus, Calendar, Clock, Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockStudents, mockActivities, mockSessions } from '@/lib/mock-data'

function renderScore(score: number) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`size-4 ${i <= score ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
        />
      ))}
    </div>
  )
}

function getEmotionalStateBadge(state: string): string {
  const colors: Record<string, string> = {
    'Tranquilo': 'bg-emerald-100 text-emerald-800',
    'Ansioso': 'bg-amber-100 text-amber-800',
    'Entusiasta': 'bg-blue-100 text-blue-800',
    'Frustrado': 'bg-rose-100 text-rose-800',
    'Cooperativo': 'bg-teal-100 text-teal-800',
  }
  return colors[state] || 'bg-gray-100 text-gray-800'
}

export default function SessionsPage() {
  const sortedSessions = [...mockSessions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sesiones</h1>
          <p className="text-muted-foreground mt-1">
            Historial de todas las sesiones registradas.
          </p>
        </div>
        <Link href="/sessions/new">
          <Button className="gap-2">
            <Plus className="size-4" />
            Registrar sesión
          </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {sortedSessions.map((session) => {
          const student = mockStudents.find((s) => s.id === session.studentId)
          const activity = mockActivities.find((a) => a.id === session.activityId)

          return (
            <Card key={session.id} className="transition-colors hover:bg-muted/20">
              <CardContent>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">
                        {student ? `${student.firstName} ${student.lastName}` : 'Alumno'}
                      </h3>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${getEmotionalStateBadge(session.emotionalState)}`}
                      >
                        {session.emotionalState}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {activity?.title || 'Actividad'}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3.5" />
                        {new Date(session.date).toLocaleDateString('es-AR', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="size-3.5" />
                        {session.durationMinutes} min
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                    <div className="text-xs text-muted-foreground">Rendimiento</div>
                    {renderScore(session.performanceScore)}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
