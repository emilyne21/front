import api from './axios'
import { ENDPOINTS } from './endpoints'
import type { 
  Sucursal, 
  SucursalFormData, 
  StockRow, 
  StockFilters, 
  StockAjusteData,
  Movimiento,
  MovimientoFilters,
  HealthStatus
} from '../types'

// Health check
export const getHealth = async (): Promise<HealthStatus> => {
  const response = await api.get(`${ENDPOINTS.INVENTARIO}/inventario/healthz`)
  return {
    service: 'inventario',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// Sucursales
export const listSucursales = async (filters: { distrito?: string } = {}): Promise<Sucursal[]> => {
  const queryString = new URLSearchParams()
  if (filters.distrito) queryString.append('distrito', filters.distrito)
  
  const response = await api.get(`${ENDPOINTS.INVENTARIO}/inventario/sucursales?${queryString.toString()}`)
  return response.data
}

export const createSucursal = async (data: SucursalFormData): Promise<Sucursal> => {
  const response = await api.post(`${ENDPOINTS.INVENTARIO}/inventario/sucursales`, data)
  return response.data
}

export const updateSucursal = async (id: number, data: SucursalFormData): Promise<Sucursal> => {
  const response = await api.put(`${ENDPOINTS.INVENTARIO}/inventario/sucursales/${id}`, data)
  return response.data
}

// Stock
export const listStock = async (filters: StockFilters = {}): Promise<StockRow[]> => {
  const queryString = new URLSearchParams()
  if (filters.id_producto) queryString.append('id_producto', filters.id_producto)
  if (filters.id_sucursal) queryString.append('id_sucursal', String(filters.id_sucursal))
  if (filters.distrito) queryString.append('distrito', filters.distrito)
  
  const response = await api.get(`${ENDPOINTS.INVENTARIO}/inventario/stock?${queryString.toString()}`)
  return response.data
}

export const patchStock = async (data: StockAjusteData): Promise<StockRow> => {
  const response = await api.patch(`${ENDPOINTS.INVENTARIO}/inventario/stock`, data)
  return response.data
}

// Movimientos
export const listMovimientos = async (filters: MovimientoFilters = {}): Promise<Movimiento[]> => {
  const queryString = new URLSearchParams()
  if (filters.producto_id) queryString.append('producto_id', filters.producto_id)
  if (filters.sucursal_id) queryString.append('sucursal_id', String(filters.sucursal_id))
  
  const response = await api.get(`${ENDPOINTS.INVENTARIO}/inventario/movimientos?${queryString.toString()}`)
  return response.data
}
