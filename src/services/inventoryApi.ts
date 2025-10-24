import { http, withBase } from "./http";
import type { ISucursal, IStockItem, IMovimientoStock, ISucursalFormData, IStockAdjustment } from "../types/inventory";

const inv = withBase("/inventario");

// Sucursales
export const getSucursales = (params?: { distrito?: string }) =>
  http.get<ISucursal[]>(inv("sucursales"), { params }).then(r => r.data);

export const getSucursal = (id: number) =>
  http.get<ISucursal>(inv(`sucursales/${id}`)).then(r => r.data);

export const createSucursal = (body: ISucursalFormData) =>
  http.post<ISucursal>(inv("sucursales"), body).then(r => r.data);

export const updateSucursal = (id: number, body: Partial<ISucursalFormData>) =>
  http.put<ISucursal>(inv(`sucursales/${id}`), body).then(r => r.data);

// Stock
export const getStock = (params?: {
  id_producto?: string;
  id_sucursal?: number;
  distrito?: string;
}) => http.get<IStockItem[]>(inv("stock"), { params }).then(r => r.data);

export const patchStock = (body: IStockAdjustment) =>
  http.patch<IStockItem>(inv("stock"), body).then(r => r.data);

// Movimientos
export const getMovimientos = (params?: { producto_id?: string; sucursal_id?: number }) =>
  http.get<IMovimientoStock[]>(inv("movimientos"), { params }).then(r => r.data);

export const createMovimiento = (body: IMovimientoStock) =>
  http.post<IMovimientoStock>(inv("movimientos"), body).then(r => r.data);