import { http, withBase } from './http'
import type { IProduct, IPaginated, IProductFilters, IProductFormData } from '../types/catalog'

const base = withBase('/catalogo')

export const getProducts = (params: IProductFilters = {}): Promise<IPaginated<IProduct>> => {
  return http.get<IPaginated<IProduct>>(base('productos'), { params }).then(r => r.data)
}

export const getProductById = (id: string): Promise<IProduct> => {
  return http.get<IProduct>(base(`productos/${id}`)).then(r => r.data)
}

export const createProduct = (body: IProductFormData): Promise<IProduct> => {
  return http.post<IProduct>(base('productos'), body).then(r => r.data)
}

export const updateProduct = (id: string, body: Partial<IProductFormData>): Promise<IProduct> => {
  return http.put<IProduct>(base(`productos/${id}`), body).then(r => r.data)
}

export const getProductByEan = (ean: string): Promise<IProduct> => {
  return http.get<IProduct>(base(`productos/codigos-barras/${ean}`)).then(r => r.data)
}
