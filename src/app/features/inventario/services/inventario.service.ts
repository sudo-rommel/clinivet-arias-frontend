import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface ProductoInventario {
  id: string;
  nombre: string;
  principioActivo?: string;
  concentracion?: string;
  unidadMedida: string;
  stockMinimo: number;
  stockTotal: number;
  bajoStock: boolean;
  activo: boolean;
}

export interface AlertaInventario {
  tipoAlerta: string;
  medicamentoId: string;
  medicamentoNombre: string;
  numeroLote: string;
  cantidadActual: number;
  stockMinimo: number;
  fechaVencimiento?: string;
}

export interface MovimientoInventario {
  id: string;
  medicamentoId: string;
  medicamentoNombre: string;
  numeroLote: string;
  tipo: string;
  cantidad: number;
  motivo: string;
  usuarioEmail: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class InventarioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/inventario`;

  listarProductos(): Observable<ProductoInventario[]> {
    return this.http.get<ProductoInventario[]>(`${this.apiUrl}/productos`);
  }

  registrarProducto(data: any): Observable<ProductoInventario> {
    return this.http.post<ProductoInventario>(`${this.apiUrl}/productos`, data);
  }

  registrarEntrada(data: any): Observable<MovimientoInventario> {
    return this.http.post<MovimientoInventario>(`${this.apiUrl}/entrada`, data);
  }

  registrarSalida(data: any): Observable<MovimientoInventario[]> {
    return this.http.post<MovimientoInventario[]>(`${this.apiUrl}/salida`, data);
  }

  obtenerAlertas(): Observable<AlertaInventario[]> {
    return this.http.get<AlertaInventario[]>(`${this.apiUrl}/alertas`);
  }

  listarMovimientos(): Observable<MovimientoInventario[]> {
    return this.http.get<MovimientoInventario[]>(`${this.apiUrl}/movimientos`);
  }
}
