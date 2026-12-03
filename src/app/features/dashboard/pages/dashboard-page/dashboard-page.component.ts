import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { environment } from '../../../../../environments/environment';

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

      <!-- Accesos rápidos según rol -->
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

      <!-- Información operativa en vivo según rol -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        @if (rolActual() !== 'ENCARGADO_INVENTARIO') {
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-semibold text-slate-800">Próximas Citas</h3>
              <a routerLink="/citas" class="text-xs font-medium text-teal-600 hover:underline">Ver agenda &rarr;</a>
            </div>
            <div class="divide-y text-sm">
              @for (c of proximasCitas(); track c.id) {
                <div class="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <p class="font-medium text-slate-800">{{ c.mascotaNombre || 'Paciente' }} — {{ c.motivo }}</p>
                    <p class="text-xs text-slate-500">{{ c.fechaHora | date:'dd/MM/yyyy HH:mm' }}</p>
                  </div>
                  <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-sky-100 text-sky-800">
                    {{ c.estado }}
                  </span>
                </div>
              } @empty {
                <p class="py-4 text-xs text-slate-400">No hay citas próximas registradas.</p>
              }
            </div>
          </div>
        }

        @if (rolActual() === 'ADMIN' || rolActual() === 'ADMINISTRADOR' || rolActual() === 'ENCARGADO_INVENTARIO') {
          <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-semibold text-slate-800">Alertas de Inventario</h3>
              <a routerLink="/inventario" class="text-xs font-medium text-teal-600 hover:underline">Ir a inventario &rarr;</a>
            </div>
            <div class="divide-y text-sm">
              @for (a of alertas(); track $index) {
                <div class="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <p class="font-medium text-slate-800">{{ a.medicamentoNombre }}</p>
                    <p class="text-xs text-slate-500">Lote: {{ a.numeroLote }} | Cant: {{ a.cantidadActual }}</p>
                  </div>
                  <span [class]="a.tipoAlerta === 'STOCK_BAJO' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800'"
                        class="px-2 py-0.5 rounded-full text-xs font-medium">
                    {{ a.tipoAlerta }}
                  </span>
                </div>
              } @empty {
                <p class="py-4 text-xs text-slate-400">Sin alertas de stock o vencimiento.</p>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class DashboardPageComponent implements OnInit {
  private authService = inject(AuthService);
  private http = inject(HttpClient);

  rolActual = computed(() => this.authService.userRole() || 'ADMIN');
  proximasCitas = signal<any[]>([]);
  alertas = signal<any[]>([]);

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

  ngOnInit(): void {
    const rol = this.rolActual();
    if (rol !== 'ENCARGADO_INVENTARIO') {
      this.http.get<any>(`${environment.apiUrl}/citas?size=5`).subscribe({
        next: (res) => this.proximasCitas.set(res?.content || [])
      });
    }
    if (rol === 'ADMIN' || rol === 'ADMINISTRADOR' || rol === 'ENCARGADO_INVENTARIO') {
      this.http.get<any[]>(`${environment.apiUrl}/inventario/alertas`).subscribe({
        next: (res) => this.alertas.set((res || []).slice(0, 5))
      });
    }
  }
}
