'use client'

import { useState } from 'react'
import { BarChart3, Calendar, Star, Target, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { mockStudents, mockActivities, mockSessions, getStudentAge } from '@/lib/mock-data'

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

function renderScore(score: number) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`size-3.5 ${i <= score ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
        />
      ))}
    </div>
  )
}

export default function ReportsPage() {
  const [selectedStudentId, setSelectedStudentId] = useState('')

  const selectedStudent = mockStudents.find((s) => s.id === selectedStudentId)

  const studentSessions = selectedStudent
    ? mockSessions
        .filter((s) => s.studentId === selectedStudent.id)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    : []

  const uniqueObjectives = selectedStudent
    ? Array.from(new Set(studentSessions.map((s) => s.objective).filter(Boolean)))
    : []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reportes</h1>
        <p className="text-muted-foreground mt-1">
          Visualiza el progreso y evolución de tus alumnos.
        </p>
      </div>

      <div className="max-w-sm">
        <Select value={selectedStudentId} onValueChange={(v) => setSelectedStudentId(v ?? '')}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Seleccionar alumno" />
          </SelectTrigger>
          <SelectContent>
            {mockStudents.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s.firstName} {s.lastName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {!selectedStudent ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <BarChart3 className="size-8 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium">Selecciona un alumno</p>
            <p className="text-sm text-muted-foreground mt-1 max-w-md">
              Elige un alumno del selector para ver su reporte de progreso.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardContent className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
                {selectedStudent.firstName[0]}{selectedStudent.lastName[0]}
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-semibold">
                  {selectedStudent.firstName} {selectedStudent.lastName}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {getStudentAge(selectedStudent.dateOfBirth)} años
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedStudent.diagnosticTags.map((tag) => (
                    <span
                      key={tag}
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${getTagColor(tag)}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardContent className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100">
                  <Calendar className="size-6 text-blue-700" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Sesiones realizadas</p>
                  <p className="text-2xl font-bold">{studentSessions.length}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-100">
                  <Target className="size-6 text-amber-700" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Objetivos trabajados</p>
                  <p className="text-2xl font-bold">{uniqueObjectives.length}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {uniqueObjectives.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Objetivos trabajados</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {uniqueObjectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Target className="size-4 text-muted-foreground shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Sesiones recientes</CardTitle>
            </CardHeader>
            <CardContent>
              {studentSessions.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-6">
                  No hay sesiones registradas para este alumno.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-muted-foreground">
                        <th className="pb-3 font-medium">Fecha</th>
                        <th className="pb-3 font-medium">Actividad</th>
                        <th className="pb-3 font-medium">Duración</th>
                        <th className="pb-3 font-medium">Rendimiento</th>
                        <th className="pb-3 font-medium">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {studentSessions.map((session) => {
                        const activity = mockActivities.find((a) => a.id === session.activityId)
                        return (
                          <tr key={session.id}>
                            <td className="py-3">
                              {new Date(session.date).toLocaleDateString('es-AR', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </td>
                            <td className="py-3">{activity?.title || '-'}</td>
                            <td className="py-3">
                              <span className="flex items-center gap-1">
                                <Clock className="size-3.5 text-muted-foreground" />
                                {session.durationMinutes} min
                              </span>
                            </td>
                            <td className="py-3">{renderScore(session.performanceScore)}</td>
                            <td className="py-3">{session.emotionalState}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <BarChart3 className="size-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium">Evolución</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-md">
                Próximamente: gráficos de tendencia, análisis por área y exportación PDF.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
