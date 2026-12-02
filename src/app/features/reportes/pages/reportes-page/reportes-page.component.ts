import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReporteService } from '../../services/reporte.service';

@Component({
  selector: 'app-reportes-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-800">Reportes y Exportación Excel (Apache POI)</h1>
        <p class="text-sm text-slate-500">Descarga directa de reportes operativos y clínicos en formato .xlsx</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-white rounded-xl border shadow-sm p-5 flex items-center justify-between">
          <div>
            <h2 class="font-semibold text-slate-800">Reporte de Citas Médicas (RF-36)</h2>
            <p class="text-xs text-slate-500 mt-1">Listado completo de citas, estados, mascotas y veterinarios.</p>
          </div>
          <button (click)="descargar('citas', 'reporte_citas.xlsx')" class="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Descargar .xlsx
          </button>
        </div>

        <div class="bg-white rounded-xl border shadow-sm p-5 flex items-center justify-between">
          <div>
            <h2 class="font-semibold text-slate-800">Reporte de Historias Clínicas (RF-37)</h2>
            <p class="text-xs text-slate-500 mt-1">Consultas médicas, signos vitales, motivos y diagnósticos.</p>
          </div>
          <button (click)="descargar('historias', 'reporte_historias.xlsx')" class="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Descargar .xlsx
          </button>
        </div>

        <div class="bg-white rounded-xl border shadow-sm p-5 flex items-center justify-between">
          <div>
            <h2 class="font-semibold text-slate-800">Estado Actual del Inventario (RF-38)</h2>
            <p class="text-xs text-slate-500 mt-1">Stock consolidado por producto, unidad de medida y mínimos.</p>
          </div>
          <button (click)="descargar('inventario', 'reporte_inventario.xlsx')" class="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Descargar .xlsx
          </button>
        </div>

        <div class="bg-white rounded-xl border shadow-sm p-5 flex items-center justify-between">
          <div>
            <h2 class="font-semibold text-slate-800">Alertas de Stock y Vencimiento (RF-39)</h2>
            <p class="text-xs text-slate-500 mt-1">Productos con stock bajo o lotes próximos a vencer.</p>
          </div>
          <button (click)="descargar('alertas-inventario', 'reporte_alertas_inventario.xlsx')" class="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Descargar .xlsx
          </button>
        </div>
      </div>
    </div>
  `
})
export class ReportesPageComponent {
  private reporteService = inject(ReporteService);

  descargar(tipo: 'citas' | 'historias' | 'inventario' | 'alertas-inventario', archivo: string): void {
    this.reporteService.descargarExcel(tipo, archivo);
  }
}
