import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  InventarioService,
  ProductoInventario,
  AlertaInventario,
  MovimientoInventario
} from '../../services/inventario.service';

@Component({
  selector: 'app-inventario-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6 space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-slate-800">Inventario y Kardex (PEPS/FIFO)</h1>
          <p class="text-sm text-slate-500">Control de productos, lotes, entradas, salidas y alertas automáticas</p>
        </div>
        <div class="flex gap-2">
          <button (click)="tab.set('productos')" [class]="tab() === 'productos' ? 'bg-teal-600 text-white' : 'bg-white text-slate-700 border'" class="px-4 py-2 rounded-lg text-sm font-medium">
            Catálogo ({{ productos().length }})
          </button>
          <button (click)="tab.set('alertas')" [class]="tab() === 'alertas' ? 'bg-amber-600 text-white' : 'bg-white text-slate-700 border'" class="px-4 py-2 rounded-lg text-sm font-medium">
            Alertas ({{ alertas().length }})
          </button>
          <button (click)="tab.set('movimientos')" [class]="tab() === 'movimientos' ? 'bg-teal-600 text-white' : 'bg-white text-slate-700 border'" class="px-4 py-2 rounded-lg text-sm font-medium">
            Kardex ({{ movimientos().length }})
          </button>
        </div>
      </div>

      @if (mensaje()) {
        <div class="p-3 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 text-sm">{{ mensaje() }}</div>
      }
      @if (error()) {
        <div class="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">{{ error() }}</div>
      }

      @if (tab() === 'productos') {
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 bg-white rounded-xl shadow-sm border p-4 overflow-x-auto">
            <h2 class="font-semibold text-slate-800 mb-3">Productos Activos</h2>
            <table class="w-full text-sm text-left">
              <thead class="text-xs uppercase bg-slate-50 text-slate-600">
                <tr>
                  <th class="px-3 py-2">Producto</th>
                  <th class="px-3 py-2">Unidad</th>
                  <th class="px-3 py-2">Stock</th>
                  <th class="px-3 py-2">Mínimo</th>
                  <th class="px-3 py-2">Estado</th>
                </tr>
              </thead>
              <tbody class="divide-y">
                @for (p of productos(); track p.id) {
                  <tr>
                    <td class="px-3 py-2 font-medium text-slate-800">{{ p.nombre }}</td>
                    <td class="px-3 py-2 text-slate-600">{{ p.unidadMedida }}</td>
                    <td class="px-3 py-2 font-semibold">{{ p.stockTotal }}</td>
                    <td class="px-3 py-2 text-slate-500">{{ p.stockMinimo }}</td>
                    <td class="px-3 py-2">
                      <span [class]="p.bajoStock ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'" class="px-2 py-0.5 rounded-full text-xs font-medium">
                        {{ p.bajoStock ? 'Stock Bajo' : 'Normal' }}
                      </span>
                    </td>
                  </tr>
                } @empty {
                  <tr><td colspan="5" class="px-3 py-6 text-center text-slate-400">No hay productos registrados.</td></tr>
                }
              </tbody>
            </table>
          </div>

          <div class="space-y-4">
            <div class="bg-white rounded-xl shadow-sm border p-4 space-y-3">
              <h3 class="font-semibold text-slate-800">Nuevo Producto (RF-27)</h3>
              <input [(ngModel)]="nuevoProd.nombre" placeholder="Nombre *" class="w-full border rounded-lg px-3 py-2 text-sm" />
              <input [(ngModel)]="nuevoProd.principioActivo" placeholder="Principio activo" class="w-full border rounded-lg px-3 py-2 text-sm" />
              <div class="grid grid-cols-2 gap-2">
                <input [(ngModel)]="nuevoProd.unidadMedida" placeholder="Unidad (ml, tab) *" class="border rounded-lg px-3 py-2 text-sm" />
                <input [(ngModel)]="nuevoProd.stockMinimo" type="number" placeholder="Stock mín *" class="border rounded-lg px-3 py-2 text-sm" />
              </div>
              <button (click)="crearProducto()" class="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg text-sm font-medium">
                Registrar Producto
              </button>
            </div>

            <div class="bg-white rounded-xl shadow-sm border p-4 space-y-3">
              <h3 class="font-semibold text-slate-800">Registrar Entrada / Salida</h3>
              <select [(ngModel)]="movForm.medicamentoId" class="w-full border rounded-lg px-3 py-2 text-sm">
                <option value="">Seleccione producto...</option>
                @for (p of productos(); track p.id) {
                  <option [value]="p.id">{{ p.nombre }} (Stock: {{ p.stockTotal }})</option>
                }
              </select>
              <div class="grid grid-cols-2 gap-2">
                <input [(ngModel)]="movForm.cantidad" type="number" placeholder="Cantidad *" class="border rounded-lg px-3 py-2 text-sm" />
                <input [(ngModel)]="movForm.numeroLote" placeholder="Lote (solo entrada)" class="border rounded-lg px-3 py-2 text-sm" />
              </div>
              <input [(ngModel)]="movForm.fechaVencimiento" type="date" class="w-full border rounded-lg px-3 py-2 text-sm" />
              <input [(ngModel)]="movForm.motivo" placeholder="Motivo" class="w-full border rounded-lg px-3 py-2 text-sm" />
              <div class="grid grid-cols-2 gap-2">
                <button (click)="registrarEntrada()" class="bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg text-sm font-medium">
                  + Entrada
                </button>
                <button (click)="registrarSalida()" class="bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg text-sm font-medium">
                  - Salida (PEPS)
                </button>
              </div>
            </div>
          </div>
        </div>
      }

      @if (tab() === 'alertas') {
        <div class="bg-white rounded-xl shadow-sm border p-4 overflow-x-auto">
          <h2 class="font-semibold text-slate-800 mb-3">Alertas de Stock Mínimo y Vencimiento (RF-33 / RF-34)</h2>
          <table class="w-full text-sm text-left">
            <thead class="text-xs uppercase bg-slate-50 text-slate-600">
              <tr>
                <th class="px-3 py-2">Tipo</th>
                <th class="px-3 py-2">Medicamento</th>
                <th class="px-3 py-2">Lote</th>
                <th class="px-3 py-2">Cantidad</th>
                <th class="px-3 py-2">Vencimiento</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              @for (a of alertas(); track $index) {
                <tr>
                  <td class="px-3 py-2">
                    <span [class]="a.tipoAlerta === 'STOCK_BAJO' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-800'" class="px-2 py-0.5 rounded-full text-xs font-medium">
                      {{ a.tipoAlerta }}
                    </span>
                  </td>
                  <td class="px-3 py-2 font-medium">{{ a.medicamentoNombre }}</td>
                  <td class="px-3 py-2">{{ a.numeroLote }}</td>
                  <td class="px-3 py-2">{{ a.cantidadActual }}</td>
                  <td class="px-3 py-2">{{ a.fechaVencimiento || '-' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="5" class="px-3 py-6 text-center text-slate-400">Sin alertas activas.</td></tr>
              }
            </tbody>
          </table>
        </div>
      }

      @if (tab() === 'movimientos') {
        <div class="bg-white rounded-xl shadow-sm border p-4 overflow-x-auto">
          <h2 class="font-semibold text-slate-800 mb-3">Historial de Movimientos / Kardex (RF-35)</h2>
          <table class="w-full text-sm text-left">
            <thead class="text-xs uppercase bg-slate-50 text-slate-600">
              <tr>
                <th class="px-3 py-2">Tipo</th>
                <th class="px-3 py-2">Producto</th>
                <th class="px-3 py-2">Lote</th>
                <th class="px-3 py-2">Cantidad</th>
                <th class="px-3 py-2">Motivo</th>
                <th class="px-3 py-2">Usuario</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              @for (m of movimientos(); track m.id) {
                <tr>
                  <td class="px-3 py-2">
                    <span [class]="m.tipo === 'ENTRADA' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'" class="px-2 py-0.5 rounded-full text-xs font-medium">
                      {{ m.tipo }}
                    </span>
                  </td>
                  <td class="px-3 py-2 font-medium">{{ m.medicamentoNombre }}</td>
                  <td class="px-3 py-2">{{ m.numeroLote }}</td>
                  <td class="px-3 py-2 font-semibold">{{ m.cantidad }}</td>
                  <td class="px-3 py-2 text-slate-600">{{ m.motivo }}</td>
                  <td class="px-3 py-2 text-slate-500">{{ m.usuarioEmail }}</td>
                </tr>
              } @empty {
                <tr><td colspan="6" class="px-3 py-6 text-center text-slate-400">No hay movimientos registrados.</td></tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `
})
export class InventarioPageComponent implements OnInit {
  private inventarioService = inject(InventarioService);

  tab = signal<'productos' | 'alertas' | 'movimientos'>('productos');
  productos = signal<ProductoInventario[]>([]);
  alertas = signal<AlertaInventario[]>([]);
  movimientos = signal<MovimientoInventario[]>([]);
  mensaje = signal<string | null>(null);
  error = signal<string | null>(null);

  nuevoProd = { nombre: '', principioActivo: '', concentracion: '', unidadMedida: 'unidad', stockMinimo: 5 };
  movForm = { medicamentoId: '', numeroLote: '', fechaVencimiento: '', cantidad: 1, motivo: '' };

  ngOnInit(): void {
    this.cargarTodo();
  }

  cargarTodo(): void {
    this.inventarioService.listarProductos().subscribe({ next: (d) => this.productos.set(d) });
    this.inventarioService.obtenerAlertas().subscribe({ next: (d) => this.alertas.set(d) });
    this.inventarioService.listarMovimientos().subscribe({ next: (d) => this.movimientos.set(d) });
  }

  crearProducto(): void {
    this.error.set(null);
    this.mensaje.set(null);
    this.inventarioService.registrarProducto(this.nuevoProd).subscribe({
      next: () => {
        this.mensaje.set('Producto registrado correctamente.');
        this.nuevoProd = { nombre: '', principioActivo: '', concentracion: '', unidadMedida: 'unidad', stockMinimo: 5 };
        this.cargarTodo();
      },
      error: (err) => this.error.set(err?.error?.message || 'Error al registrar producto')
    });
  }

  registrarEntrada(): void {
    this.error.set(null);
    this.mensaje.set(null);
    this.inventarioService.registrarEntrada(this.movForm).subscribe({
      next: () => {
        this.mensaje.set('Entrada registrada correctamente.');
        this.cargarTodo();
      },
      error: (err) => this.error.set(err?.error?.message || 'Error al registrar entrada')
    });
  }

  registrarSalida(): void {
    this.error.set(null);
    this.mensaje.set(null);
    this.inventarioService.registrarSalida({
      medicamentoId: this.movForm.medicamentoId,
      cantidad: this.movForm.cantidad,
      motivo: this.movForm.motivo
    }).subscribe({
      next: () => {
        this.mensaje.set('Salida PEPS/FIFO registrada correctamente.');
        this.cargarTodo();
      },
      error: (err) => this.error.set(err?.error?.message || 'Stock insuficiente o error al registrar salida')
    });
  }
}
