import { http, withBase } from './http'
import type { 
  IRecipeHeader, 
  IRecipeWithDetails, 
  IRecipeDetailLine, 
  IRecipeFormData, 
  IRecipeFilters,
  IDispensacion 
} from '../types/recipes'

const base = withBase('/recetas')

export const createRecipe = (body: IRecipeFormData): Promise<IRecipeHeader> => {
  return http.post<IRecipeHeader>(base('recetas'), body).then(r => r.data)
}

export const getRecipeById = (id: number | string): Promise<IRecipeWithDetails> => {
  return http.get<IRecipeWithDetails>(base(`recetas/${id}`)).then(r => r.data)
}

export const listRecipes = (params: IRecipeFilters = {}): Promise<IRecipeHeader[]> => {
  return http.get<IRecipeHeader[]>(base('recetas'), { params }).then(r => r.data)
}

export const addRecipeDetail = (id: number | string, line: IRecipeDetailLine): Promise<IRecipeDetailLine> => {
  return http.post<IRecipeDetailLine>(base(`recetas/${id}/detalle`), line).then(r => r.data)
}

export const createDispensacion = (body: IDispensacion): Promise<IDispensacion> => {
  return http.post<IDispensacion>(base('dispensaciones'), body).then(r => r.data)
}
