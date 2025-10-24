import { http, withBase } from '../services/http'
import type { 
  IStockOutRow,
  IAnalyticResponse,
  ICoberturaRow,
  IStockOutFilters,
  HealthStatus
} from '../types/analytics'

const base = withBase('/analitico')

// Health check
export const health = async (): Promise<HealthStatus> => {
  const response = await http.get(base('healthz'))
  return {
    service: 'analitico',
    status: 'OK',
    timestamp: new Date().toISOString(),
    response_time: response.headers['x-response-time'] || 0
  }
}

// KPIs
export const kpiStockout = async (filters: IStockOutFilters = {}): Promise<IAnalyticResponse<IStockOutRow>> => {
  return http.get<IAnalyticResponse<IStockOutRow>>(base('kpi/stockout'), { params: filters }).then(r => r.data)
}

export const kpiCobertura = async (filters: any = {}): Promise<IAnalyticResponse<ICoberturaRow>> => {
  return http.get<IAnalyticResponse<ICoberturaRow>>(base('kpi/cobertura'), { params: filters }).then(r => r.data)
}
