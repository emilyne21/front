// Catalog types according to backend specifications
export interface IProduct {
  _id: string;
  nombre: string;
  codigo_atc?: string;
  requiere_receta?: boolean;
  activo: boolean;
  habilitado?: boolean;
  keywords: string[];
  variantes: IProductVariant[];
  creado_en: string;
  actualizado_en: string;
}

export interface IProductVariant {
  codigo_barras: string;
  forma_farmaceutica?: string;
  concentracion_dosis?: string;
  unidades_por_paquete?: number;
}

export interface IPaginated<T> {
  total: number;
  pagina: number;
  tamano_pagina: number;
  items: T[];
}

export interface IProductFilters {
  keyword?: string;
  codigo_atc?: string;
  requiere_receta?: boolean;
  activo?: boolean;
  tamano_pagina?: number;
  pagina?: number;
}

export interface IProductFormData {
  nombre: string;
  codigo_atc?: string;
  requiere_receta?: boolean;
  activo?: boolean;
  keywords?: string[];
  variantes?: IProductVariant[];
}

export interface HealthStatus {
  service: string;
  status: 'OK' | 'FAIL';
  timestamp: string;
  response_time?: number;
}
