'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { mockStudents, mockActivities } from '@/lib/mock-data'

export default function NewSessionPage() {
  const router = useRouter()
  const [studentId, setStudentId] = useState('')
  const [activityId, setActivityId] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [duration, setDuration] = useState('')
  const [objective, setObjective] = useState('')
  const [performanceScore, setPerformanceScore] = useState(0)
  const [emotionalState, setEmotionalState] = useState('')
  const [attentionLevel, setAttentionLevel] = useState('')
  const [frustrationTolerance, setFrustrationTolerance] = useState('')
  const [observations, setObservations] = useState('')
  const [nextSteps, setNextSteps] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    alert('Sesión guardada (demo)')
    router.push('/sessions')
  }

  return (
    <div className="space-y-6">
      <Link href="/sessions">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="size-4" />
          Volver a sesiones
        </Button>
      </Link>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Registrar sesión</h1>
        <p className="text-muted-foreground mt-1">
          Completa los datos de la sesión realizada.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Información general</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Alumno</Label>
                  <Select value={studentId} onValueChange={(v) => setStudentId(v ?? '')} required>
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

                <div className="space-y-2">
                  <Label>Actividad</Label>
                  <Select value={activityId} onValueChange={(v) => setActivityId(v ?? '')} required>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Seleccionar actividad" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockActivities.map((a) => (
                        <SelectItem key={a.id} value={a.id}>
                          {a.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date">Fecha</Label>
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duración (minutos)</Label>
                  <Input
                    id="duration"
                    type="number"
                    min="1"
                    max="180"
                    placeholder="45"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="objective">Objetivo de la sesión</Label>
                <Textarea
                  id="objective"
                  placeholder="Describe el objetivo principal de esta sesión..."
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Evaluación</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Rendimiento (1-5)</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((score) => (
                    <button
                      key={score}
                      type="button"
                      onClick={() => setPerformanceScore(score)}
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all ${
                        performanceScore >= score
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-muted-foreground/20 text-muted-foreground hover:border-primary/50'
                      }`}
                    >
                      {score}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label>Estado emocional</Label>
                  <Select value={emotionalState} onValueChange={(v) => setEmotionalState(v ?? '')}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Tranquilo">Tranquilo</SelectItem>
                      <SelectItem value="Ansioso">Ansioso</SelectItem>
                      <SelectItem value="Entusiasta">Entusiasta</SelectItem>
                      <SelectItem value="Frustrado">Frustrado</SelectItem>
                      <SelectItem value="Cooperativo">Cooperativo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Nivel de atención</Label>
                  <Select value={attentionLevel} onValueChange={(v) => setAttentionLevel(v ?? '')}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Alta">Alta</SelectItem>
                      <SelectItem value="Media">Media</SelectItem>
                      <SelectItem value="Baja">Baja</SelectItem>
                      <SelectItem value="Variable">Variable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Tolerancia a la frustración</Label>
                  <Select value={frustrationTolerance} onValueChange={(v) => setFrustrationTolerance(v ?? '')}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Alta">Alta</SelectItem>
                      <SelectItem value="Media">Media</SelectItem>
                      <SelectItem value="Baja">Baja</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Observaciones y seguimiento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="observations">Observaciones</Label>
                <Textarea
                  id="observations"
                  placeholder="Describe lo observado durante la sesión..."
                  value={observations}
                  onChange={(e) => setObservations(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nextSteps">Próximos pasos</Label>
                <Textarea
                  id="nextSteps"
                  placeholder="Indicaciones para la próxima sesión..."
                  value={nextSteps}
                  onChange={(e) => setNextSteps(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex justify-end pt-2">
                <Button type="submit" className="gap-2">
                  <Save className="size-4" />
                  Guardar sesión
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  )
}
