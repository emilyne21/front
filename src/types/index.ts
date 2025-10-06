// Inventario types
export interface Sucursal {
  id_sucursal: number;
  nombre: string;
  distrito: string;
  direccion?: string;
}

export interface StockRow {
  id_sucursal: number;
  id_producto: string;
  stock_actual: number;
  umbral_reposicion: number;
  fecha_actualizacion: string;
}

export interface Movimiento {
  id: number;
  id_sucursal: number;
  id_producto: string;
  tipo_movimiento: 'ENTRADA' | 'EGRESO';
  cantidad: number;
  fecha_movimiento: string;
  motivo?: string;
}

// Catálogo types
export interface Producto {
  _id: string;
  nombre: string;
  codigo_atc?: string;
  requiere_receta?: boolean;
  habilitado?: boolean;
  keywords?: string[];
  variantes?: ProductoVariante[];
}

export interface ProductoVariante {
  codigo_barras: string;
  forma_farmaceutica?: string;
  concentracion_dosis?: string;
  unidades_por_paquete?: number;
}

// Recetas types
export interface Receta {
  id_receta: number;
  id_sucursal: number;
  nombre_paciente?: string;
  fecha_receta: string;
  estado: string;
  detalles?: RecetaDetalleItem[];
}

export interface RecetaDetalleItem {
  id_producto: string;
  cantidad: number;
}

// Orquestador types
export interface ValidacionRecetaItem {
  id_producto: string;
  solicitado: number;
  disponible: number;
  ok?: boolean;
  id_sucursal_sugerida?: number | null;
}

export interface DisponibilidadItem {
  id_producto: string;
  nombre_producto: string;
  stock_total: number;
  sucursales: {
    id_sucursal: number;
    nombre_sucursal: string;
    stock: number;
  }[];
}

// Analítico types
export interface KpiStockout {
  producto: string;
  nombre: string;
  stockout_dias: number;
  distrito: string;
}

export interface KpiFillRate {
  fecha: string;
  fill_rate: number;
  distrito?: string;
}

export interface TopQuiebre {
  producto: string;
  nombre: string;
  quiebres: number;
  ultimo_quiebre?: string;
  distrito?: string;
}

export interface KpiCobertura {
  producto?: string;
  nombre?: string;
  dias_stock?: number;
  distrito: string;
  cobertura: number;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  pagina: number;
  tamano_pagina: number;
  total_paginas: number;
}

// Health check types
export interface HealthStatus {
  service: string;
  status: 'OK' | 'FAIL';
  timestamp: string;
  response_time?: number;
}

// Form types
export interface SucursalFormData {
  nombre: string;
  distrito: string;
  direccion?: string;
}

export interface ProductoFormData {
  nombre: string;
  codigo_atc?: string;
  requiere_receta?: boolean;
  habilitado?: boolean;
  keywords?: string[];
}

export interface RecetaFormData {
  id_sucursal: number;
  nombre_paciente?: string;
}

export interface StockAjusteData {
  id_sucursal: number;
  id_producto: string;
  ajuste: number;
  motivo: string;
}

// Search/Filter types
export interface SucursalFilters {
  distrito?: string;
}

export interface StockFilters {
  id_producto?: string;
  id_sucursal?: number;
  distrito?: string;
}

export interface MovimientoFilters {
  producto_id?: string;
  sucursal_id?: number;
}

export interface ProductoFilters {
  busqueda?: string;
  codigo_atc?: string;
  requiere_receta?: boolean;
  habilitado?: boolean;
  tamano_pagina?: number;
  pagina?: number;
}

export interface RecetaFilters {
  estado?: string;
  desde?: string;
  hasta?: string;
  busqueda?: string;
}

export interface DisponibilidadFilters {
  producto?: string;
  busqueda?: string;
  distrito?: string;
  stock_minimo?: number;
}

export interface AnaliticoFilters {
  distrito?: string;
  desde?: string;
  hasta?: string;
  limite?: number;
}
