import { http, withBase } from '../services/http'
import type { 
  ISucursal, 
  ISucursalFormData, 
  IStockItem, 
  IStockFilters, 
  IStockAdjustment,
  IMovimientoStock,
  IMovimientoFilters,
  HealthStatus
} from '../types/inventory'

const base = withBase('/inventario')

// Health check
export const getHealth = async (): Promise<HealthStatus> => {
  const response = await http.get(base('healthz'))
  return {
    service: 'inventario',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// Sucursales
export const listSucursales = async (filters: { distrito?: string } = {}): Promise<ISucursal[]> => {
  return http.get<ISucursal[]>(base('sucursales'), { params: filters }).then(r => r.data)
}

export const createSucursal = async (data: ISucursalFormData): Promise<ISucursal> => {
  return http.post<ISucursal>(base('sucursales'), data).then(r => r.data)
}

export const updateSucursal = async (id: number, data: ISucursalFormData): Promise<ISucursal> => {
  return http.put<ISucursal>(base(`sucursales/${id}`), data).then(r => r.data)
}

// Stock
export const listStock = async (filters: IStockFilters = {}): Promise<IStockItem[]> => {
  return http.get<IStockItem[]>(base('stock'), { params: filters }).then(r => r.data)
}

export const patchStock = async (data: IStockAdjustment): Promise<IStockItem> => {
  return http.patch<IStockItem>(base('stock'), data).then(r => r.data)
}

// Movimientos
export const listMovimientos = async (filters: IMovimientoFilters = {}): Promise<IMovimientoStock[]> => {
  return http.get<IMovimientoStock[]>(base('movimientos'), { params: filters }).then(r => r.data)
}
