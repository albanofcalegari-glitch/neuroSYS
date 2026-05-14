'use client'

import { Plus, Search, LogOut, User, Settings } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      {/* Left: page title area */}
      <div className="flex-1" />

      {/* Center: Search */}
      <div className="relative mx-4 w-full max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        <Input
          placeholder="Buscar alumnos, actividades..."
          className="h-9 pl-9 text-sm"
        />
      </div>

      {/* Right: Create button + User avatar */}
      <div className="flex flex-1 items-center justify-end gap-3">
        <Button className="gap-1.5 bg-indigo-600 text-white hover:bg-indigo-700">
          <Plus className="size-4" />
          Crear
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-slate-100">
            <Avatar size="sm">
              <AvatarFallback className="bg-violet-100 text-xs font-semibold text-violet-700">
                MA
              </AvatarFallback>
            </Avatar>
            <div className="hidden text-left md:block">
              <p className="text-sm font-medium text-slate-700">
                Dr. Mart&iacute;n Aguilar
              </p>
              <p className="text-xs text-slate-400">Neuropsic&oacute;logo</p>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={8}>
            <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 size-4" />
              Perfil
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 size-4" />
              Configuraci&oacute;n
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 size-4" />
              Cerrar sesi&oacute;n
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
