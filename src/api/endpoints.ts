// ALB Base URL - All microservices are behind the ALB
export const ALB_BASE_URL = 'http://lb-prod-662633078.us-east-1.elb.amazonaws.com'

// Service paths (ALB routes these to appropriate target groups)
export const SERVICE_PATHS = {
  INVENTARIO: '/inventario',
  RECETAS: '/recetas',
  CATALOGO: '/catalogo',
  ORQUESTADOR: '/orquestador',
  ANALITICO: '/analitico',
} as const

// Health check endpoints via ALB
export const HEALTH_ENDPOINTS = {
  INVENTARIO: `${ALB_BASE_URL}/inventario/healthz`,
  RECETAS: `${ALB_BASE_URL}/recetas/healthz`,
  CATALOGO: `${ALB_BASE_URL}/catalogo/healthz`,
  ORQUESTADOR: `${ALB_BASE_URL}/orquestador/healthz`,
  ANALITICO: `${ALB_BASE_URL}/analitico/healthz`,
} as const

// Legacy endpoints for backward compatibility (deprecated)
export const ENDPOINTS = {
  INVENTARIO: `${ALB_BASE_URL}/inventario`,
  RECETAS: `${ALB_BASE_URL}/recetas`,
  CATALOGO: `${ALB_BASE_URL}/catalogo`,
  ORQUESTADOR: `${ALB_BASE_URL}/orquestador`,
  ANALITICO: `${ALB_BASE_URL}/analitico`,
} as const
