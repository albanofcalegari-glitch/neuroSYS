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
import { Separator } from '@/components/ui/separator'
import { DIAGNOSTIC_TAGS } from '@/lib/types'

export default function NewStudentPage() {
  const router = useRouter()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [objectives, setObjectives] = useState('')
  const [notes, setNotes] = useState('')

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

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    alert('Alumno guardado (demo)')
    router.push('/students')
  }

  return (
    <div className="space-y-6">
      <Link href="/students">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="size-4" />
          Volver a alumnos
        </Button>
      </Link>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Nuevo alumno</h1>
        <p className="text-muted-foreground mt-1">
          Completa los datos para registrar un nuevo alumno.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Datos personales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">Nombre</Label>
                <Input
                  id="firstName"
                  placeholder="Nombre del alumno"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Apellido</Label>
                <Input
                  id="lastName"
                  placeholder="Apellido del alumno"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2 max-w-sm">
              <Label htmlFor="dateOfBirth">Fecha de nacimiento</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                required
              />
            </div>

            <Separator />

            <div className="space-y-3">
              <Label>Diagnósticos</Label>
              <p className="text-sm text-muted-foreground">
                Selecciona los diagnósticos que aplican.
              </p>
              <div className="flex flex-wrap gap-2">
                {DIAGNOSTIC_TAGS.map((tag) => {
                  const isSelected = selectedTags.includes(tag)
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                        isSelected
                          ? getTagColor(tag) + ' ring-2 ring-offset-1 ring-primary/30'
                          : 'bg-muted text-muted-foreground border-transparent hover:bg-muted/80'
                      }`}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="objectives">Objetivos terapéuticos</Label>
              <Textarea
                id="objectives"
                placeholder="Describe los objetivos principales del tratamiento..."
                value={objectives}
                onChange={(e) => setObjectives(e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notas adicionales</Label>
              <Textarea
                id="notes"
                placeholder="Observaciones, preferencias, información relevante..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" className="gap-2">
                <Save className="size-4" />
                Guardar alumno
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
