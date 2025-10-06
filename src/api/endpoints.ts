// Endpoints configuration for direct port access
export const ENDPOINTS = {
  INVENTARIO: 'http://98.88.58.7:8082',
  RECETAS: 'http://98.88.58.7:8083',
  CATALOGO: 'http://98.88.58.7:8084',
  ORQUESTADOR: 'http://98.88.58.7:8085',
  ANALITICO: 'http://98.88.58.7:8086', // Assuming port 8086 for analitico
} as const

// Health check endpoints
export const HEALTH_ENDPOINTS = {
  INVENTARIO: `${ENDPOINTS.INVENTARIO}/inventario/healthz`,
  RECETAS: `${ENDPOINTS.RECETAS}/recetas/healthz`,
  CATALOGO: `${ENDPOINTS.CATALOGO}/catalogo/healthz`,
  ORQUESTADOR: `${ENDPOINTS.ORQUESTADOR}/orquestador/healthz`,
  ANALITICO: `${ENDPOINTS.ANALITICO}/analitico/healthz`,
} as const
