// Inventory types according to backend specifications
export interface ISucursal {
  id_sucursal: number;
  nombre: string;
  distrito: string;
  direccion?: string;
}

export interface IStockItem {
  id_sucursal: number;
  id_producto: string;
  stock_actual: number;
  umbral_reposicion: number;
  fecha_actualizacion?: string;
}

export interface IMovimientoStock {
  id: number;
  id_sucursal: number;
  id_producto: string;
  tipo_movimiento: 'ENTRADA' | 'EGRESO';
  cantidad: number;
  fecha_movimiento: string;
  motivo?: string;
}

export interface IStockAdjustment {
  id_sucursal: number;
  id_producto: string;
  ajuste: number;
  motivo?: string;
}

export interface ISucursalFormData {
  nombre: string;
  distrito: string;
  direccion?: string;
}

export interface IStockFilters {
  id_producto?: string;
  idProducto?: string; // Alternative naming
  id_sucursal?: number;
  idSucursal?: number; // Alternative naming
  distrito?: string;
}

export interface IMovimientoFilters {
  producto_id?: string;
  sucursal_id?: number;
}

export interface ISucursalFilters {
  distrito?: string;
}

export interface HealthStatus {
  service: string;
  status: 'OK' | 'FAIL';
  timestamp: string;
  response_time?: number;
}
