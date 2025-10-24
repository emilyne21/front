import { http, withBase } from './http'
import type { 
  IAnalyticResponse, 
  IStockBajoRow, 
  IStockOutRow, 
  ICoberturaRow, 
  IStockBajoFilters, 
  IStockOutFilters, 
  ICoberturaFilters 
} from '../types/analytics'

const base = withBase('/analitico')

export const getStockBajo = (params: IStockBajoFilters = {}): Promise<IAnalyticResponse<IStockBajoRow>> => {
  return http.get<IAnalyticResponse<IStockBajoRow>>(base('vista/stock_bajo'), { params }).then(r => r.data)
}

export const getKpiStockout = (params: IStockOutFilters = {}): Promise<IAnalyticResponse<IStockOutRow>> => {
  return http.get<IAnalyticResponse<IStockOutRow>>(base('kpi/stockout'), { params }).then(r => r.data)
}

export const getKpiCobertura = (params: ICoberturaFilters = {}): Promise<IAnalyticResponse<ICoberturaRow>> => {
  return http.get<IAnalyticResponse<ICoberturaRow>>(base('kpi/cobertura'), { params }).then(r => r.data)
}

export const getHealth = (): Promise<{ status: string; timestamp: string }> => {
  return http.get<{ status: string; timestamp: string }>(base('healthz')).then(r => r.data)
}
