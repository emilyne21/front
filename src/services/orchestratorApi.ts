import { http, withBase } from "./http";
import type { IDisponibilidadResponse, IFichaProductoResponse, IValidacionRecetaResponse, IDisponibilidadFilters } from "../types/orchestrator";

const orch = withBase("/orquestador");

export const getDisponibilidad = (params: IDisponibilidadFilters = {}) =>
  http.get<IDisponibilidadResponse>(orch("disponibilidad"), { params }).then(r => r.data);

export const getFichaProducto = (productoId: string | number) =>
  http.get<IFichaProductoResponse>(orch(`ficha-producto/${encodeURIComponent(String(productoId))}`)).then(r => r.data);

export const validarReceta = (id_receta: number | string) =>
  http.post<IValidacionRecetaResponse>(orch("receta/validar"), { id_receta }).then(r => r.data);

export const verValidacion = (id: string) =>
  http.get<IValidacionRecetaResponse>(orch(`receta/${id}/validacion`)).then(r => r.data);