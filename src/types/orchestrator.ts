// Orchestrator types according to backend specifications
export interface IProduct {
  _id: string;
  nombre: string;
  codigo_atc?: string | null;
  requiere_receta?: boolean | null;
  activo: boolean;
  keywords: string[];
  variantes: IProductVariant[];
  creado_en: string;
  actualizado_en: string;
}

export interface IProductVariant {
  codigo_barras: string;
  forma_farmaceutica?: string | null;
  concentracion_dosis?: string | null;
  unidades_por_paquete?: number | null;
}

export interface IStockItem {
  id_sucursal: number;
  id_producto: string;
  stock_actual: number;
  umbral_reposicion: number;
  fecha_actualizacion?: string;
}

export interface IDisponibilidadItem {
  producto: IProduct;
  sucursales: IStockItem[];
}

export interface IDisponibilidadResponse {
  items: IDisponibilidadItem[];
}

export interface IFichaProductoResponse {
  producto: IProduct;
  agregados: {
    stock_por_distrito: Record<string, number>;
  };
}

export interface IValidacionRecetaItem {
  id_producto: string;
  solicitado: number;
  disponible: number;
  ok: boolean;
  id_sucursal_sugerida?: number;
}

export interface IValidacionRecetaResponse {
  id_receta: number | string;
  items: IValidacionRecetaItem[];
  estado_sugerido: 'VALIDADA' | 'PARCIAL' | 'RECHAZADA';
  id_validacion?: string;
}

export interface IDisponibilidadFilters {
  distrito?: string;
  producto?: string;
  keyword?: string;
  stock_minimo?: number;
}

export interface IValidacionRecetaRequest {
  id_receta: number | string;
}

export interface HealthStatus {
  service: string;
  status: 'OK' | 'FAIL';
  timestamp: string;
  response_time?: number;
}
