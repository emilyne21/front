import axios, { AxiosError, type AxiosResponse } from 'axios'
import { toast } from 'sonner'

// Create axios instance with base configuration
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 10000,
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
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
api.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log('✅ API Response:', response.config.url, response.status)
    return response
  },
  (error: AxiosError) => {
    console.error('❌ API Error:', error.config?.url, error.message)
    
    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      const status = error.response.status
      const message = getErrorMessage(error)
      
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
    
    return Promise.reject(error)
  }
)

function getErrorMessage(error: AxiosError): string {
  if (error.response?.data) {
    const data = error.response.data as any
    return data.message || data.error || 'Error desconocido'
  }
  return error.message || 'Error desconocido'
}

export default api
