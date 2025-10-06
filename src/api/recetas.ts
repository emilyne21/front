import api from './axios'
import { ENDPOINTS } from './endpoints'
import type { 
  Receta, 
  RecetaFormData, 
  RecetaDetalleItem,
  RecetaFilters,
  HealthStatus
} from '../types'

// Health check
export const health = async (): Promise<HealthStatus> => {
  const response = await api.get(`${ENDPOINTS.RECETAS}/recetas/healthz`)
  return {
    service: 'recetas',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// Recetas - Usando endpoints reales
export const crearReceta = async (data: RecetaFormData): Promise<Receta> => {
  const response = await api.post(`${ENDPOINTS.RECETAS}/recetas`, data)
  return response.data
}

export const listarRecetas = async (filters: RecetaFilters = {}): Promise<Receta[]> => {
  const queryString = new URLSearchParams()
  if (filters.estado) queryString.append('estado', filters.estado)
  if (filters.desde) queryString.append('desde', filters.desde)
  if (filters.hasta) queryString.append('hasta', filters.hasta)
  
  const response = await api.get(`${ENDPOINTS.RECETAS}/recetas?${queryString.toString()}`)
  return response.data
}

export const obtenerReceta = async (id: number): Promise<Receta> => {
  const response = await api.get(`${ENDPOINTS.RECETAS}/recetas/${id}`)
  return response.data
}

export const agregarDetalle = async (id_receta: number, data: RecetaDetalleItem): Promise<RecetaDetalleItem> => {
  const response = await api.post(`${ENDPOINTS.RECETAS}/recetas/${id_receta}/detalle`, data)
  return response.data
}
