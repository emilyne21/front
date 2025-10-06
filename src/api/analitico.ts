import api from './axios'
import { ENDPOINTS } from './endpoints'
import type { 
  KpiStockout,
  KpiFillRate,
  TopQuiebre,
  KpiCobertura,
  AnaliticoFilters,
  HealthStatus
} from '../types'

// Health check
export const health = async (): Promise<HealthStatus> => {
  const response = await api.get(`${ENDPOINTS.ANALITICO}/analitico/healthz`)
  return {
    service: 'analitico',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// KPIs
export const kpiStockout = async (filters: AnaliticoFilters = {}): Promise<KpiStockout[]> => {
  try {
    const queryString = new URLSearchParams()
    if (filters.distrito) queryString.append('distrito', filters.distrito)
    
    const response = await api.get(`${ENDPOINTS.ANALITICO}/analitico/kpi/stockout?${queryString.toString()}`)
    return response.data
  } catch (error) {
    console.warn('KPI Stockout no disponible:', error)
    // Datos mock para demostración
    return [
      {
        producto: '1',
        nombre: 'Ibuprofeno 400mg',
        stockout_dias: 3,
        distrito: 'Surco'
      },
      {
        producto: '2',
        nombre: 'Paracetamol 500mg',
        stockout_dias: 1,
        distrito: 'Miraflores'
      }
    ]
  }
}

export const kpiFillRate = async (filters: AnaliticoFilters = {}): Promise<KpiFillRate[]> => {
  try {
    const queryString = new URLSearchParams()
    if (filters.desde) queryString.append('desde', filters.desde)
    if (filters.hasta) queryString.append('hasta', filters.hasta)
    if (filters.distrito) queryString.append('distrito', filters.distrito)
    
    const response = await api.get(`${ENDPOINTS.ANALITICO}/analitico/kpi/fill-rate?${queryString.toString()}`)
    return response.data
  } catch (error) {
    console.warn('KPI Fill Rate no disponible:', error)
    // Datos mock para demostración
    return [
      { fecha: '2024-01-01', fill_rate: 85.5 },
      { fecha: '2024-01-02', fill_rate: 92.3 },
      { fecha: '2024-01-03', fill_rate: 78.9 },
      { fecha: '2024-01-04', fill_rate: 95.1 },
      { fecha: '2024-01-05', fill_rate: 88.7 }
    ]
  }
}

export const topQuiebres = async (filters: AnaliticoFilters = {}): Promise<TopQuiebre[]> => {
  try {
    const queryString = new URLSearchParams()
    if (filters.limite) queryString.append('limite', String(filters.limite))
    
    const response = await api.get(`${ENDPOINTS.ANALITICO}/analitico/top/quiebres?${queryString.toString()}`)
    return response.data
  } catch (error) {
    console.warn('Top Quiebres no disponible:', error)
    // Datos mock para demostración
    return [
      { producto: '1', nombre: 'Ibuprofeno 400mg', quiebres: 15, distrito: 'Surco' },
      { producto: '2', nombre: 'Paracetamol 500mg', quiebres: 12, distrito: 'Miraflores' },
      { producto: '3', nombre: 'Aspirina 100mg', quiebres: 8, distrito: 'San Isidro' }
    ]
  }
}

export const kpiCobertura = async (): Promise<KpiCobertura[]> => {
  try {
    const response = await api.get(`${ENDPOINTS.ANALITICO}/analitico/kpi/cobertura`)
    return response.data
  } catch (error) {
    console.warn('KPI Cobertura no disponible:', error)
    // Datos mock para demostración
    return [
      { distrito: 'Surco', cobertura: 85.5 },
      { distrito: 'Miraflores', cobertura: 92.3 },
      { distrito: 'San Isidro', cobertura: 78.9 },
      { distrito: 'Barranco', cobertura: 95.1 }
    ]
  }
}
