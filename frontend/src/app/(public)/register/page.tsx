'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Brain } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [specialty, setSpecialty] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Mock register - no real auth
    window.location.href = '/dashboard'
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-xl bg-violet-50">
            <Brain className="size-6 text-violet-600" />
          </div>
          <CardTitle className="text-xl">Crear cuenta</CardTitle>
          <CardDescription>
            Registrate para empezar a usar neuroSYS
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre completo</Label>
              <Input
                id="name"
                type="text"
                placeholder="Dr. Mar&iacute;a L&oacute;pez"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Correo electr&oacute;nico</Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialty">Especialidad</Label>
              <select
                id="specialty"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                required
                className="flex h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <option value="">Seleccion&aacute; tu especialidad</option>
                <option value="neuropsicologia">Neuropsicolog&iacute;a</option>
                <option value="psicopedagogia">Psicopedagog&iacute;a</option>
                <option value="fonoaudiologia">Fonoaudiolog&iacute;a</option>
                <option value="terapia-ocupacional">Terapia Ocupacional</option>
                <option value="psicologia">Psicolog&iacute;a Infantil</option>
                <option value="otro">Otra</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contrase&ntilde;a</Label>
              <Input
                id="password"
                type="password"
                placeholder="M&iacute;nimo 8 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar contrase&ntilde;a</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Repet&iacute; tu contrase&ntilde;a"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Crear cuenta
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            &iquest;Ya ten&eacute;s cuenta?{' '}
            <Link
              href="/login"
              className="font-medium text-indigo-600 hover:text-indigo-700"
            >
              Inici&aacute; sesi&oacute;n
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
