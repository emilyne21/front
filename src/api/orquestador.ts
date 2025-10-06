import api from './axios'
import { ENDPOINTS } from './endpoints'
import type { 
  DisponibilidadItem,
  DisponibilidadFilters,
  ValidacionRecetaItem,
  HealthStatus
} from '../types'

// Health check
export const health = async (): Promise<HealthStatus> => {
  const response = await api.get(`${ENDPOINTS.ORQUESTADOR}/orquestador/healthz`)
  return {
    service: 'orquestador',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// Disponibilidad
export const disponibilidad = async (filters: DisponibilidadFilters = {}): Promise<DisponibilidadItem[]> => {
  const queryString = new URLSearchParams()
  if (filters.producto) queryString.append('producto', filters.producto)
  if (filters.busqueda) queryString.append('busqueda', filters.busqueda)
  if (filters.distrito) queryString.append('distrito', filters.distrito)
  if (filters.stock_minimo !== undefined) queryString.append('stock_minimo', String(filters.stock_minimo))
  
  const response = await api.get(`${ENDPOINTS.ORQUESTADOR}/orquestador/disponibilidad?${queryString.toString()}`)
  return response.data
}

export const fichaProducto = async (id: string): Promise<any> => {
  const response = await api.get(`${ENDPOINTS.ORQUESTADOR}/orquestador/ficha-producto/${id}`)
  return response.data
}

// Validación de recetas
export const validarReceta = async (data: { id_receta: number }): Promise<{ id_validacion: string }> => {
  const response = await api.post(`${ENDPOINTS.ORQUESTADOR}/orquestador/receta/validar`, data)
  return response.data
}

export const verValidacion = async (id: string): Promise<ValidacionRecetaItem[]> => {
  const response = await api.get(`${ENDPOINTS.ORQUESTADOR}/orquestador/receta/${id}/validacion`)
  return response.data
}
