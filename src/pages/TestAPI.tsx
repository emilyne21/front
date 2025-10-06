import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { getHealth as getInventarioHealth } from '../api/inventario'
import { health as getRecetasHealth } from '../api/recetas'
import { health as getCatalogoHealth } from '../api/catalogo'
import { health as getOrquestadorHealth } from '../api/orquestador'
import { health as getAnaliticoHealth } from '../api/analitico'

export const TestAPI: React.FC = () => {
  const [testResults, setTestResults] = useState<any[]>([])

  const { data: inventarioHealth, isLoading: inventarioLoading } = useQuery({
    queryKey: ['test', 'inventario'],
    queryFn: getInventarioHealth,
    retry: false,
  })

  const { data: recetasHealth, isLoading: recetasLoading } = useQuery({
    queryKey: ['test', 'recetas'],
    queryFn: getRecetasHealth,
    retry: false,
  })

  const { data: catalogoHealth, isLoading: catalogoLoading } = useQuery({
    queryKey: ['test', 'catalogo'],
    queryFn: getCatalogoHealth,
    retry: false,
  })

  const { data: orquestadorHealth, isLoading: orquestadorLoading } = useQuery({
    queryKey: ['test', 'orquestador'],
    queryFn: getOrquestadorHealth,
    retry: false,
  })

  const { data: analiticoHealth, isLoading: analiticoLoading } = useQuery({
    queryKey: ['test', 'analitico'],
    queryFn: getAnaliticoHealth,
    retry: false,
  })

  const testDirectAPI = async () => {
    const results = []
    
    try {
      console.log('🧪 Testing direct API calls...')
      
      // Test Inventario
      try {
        const response = await fetch('http://98.88.58.7:8082/inventario/healthz')
        const data = await response.json()
        results.push({ service: 'Inventario', status: 'success', data })
      } catch (error) {
        results.push({ service: 'Inventario', status: 'error', error: (error as Error).message })
      }

      // Test Catálogo
      try {
        const response = await fetch('http://98.88.58.7:8084/catalogo/healthz')
        const data = await response.json()
        results.push({ service: 'Catálogo', status: 'success', data })
      } catch (error) {
        results.push({ service: 'Catálogo', status: 'error', error: (error as Error).message })
      }

      // Test Recetas
      try {
        const response = await fetch('http://98.88.58.7:8083/recetas/healthz')
        const data = await response.json()
        results.push({ service: 'Recetas', status: 'success', data })
      } catch (error) {
        results.push({ service: 'Recetas', status: 'error', error: (error as Error).message })
      }

      // Test Orquestador
      try {
        const response = await fetch('http://98.88.58.7:8085/orquestador/healthz')
        const data = await response.json()
        results.push({ service: 'Orquestador', status: 'success', data })
      } catch (error) {
        results.push({ service: 'Orquestador', status: 'error', error: (error as Error).message })
      }

      // Test Analítico
      try {
        const response = await fetch('http://98.88.58.7:8086/analitico/healthz')
        const data = await response.json()
        results.push({ service: 'Analítico', status: 'success', data })
      } catch (error) {
        results.push({ service: 'Analítico', status: 'error', error: (error as Error).message })
      }

    } catch (error) {
      console.error('Test error:', error)
    }

    setTestResults(results)
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Test de API</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Estado de Servicios (React Query)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${inventarioLoading ? 'bg-yellow-500' : inventarioHealth ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <p className="text-sm">Inventario</p>
              <p className="text-xs text-gray-500">{inventarioLoading ? 'Cargando...' : (inventarioHealth as any)?.status || 'Error'}</p>
            </div>
            
            <div className="text-center">
              <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${recetasLoading ? 'bg-yellow-500' : recetasHealth ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <p className="text-sm">Recetas</p>
              <p className="text-xs text-gray-500">{recetasLoading ? 'Cargando...' : (recetasHealth as any)?.status || 'Error'}</p>
            </div>
            
            <div className="text-center">
              <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${catalogoLoading ? 'bg-yellow-500' : catalogoHealth ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <p className="text-sm">Catálogo</p>
              <p className="text-xs text-gray-500">{catalogoLoading ? 'Cargando...' : (catalogoHealth as any)?.status || 'Error'}</p>
            </div>
            
            <div className="text-center">
              <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${orquestadorLoading ? 'bg-yellow-500' : orquestadorHealth ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <p className="text-sm">Orquestador</p>
              <p className="text-xs text-gray-500">{orquestadorLoading ? 'Cargando...' : (orquestadorHealth as any)?.status || 'Error'}</p>
            </div>
            
            <div className="text-center">
              <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${analiticoLoading ? 'bg-yellow-500' : analiticoHealth ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <p className="text-sm">Analítico</p>
              <p className="text-xs text-gray-500">{analiticoLoading ? 'Cargando...' : (analiticoHealth as any)?.status || 'Error'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Test Directo con Fetch</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={testDirectAPI} className="mb-4">
            Ejecutar Test Directo
          </Button>
          
          {testResults.length > 0 && (
            <div className="space-y-2">
              {testResults.map((result, index) => (
                <div key={index} className={`p-3 rounded border ${result.status === 'success' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{result.service}</span>
                    <span className={`text-sm ${result.status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                      {result.status === 'success' ? '✅ OK' : '❌ Error'}
                    </span>
                  </div>
                  {result.status === 'success' ? (
                    <pre className="text-xs mt-1 text-gray-600">{JSON.stringify(result.data, null, 2)}</pre>
                  ) : (
                    <p className="text-xs mt-1 text-red-600">{result.error}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Información de Debug</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p><strong>API Base URL:</strong> {import.meta.env.VITE_API_BASE_URL}</p>
            <p><strong>Navegador:</strong> {navigator.userAgent}</p>
            <p><strong>URL Actual:</strong> {window.location.href}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
