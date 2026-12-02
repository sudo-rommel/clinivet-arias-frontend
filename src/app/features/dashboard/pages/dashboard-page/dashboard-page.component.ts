import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

interface ModuloCard {
  titulo: string;
  descripcion: string;
  ruta: string;
  etiqueta: string;
  roles: string[];
}

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="p-6 space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-slate-800">{{ tituloRol() }}</h1>
          <p class="text-sm text-slate-500">{{ subtituloRol() }}</p>
        </div>
        <span class="px-3 py-1 rounded-full text-xs font-semibold bg-teal-100 text-teal-800">
          Rol activo: {{ rolActual() }}
        </span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        @for (card of cardsVisibles(); track card.ruta) {
          <a [routerLink]="card.ruta"
             class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 hover:border-teal-500 hover:shadow-md transition block">
            <span class="inline-block text-[11px] font-semibold uppercase tracking-wide text-teal-700 bg-teal-50 px-2 py-0.5 rounded mb-2">
              {{ card.etiqueta }}
            </span>
            <h2 class="font-semibold text-slate-800 text-base">{{ card.titulo }}</h2>
            <p class="text-xs text-slate-500 mt-1">{{ card.descripcion }}</p>
          </a>
        }
      </div>
    </div>
  `
})
export class DashboardPageComponent {
  private authService = inject(AuthService);

  rolActual = computed(() => this.authService.userRole() || 'ADMIN');

  tituloRol = computed(() => {
    switch (this.rolActual()) {
      case 'VETERINARIO': return 'Panel Clínico Veterinario';
      case 'RECEPCIONISTA': return 'Panel de Recepción y Agenda';
      case 'ENCARGADO_INVENTARIO': return 'Panel de Control de Inventario';
      default: return 'Panel de Administración — Clinivet Arias';
    }
  });

  subtituloRol = computed(() => {
    switch (this.rolActual()) {
      case 'VETERINARIO': return 'Atención de consultas médicas, diagnósticos, tratamientos y vacunación';
      case 'RECEPCIONISTA': return 'Gestión de propietarios, registro de mascotas y programación de citas';
      case 'ENCARGADO_INVENTARIO': return 'Control de stock, lotes PEPS/FIFO, alertas y kardex';
      default: return 'Supervisión general, inventario, reportes Excel y gestión operativa';
    }
  });

  private readonly todosLosModulos: ModuloCard[] = [
    {
      titulo: 'Citas y Consultas',
      descripcion: 'Agenda médica, atención clínica, diagnósticos y prescripción con cálculo de dosis.',
      ruta: '/citas',
      etiqueta: 'Atención Clínica',
      roles: ['ADMIN', 'ADMINISTRADOR', 'VETERINARIO', 'RECEPCIONISTA']
    },
    {
      titulo: 'Mascotas y Expedientes',
      descripcion: 'Ficha clínica completa, vacunas aplicadas e historial médico por paciente.',
      ruta: '/mascotas',
      etiqueta: 'Pacientes',
      roles: ['ADMIN', 'ADMINISTRADOR', 'VETERINARIO', 'RECEPCIONISTA']
    },
    {
      titulo: 'Propietarios',
      descripcion: 'Registro y búsqueda de clientes con sus mascotas vinculadas.',
      ruta: '/propietarios',
      etiqueta: 'Clientes',
      roles: ['ADMIN', 'ADMINISTRADOR', 'VETERINARIO', 'RECEPCIONISTA']
    },
    {
      titulo: 'Inventario y Kardex',
      descripcion: 'Catálogo, lotes PEPS/FIFO, entradas, salidas y alertas de stock/vencimiento.',
      ruta: '/inventario',
      etiqueta: 'Almacén',
      roles: ['ADMIN', 'ADMINISTRADOR', 'ENCARGADO_INVENTARIO']
    },
    {
      titulo: 'Reportes Excel (.xlsx)',
      descripcion: 'Exportación de citas, historias clínicas e inventario con Apache POI.',
      ruta: '/reportes',
      etiqueta: 'Reportes',
      roles: ['ADMIN', 'ADMINISTRADOR']
    }
  ];

  cardsVisibles = computed(() => {
    const rol = this.rolActual();
    return this.todosLosModulos.filter((m) => m.roles.includes(rol));
  });
}
