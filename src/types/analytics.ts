// Analytics types according to backend specifications
export interface IAnalyticMeta {
  page: number;
  limit: number;
  total: number;
  has_more: boolean;
}

export interface IAnalyticResponse<T> {
  meta: IAnalyticMeta;
  data: T[];
}

export interface IStockBajoRow {
  sucursal: string;
  producto: string;
  stock_actual: number;
  umbral_reposicion: number;
  cantidad_a_reponer: number;
  rownum: number;
}

export interface IStockOutRow {
  distrito: string;
  id_producto: string;
  nombre_producto: string;
  stock_total_distrito: number;
  umbral_reposicion: number;
  en_alerta: boolean;
  rownum: number;
}

export interface ICoberturaRow {
  id_sucursal: number;
  nombre_sucursal: string;
  distrito?: string;
  id_producto: string;
  nombre_producto: string;
  stock_actual: number;
  demanda_promedio_diaria: number | null;
  dias_cobertura_estimados: number | null;
  rownum: number;
}

export interface IStockBajoFilters {
  page?: number;
  limit?: number;
  distrito_o_sucursal?: string;
  producto?: string;
  solo_alerta?: boolean;
}

export interface IStockOutFilters {
  page?: number;
  limit?: number;
  distrito?: string;
  producto?: string;
  solo_alerta?: boolean;
}

export interface ICoberturaFilters {
  page?: number;
  limit?: number;
  distrito?: string;
  producto?: string;
  demanda_positiva?: boolean;
  min_dias?: number;
  max_dias?: number;
}

export interface HealthStatus {
  service: string;
  status: 'OK' | 'FAIL';
  timestamp: string;
  response_time?: number;
}
