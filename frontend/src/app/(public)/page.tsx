import Link from 'next/link'
import { Users, BookOpen, BarChart3, ArrowRight, Sparkles } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const features = [
  {
    icon: Users,
    title: 'Gestión de alumnos',
    description:
      'Perfiles completos con diagnósticos, objetivos terapéuticos y seguimiento individualizado de cada paciente.',
  },
  {
    icon: BookOpen,
    title: 'Biblioteca de actividades',
    description:
      'Actividades organizadas por categoría, dificultad y diagnóstico. Con instrucciones detalladas y materiales necesarios.',
  },
  {
    icon: BarChart3,
    title: 'Seguimiento y reportes',
    description:
      'Registrá cada sesión con observaciones clínicas, rendimiento y evolucón. Generá reportes profesionales.',
  },
]

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50/80 via-white to-indigo-50/60" />

        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center lg:py-32">
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5">
            <Sparkles className="size-4 text-violet-600" />
            <span className="text-sm font-medium text-violet-700">
              Plataforma para profesionales del neurodesarrollo
            </span>
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Herramientas inteligentes para profesionales del{' '}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              neurodesarrollo
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Gestion&aacute; pacientes, planific&aacute; actividades terap&eacute;uticas,
            registr&aacute; sesiones y gener&aacute; reportes cl&iacute;nicos.
            Todo en una sola plataforma dise&ntilde;ada para neuropsic&oacute;logos,
            psicopedagogos y terapeutas.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md"
            >
              Comenzar gratis
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Ver planes
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-slate-100 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Todo lo que necesit&aacute;s en un solo lugar
            </h2>
            <p className="mt-3 text-slate-600">
              Herramientas pensadas para optimizar tu pr&aacute;ctica cl&iacute;nica diaria.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="border-0 shadow-sm transition-shadow hover:shadow-md">
                  <CardContent className="pt-0">
                    <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-violet-50">
                      <Icon className="size-6 text-violet-600" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Empez&aacute; a organizar tu pr&aacute;ctica hoy
          </h2>
          <p className="mt-3 text-slate-600">
            Cre&aacute; tu cuenta gratis y accedé a todas las herramientas b&aacute;sicas sin compromiso.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md"
          >
            Crear cuenta gratuita
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-slate-500">
          &copy; 2026 neuroSYS. Todos los derechos reservados.
        </div>
      </footer>
    </>
  )
}
