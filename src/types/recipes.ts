// Recipes types according to backend specifications
export interface IRecipeHeader {
  id_receta: number | string;
  id_sucursal: number;
  fecha_receta: string;
  paciente?: string;
  medico?: string;
  estado?: string;
  detalles?: IRecipeDetailLine[];
}

export interface IRecipeDetailLine {
  id_receta?: number | string;
  id_producto: string;
  cantidad: number;
}

export interface IRecipeWithDetails extends IRecipeHeader {
  detalle: IRecipeDetailLine[];
}

export interface IRecipeFormData {
  id_sucursal: number;
  paciente?: string;
  medico?: string;
}

export interface IRecipeFilters {
  estado?: string;
  desde?: string;
  hasta?: string;
  busqueda?: string;
}

export interface IDispensacion {
  id_receta: number | string;
  id_sucursal: number;
  fecha_dispensacion: string;
  items: IRecipeDetailLine[];
}

export interface HealthStatus {
  service: string;
  status: 'OK' | 'FAIL';
  timestamp: string;
  response_time?: number;
}
