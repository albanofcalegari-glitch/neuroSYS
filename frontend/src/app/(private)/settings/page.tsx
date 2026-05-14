'use client'

import { User, Bell, CreditCard } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Configuración</h1>
        <p className="text-muted-foreground mt-1">
          Administra tu perfil y preferencias.
        </p>
      </div>

      <Tabs defaultValue="perfil">
        <TabsList>
          <TabsTrigger value="perfil" className="gap-1.5">
            <User className="size-4" />
            Perfil
          </TabsTrigger>
          <TabsTrigger value="notificaciones" className="gap-1.5">
            <Bell className="size-4" />
            Notificaciones
          </TabsTrigger>
          <TabsTrigger value="facturacion" className="gap-1.5">
            <CreditCard className="size-4" />
            Facturación
          </TabsTrigger>
        </TabsList>

        <TabsContent value="perfil">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Información personal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                  DA
                </div>
                <div>
                  <p className="font-semibold text-lg">Dr. Aguilar</p>
                  <p className="text-sm text-muted-foreground">Profesional de salud</p>
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre completo</Label>
                  <Input
                    id="name"
                    value="Dr. Martín Aguilar"
                    disabled
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Correo electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    value="m.aguilar@neurosys.com"
                    disabled
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="specialty">Especialidad</Label>
                  <Input
                    id="specialty"
                    value="Neuropsicología infantil"
                    disabled
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="license">Matrícula profesional</Label>
                  <Input
                    id="license"
                    value="MN 45.892"
                    disabled
                  />
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                Para modificar estos datos, contacta al soporte de neuroSYS.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notificaciones">
          <Card className="mt-4">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <Bell className="size-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium">Próximamente</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-md">
                Configura tus preferencias de notificaciones: recordatorios de sesiones,
                alertas de progreso y resúmenes semanales.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="facturacion">
          <Card className="mt-4">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <CreditCard className="size-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-medium">Próximamente</p>
              <p className="text-sm text-muted-foreground mt-1 max-w-md">
                Gestiona tu plan de suscripción, métodos de pago y descarga facturas
                desde esta sección.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
