import api from './axios'
import { ENDPOINTS } from './endpoints'
import type { 
  Producto, 
  ProductoFormData,
  ProductoFilters,
  PaginatedResponse,
  HealthStatus
} from '../types'

// Health check
export const health = async (): Promise<HealthStatus> => {
  const response = await api.get(`${ENDPOINTS.CATALOGO}/catalogo/healthz`)
  return {
    service: 'catalogo',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// Productos
export const buscarProductos = async (filters: ProductoFilters = {}): Promise<PaginatedResponse<Producto>> => {
  const queryString = new URLSearchParams()
  if (filters.busqueda) queryString.append('busqueda', filters.busqueda)
  if (filters.codigo_atc) queryString.append('codigo_atc', filters.codigo_atc)
  if (filters.requiere_receta !== undefined) queryString.append('requiere_receta', String(filters.requiere_receta))
  if (filters.habilitado !== undefined) queryString.append('habilitado', String(filters.habilitado))
  if (filters.tamano_pagina) queryString.append('tamano_pagina', String(filters.tamano_pagina))
  if (filters.pagina) queryString.append('pagina', String(filters.pagina))
  
  const response = await api.get(`${ENDPOINTS.CATALOGO}/catalogo/productos?${queryString.toString()}`)
  return response.data
}

export const getProducto = async (id: string): Promise<Producto> => {
  const response = await api.get(`${ENDPOINTS.CATALOGO}/catalogo/productos/${id}`)
  return response.data
}

export const getPorEan = async (ean: string): Promise<Producto> => {
  const response = await api.get(`${ENDPOINTS.CATALOGO}/catalogo/productos/codigos-barras/${ean}`)
  return response.data
}

export const crearProducto = async (data: ProductoFormData): Promise<Producto> => {
  const response = await api.post(`${ENDPOINTS.CATALOGO}/catalogo/productos`, data)
  return response.data
}

export const upsertProducto = async (id: string, data: ProductoFormData): Promise<Producto> => {
  const response = await api.put(`${ENDPOINTS.CATALOGO}/catalogo/productos/${id}`, data)
  return response.data
}
