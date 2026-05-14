import Link from 'next/link'
import { Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const plans = [
  {
    name: 'Básico',
    price: 'Gratis',
    description: 'Para profesionales que recién comienzan.',
    featured: false,
    features: [
      'Hasta 10 alumnos',
      'Biblioteca de actividades básica',
      'Registro de sesiones',
      'Exportar notas en texto',
      'Soporte por email',
    ],
  },
  {
    name: 'Profesional',
    price: '$29',
    period: '/mes',
    description: 'Para consultorios individuales con práctica activa.',
    featured: true,
    features: [
      'Alumnos ilimitados',
      'Biblioteca completa de actividades',
      'Registro de sesiones avanzado',
      'Reportes PDF profesionales',
      'Gráficos de evolución',
      'Materiales imprimibles',
      'Soporte prioritario',
    ],
  },
  {
    name: 'Clínica',
    price: '$79',
    period: '/mes',
    description: 'Para equipos multidisciplinarios y centros terapéuticos.',
    featured: false,
    features: [
      'Todo lo de Profesional',
      'Hasta 5 profesionales',
      'Panel de administración',
      'Pacientes compartidos entre profesionales',
      'Reportes de equipo',
      'Estadísticas de la clínica',
      'Backup automático',
      'Soporte dedicado',
    ],
  },
]

export default function PricingPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Planes simples y transparentes
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Eleg&iacute; el plan que mejor se adapte a tu pr&aacute;ctica.
            Sin contratos, cancel&aacute; cuando quieras.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                'relative flex flex-col',
                plan.featured &&
                  'ring-2 ring-indigo-600 shadow-lg'
              )}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-indigo-600 text-white">
                    M&aacute;s elegido
                  </Badge>
                </div>
              )}

              <CardHeader>
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-slate-900">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-slate-500">{plan.period}</span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col">
                <ul className="flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                      <span className="text-sm text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={cn(
                    'mt-8 block rounded-lg px-4 py-2.5 text-center text-sm font-semibold transition-colors',
                    plan.featured
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  )}
                >
                  {plan.price === 'Gratis' ? 'Comenzar gratis' : 'Empezar prueba gratuita'}
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Note */}
        <div className="mt-16 text-center">
          <p className="text-sm text-slate-500">
            Todos los planes incluyen 14 d&iacute;as de prueba gratuita.{' '}
            <Link href="#" className="text-indigo-600 hover:text-indigo-700">
              &iquest;Ten&eacute;s preguntas?
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
