import { http, withBase } from '../services/http'
import type { 
  IProduct, 
  IProductFormData,
  IProductFilters,
  IPaginated,
  HealthStatus
} from '../types/catalog'

const base = withBase('/catalogo')

// Health check
export const health = async (): Promise<HealthStatus> => {
  const response = await http.get(base('healthz'))
  return {
    service: 'catalogo',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// Productos
export const buscarProductos = async (filters: IProductFilters = {}): Promise<IPaginated<IProduct>> => {
  return http.get<IPaginated<IProduct>>(base('productos'), { params: filters }).then(r => r.data)
}

export const getProducto = async (id: string): Promise<IProduct> => {
  return http.get<IProduct>(base(`productos/${id}`)).then(r => r.data)
}

export const getPorEan = async (ean: string): Promise<IProduct> => {
  return http.get<IProduct>(base(`productos/codigos-barras/${ean}`)).then(r => r.data)
}

export const crearProducto = async (data: IProductFormData): Promise<IProduct> => {
  return http.post<IProduct>(base('productos'), data).then(r => r.data)
}

export const upsertProducto = async (id: string, data: IProductFormData): Promise<IProduct> => {
  return http.put<IProduct>(base(`productos/${id}`), data).then(r => r.data)
}
