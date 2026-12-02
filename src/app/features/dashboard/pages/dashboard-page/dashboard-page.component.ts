import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="p-6 space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-800">Panel Principal — Clinivet Arias</h1>
        <p class="text-sm text-slate-500">Acceso rápido a todos los módulos operativos del sistema</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <a routerLink="/mascotas" class="bg-white rounded-xl border shadow-sm p-5 hover:border-teal-500 transition block">
          <h2 class="font-semibold text-slate-800">Mascotas y Expedientes</h2>
          <p class="text-xs text-slate-500 mt-1">Registro de pacientes, vacunas aplicadas e historial clínico.</p>
        </a>

        <a routerLink="/propietarios" class="bg-white rounded-xl border shadow-sm p-5 hover:border-teal-500 transition block">
          <h2 class="font-semibold text-slate-800">Propietarios</h2>
          <p class="text-xs text-slate-500 mt-1">Gestión de clientes y sus mascotas vinculadas.</p>
        </a>

        <a routerLink="/citas" class="bg-white rounded-xl border shadow-sm p-5 hover:border-teal-500 transition block">
          <h2 class="font-semibold text-slate-800">Citas y Consultas</h2>
          <p class="text-xs text-slate-500 mt-1">Agenda médica, atención clínica, diagnósticos y tratamientos.</p>
        </a>

        <a routerLink="/inventario" class="bg-white rounded-xl border shadow-sm p-5 hover:border-teal-500 transition block">
          <h2 class="font-semibold text-slate-800">Inventario y Kardex</h2>
          <p class="text-xs text-slate-500 mt-1">Catálogo, lotes PEPS/FIFO, entradas, salidas y alertas.</p>
        </a>

        <a routerLink="/reportes" class="bg-white rounded-xl border shadow-sm p-5 hover:border-teal-500 transition block">
          <h2 class="font-semibold text-slate-800">Reportes Excel</h2>
          <p class="text-xs text-slate-500 mt-1">Exportación .xlsx de citas, historias e inventario con Apache POI.</p>
        </a>
      </div>
    </div>
  `
})
export class DashboardPageComponent {}
