'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, BookOpen, Printer } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { mockActivities } from '@/lib/mock-data'
import { ACTIVITY_CATEGORIES } from '@/lib/types'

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
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`size-2 rounded-full ${i <= level ? 'bg-primary' : 'bg-muted-foreground/20'}`}
        />
      ))}
    </div>
  )
}

export default function ActivitiesPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('all')
  const [difficulty, setDifficulty] = useState<string>('all')

  const filtered = mockActivities.filter((a) => {
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'all' || a.category === category
    const matchesDifficulty = difficulty === 'all' || a.difficulty === Number(difficulty)
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Biblioteca de Actividades</h1>
        <p className="text-muted-foreground mt-1">
          Explora y selecciona actividades para tus sesiones.
        </p>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar actividad..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={category} onValueChange={(v) => setCategory(v ?? 'all')}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las categorías</SelectItem>
            {ACTIVITY_CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={difficulty} onValueChange={(v) => setDifficulty(v ?? 'all')}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Dificultad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toda dificultad</SelectItem>
            <SelectItem value="1">Nivel 1</SelectItem>
            <SelectItem value="2">Nivel 2</SelectItem>
            <SelectItem value="3">Nivel 3</SelectItem>
            <SelectItem value="4">Nivel 4</SelectItem>
            <SelectItem value="5">Nivel 5</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <BookOpen className="size-12 text-muted-foreground/50 mb-4" />
            <p className="text-lg font-medium">No se encontraron actividades</p>
            <p className="text-sm text-muted-foreground mt-1">
              Intenta ajustar los filtros de búsqueda.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((activity) => (
            <Link key={activity.id} href={`/activities/${activity.id}`}>
              <Card className="h-full transition-colors hover:bg-muted/30 cursor-pointer">
                <CardContent className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-base leading-tight">{activity.title}</h3>
                    {activity.printable && (
                      <Printer className="size-4 text-muted-foreground shrink-0" />
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${getCategoryColor(activity.category)}`}
                    >
                      {activity.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-muted-foreground">Dificultad:</span>
                      {renderDifficulty(activity.difficulty)}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    Edad: {activity.suggestedAgeMin}-{activity.suggestedAgeMax} años
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {activity.diagnosticTags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${getTagColor(tag)}`}
                      >
                        {tag}
                      </span>
                    ))}
                    {activity.diagnosticTags.length > 2 && (
                      <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        +{activity.diagnosticTags.length - 2}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
