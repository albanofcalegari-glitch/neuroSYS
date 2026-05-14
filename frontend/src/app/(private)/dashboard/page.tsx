'use client'

import Link from 'next/link'
import { Users, BookOpen, Calendar, Target, Plus, ArrowRight, Star } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatCard } from '@/components/ui/stat-card'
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

export default function DashboardPage() {
  const now = new Date()
  const thisMonth = now.getMonth()
  const thisYear = now.getFullYear()
  const sessionsThisMonth = mockSessions.filter((s) => {
    const d = new Date(s.date)
    return d.getMonth() === thisMonth && d.getFullYear() === thisYear
  })

  const recentStudents = mockStudents.slice(0, 5)
  const recentSessions = [...mockSessions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Buen día, Dr. Aguilar</h1>
        <p className="text-muted-foreground mt-1">
          Aquí tienes un resumen de tu actividad reciente.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total alumnos" value={mockStudents.length} />
        <StatCard icon={BookOpen} label="Actividades disponibles" value={mockActivities.length} />
        <StatCard icon={Calendar} label="Sesiones este mes" value={sessionsThisMonth.length} />
        <StatCard icon={Target} label="Objetivos pendientes" value={12} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Acciones rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/students/new">
              <Button variant="outline" className="w-full justify-start gap-2 h-10">
                <Plus className="size-4" />
                Nuevo alumno
              </Button>
            </Link>
            <Link href="/activities">
              <Button variant="outline" className="w-full justify-start gap-2 h-10">
                <BookOpen className="size-4" />
                Nueva actividad
              </Button>
            </Link>
            <Link href="/sessions/new">
              <Button variant="outline" className="w-full justify-start gap-2 h-10">
                <Calendar className="size-4" />
                Registrar sesión
              </Button>
            </Link>
            <Link href="/reports">
              <Button variant="outline" className="w-full justify-start gap-2 h-10">
                <ArrowRight className="size-4" />
                Ver reportes
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Alumnos recientes</CardTitle>
            <Link href="/students">
              <Button variant="ghost" size="sm" className="gap-1">
                Ver todos
                <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentStudents.map((student) => (
                <Link
                  key={student.id}
                  href={`/students/${student.id}`}
                  className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="space-y-1">
                    <p className="font-medium">
                      {student.firstName} {student.lastName}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {student.diagnosticTags.map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${getTagColor(tag)}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {getStudentAge(student.dateOfBirth)} años
                  </span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Sesiones recientes</CardTitle>
            <Link href="/sessions">
              <Button variant="ghost" size="sm" className="gap-1">
                Ver todas
                <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSessions.map((session) => {
                const student = mockStudents.find((s) => s.id === session.studentId)
                const activity = mockActivities.find((a) => a.id === session.activityId)
                return (
                  <div
                    key={session.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="space-y-1">
                      <p className="font-medium">
                        {student ? `${student.firstName} ${student.lastName}` : 'Alumno'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {activity?.title || 'Actividad'}
                      </p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm text-muted-foreground">
                        {new Date(session.date).toLocaleDateString('es-AR', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </p>
                      {renderScore(session.performanceScore)}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
