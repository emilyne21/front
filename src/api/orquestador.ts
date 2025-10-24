import { http, withBase } from '../services/http'
import type { 
  IDisponibilidadResponse,
  IDisponibilidadFilters,
  IValidacionRecetaResponse,
  HealthStatus
} from '../types/orchestrator'

const base = withBase('/orquestador')

// Health check
export const health = async (): Promise<HealthStatus> => {
  const response = await http.get(base('healthz'))
  return {
    service: 'orquestador',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// Disponibilidad
export const disponibilidad = async (filters: IDisponibilidadFilters): Promise<IDisponibilidadResponse> => {
  return http.get<IDisponibilidadResponse>(base('disponibilidad'), { params: filters }).then(r => r.data)
}

export const fichaProducto = async (id: string): Promise<any> => {
  return http.get(base(`ficha-producto/${id}`)).then(r => r.data)
}

// Validación de recetas
export const validarReceta = async (data: { id_receta: number }): Promise<IValidacionRecetaResponse> => {
  return http.post<IValidacionRecetaResponse>(base('receta/validar'), data).then(r => r.data)
}

export const verValidacion = async (id: string): Promise<IValidacionRecetaResponse> => {
  return http.get<IValidacionRecetaResponse>(base(`receta/${id}/validacion`)).then(r => r.data)
}
