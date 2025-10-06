import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function buildQueryString(params: Record<string, any>): string {
  const searchParams = new URLSearchParams()
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(item => searchParams.append(key, String(item)))
      } else {
        searchParams.append(key, String(value))
      }
    }
  })
  
  const queryString = searchParams.toString()
  return queryString ? `?${queryString}` : ''
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'PEN'
  }).format(amount)
}

export function formatNumber(number: number): string {
  return new Intl.NumberFormat('es-ES').format(number)
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'ok':
    case 'activo':
    case 'habilitado':
    case 'completado':
      return 'text-green-600 bg-green-100'
    case 'fail':
    case 'error':
    case 'inactivo':
    case 'deshabilitado':
    case 'cancelado':
      return 'text-red-600 bg-red-100'
    case 'pendiente':
    case 'procesando':
      return 'text-yellow-600 bg-yellow-100'
    default:
      return 'text-gray-600 bg-gray-100'
  }
}

export function getTipoMovimientoColor(tipo: string): string {
  switch (tipo) {
    case 'ENTRADA':
      return 'text-green-600 bg-green-100'
    case 'EGRESO':
      return 'text-red-600 bg-red-100'
    default:
      return 'text-gray-600 bg-gray-100'
  }
}
