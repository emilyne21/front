import axios, { AxiosError, type AxiosResponse } from 'axios'
import { toast } from 'sonner'

// Create axios instance with ALB base URL
export const http = axios.create({
  baseURL: 'http://lb-prod-662633078.us-east-1.elb.amazonaws.com',
  timeout: 10000,
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
http.interceptors.request.use(
  (config) => {
    console.log('🚀 API Request:', config.method?.toUpperCase(), config.url)
    return config
  },
  (error) => {
    console.error('❌ Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
http.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log('✅ API Response:', response.config.url, response.status)
    return response
  },
  (error: AxiosError) => {
    console.error('❌ API Error:', error.config?.url, error.message)
    
    // Normalize error messages according to specifications
    const responseData = error?.response?.data as any
    const message = 
      responseData?.detail ||
      responseData?.message ||
      error?.message ||
      'Network error'
    
    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      const status = error.response.status
      
      console.error(`Server Error ${status}:`, message)
      
      // Only show critical errors as toasts
      if (status >= 500) {
        toast.error(`Error del servidor: ${message}`)
      }
    } else if (error.request) {
      // Network error
      console.error('Network Error:', error.request)
      toast.error('Error de conexión. Verifique su conexión a internet.')
    } else {
      // Other error
      console.error('Request Error:', error.message)
      toast.error('Error inesperado. Intente nuevamente.')
    }
    
    return Promise.reject(new Error(message))
  }
)

// Helper function for base paths
export const withBase = (base: string) => (path = '') =>
  `${base.replace(/\/+$/, '')}${path ? `/${path.replace(/^\/+/, '')}` : ''}`

// Keep the old api export for backward compatibility during transition
export const api = http

export default http
