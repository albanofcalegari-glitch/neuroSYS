'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Brain } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Mock login - no real auth
    window.location.href = '/dashboard'
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-xl bg-violet-50">
            <Brain className="size-6 text-violet-600" />
          </div>
          <CardTitle className="text-xl">Iniciar sesi&oacute;n</CardTitle>
          <CardDescription>
            Ingres&aacute; tus credenciales para acceder a tu cuenta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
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
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Contrase&ntilde;a</Label>
                <Link
                  href="#"
                  className="text-xs text-indigo-600 hover:text-indigo-700"
                >
                  &iquest;Olvidaste tu contrase&ntilde;a?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Iniciar sesi&oacute;n
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            &iquest;No ten&eacute;s cuenta?{' '}
            <Link
              href="/register"
              className="font-medium text-indigo-600 hover:text-indigo-700"
            >
              Registrate gratis
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
