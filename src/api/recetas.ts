import { http, withBase } from '../services/http'
import type { 
  IRecipeHeader, 
  IRecipeFormData, 
  IRecipeDetailLine,
  IRecipeFilters,
  HealthStatus
} from '../types/recipes'

const base = withBase('/recetas')

// Health check
export const health = async (): Promise<HealthStatus> => {
  const response = await http.get(base('healthz'))
  return {
    service: 'recetas',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// Recetas - Usando endpoints reales
export const crearReceta = async (data: IRecipeFormData): Promise<IRecipeHeader> => {
  return http.post<IRecipeHeader>(base(''), data).then(r => r.data)
}

export const listarRecetas = async (filters: IRecipeFilters = {}): Promise<IRecipeHeader[]> => {
  return http.get<IRecipeHeader[]>(base(''), { params: filters }).then(r => r.data)
}

export const obtenerReceta = async (id: number): Promise<IRecipeHeader> => {
  return http.get<IRecipeHeader>(base(`${id}`)).then(r => r.data)
}

export const agregarDetalle = async (id_receta: number, data: IRecipeDetailLine): Promise<IRecipeDetailLine> => {
  return http.post<IRecipeDetailLine>(base(`${id_receta}/detalle`), data).then(r => r.data)
}
