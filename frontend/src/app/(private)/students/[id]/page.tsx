'use client'

import { use } from 'react'
import Link from 'next/link'
import { ArrowLeft, Calendar, Star, Clock, Target } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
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
          className={`size-4 ${i <= score ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
        />
      ))}
    </div>
  )
}

export default function StudentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const student = mockStudents.find((s) => s.id === id)

  if (!student) {
    return (
      <div className="space-y-6">
        <Link href="/students">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="size-4" />
            Volver a alumnos
          </Button>
        </Link>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-lg font-medium">Alumno no encontrado</p>
            <p className="text-sm text-muted-foreground mt-1">
              El alumno solicitado no existe.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const studentSessions = mockSessions
    .filter((s) => s.studentId === student.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="space-y-6">
      <Link href="/students">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="size-4" />
          Volver a alumnos
        </Button>
      </Link>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {student.firstName} {student.lastName}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span>{getStudentAge(student.dateOfBirth)} años</span>
          <span>-</span>
          <span>
            Nacimiento: {new Date(student.dateOfBirth).toLocaleDateString('es-AR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {student.diagnosticTags.map((tag) => (
            <span
              key={tag}
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getTagColor(tag)}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <Tabs defaultValue="perfil">
        <TabsList>
          <TabsTrigger value="perfil">Perfil</TabsTrigger>
          <TabsTrigger value="sesiones">Sesiones</TabsTrigger>
          <TabsTrigger value="evolucion">Evolución</TabsTrigger>
        </TabsList>

        <TabsContent value="perfil">
          <div className="grid gap-6 lg:grid-cols-2 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Objetivos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{student.objectives}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{student.notes}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fecha de alta</span>
                    <span>
                      {new Date(student.createdAt).toLocaleDateString('es-AR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total sesiones</span>
                    <span>{studentSessions.length}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Diagnósticos</span>
                    <span>{student.diagnosticTags.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sesiones">
          <div className="space-y-4 mt-4">
            {studentSessions.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <Calendar className="size-12 text-muted-foreground/50 mb-4" />
                  <p className="text-lg font-medium">Sin sesiones registradas</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Aún no hay sesiones para este alumno.
                  </p>
                </CardContent>
              </Card>
            ) : (
              studentSessions.map((session) => {
                const activity = mockActivities.find((a) => a.id === session.activityId)
                return (
                  <Card key={session.id}>
                    <CardContent className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{activity?.title || 'Actividad'}</h3>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <Calendar className="size-3.5" />
                              {new Date(session.date).toLocaleDateString('es-AR', {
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
                        <div className="text-right space-y-1">
                          <div className="text-xs text-muted-foreground">Rendimiento</div>
                          {renderScore(session.performanceScore)}
                        </div>
                      </div>
                      <Separator />
                      <div className="grid gap-3 sm:grid-cols-3 text-sm">
                        <div>
                          <span className="text-muted-foreground">Estado emocional:</span>
                          <p className="font-medium">{session.emotionalState}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Atención:</span>
                          <p className="font-medium">{session.attentionLevel}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Tolerancia frustración:</span>
                          <p className="font-medium">{session.frustrationTolerance}</p>
                        </div>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Observaciones:</span>
                        <p className="mt-1">{session.observations}</p>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            )}
          </div>
        </TabsContent>

        <TabsContent value="evolucion">
          <Card className="mt-4">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <Target className="size-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium">Próximamente</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-md">
                Gráficos de evolución y análisis de progreso. Podrás visualizar tendencias
                en rendimiento, atención y regulación emocional a lo largo del tiempo.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

