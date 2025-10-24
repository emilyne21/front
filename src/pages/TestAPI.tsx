import React, { useState } from 'react'
import { Page } from '../components/common/Page'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { CheckCircle, XCircle, Loader2, RefreshCw } from 'lucide-react'
import { http } from '../services/http'

interface TestResult {
  service: string
  status: 'loading' | 'success' | 'error'
  data?: any
  error?: string
  responseTime?: number
}

export const TestAPI: React.FC = () => {
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const testEndpoints = [
    {
      name: 'Analytics Health',
      url: '/analitico/healthz',
      method: 'GET'
    },
    {
      name: 'Inventory Sucursales',
      url: '/inventario/sucursales',
      method: 'GET'
    },
    {
      name: 'Catalog Productos',
      url: '/catalogo/productos?tamano_pagina=3&pagina=1',
      method: 'GET'
    },
    {
      name: 'Analytics Stockout',
      url: '/analitico/kpi/stockout?page=1&limit=3',
      method: 'GET'
    },
    {
      name: 'Orchestrator Disponibilidad',
      url: '/orquestador/disponibilidad?distrito=MIRAFLORES&stock_minimo=1',
      method: 'GET'
    },
    {
      name: 'Recipes List',
      url: '/recetas',
      method: 'GET'
    }
  ]

  const runTests = async () => {
    setIsRunning(true)
    setTestResults([])

    for (const endpoint of testEndpoints) {
      const startTime = Date.now()
      
      // Add loading state
      setTestResults(prev => [...prev, {
        service: endpoint.name,
        status: 'loading'
      }])

      try {
        let response
        if (endpoint.method === 'GET') {
          response = await http.get(endpoint.url)
        } else {
          response = await http.post(endpoint.url)
        }

        const responseTime = Date.now() - startTime

        setTestResults(prev => prev.map(result => 
          result.service === endpoint.name 
            ? { ...result, status: 'success', data: response.data, responseTime }
            : result
        ))
      } catch (error) {
        const responseTime = Date.now() - startTime
        setTestResults(prev => prev.map(result => 
          result.service === endpoint.name 
            ? { 
                ...result, 
                status: 'error', 
                error: error instanceof Error ? error.message : 'Unknown error',
                responseTime 
              }
            : result
        ))
      }

      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    setIsRunning(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'loading':
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'loading':
        return 'bg-blue-100 text-blue-800'
      case 'success':
        return 'bg-green-100 text-green-800'
      case 'error':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'loading':
        return 'Loading...'
      case 'success':
        return 'Success'
      case 'error':
        return 'Error'
      default:
        return 'Unknown'
    }
  }

  return (
    <Page 
      title="API Connectivity Test" 
      description="Test connection to all microservices via ALB using our HTTP client"
    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>ALB Endpoint Tests (via HTTP Client)</span>
              <Button 
                onClick={runTests} 
                disabled={isRunning}
                className="flex items-center space-x-2"
              >
                <RefreshCw className={`h-4 w-4 ${isRunning ? 'animate-spin' : ''}`} />
                <span>{isRunning ? 'Testing...' : 'Run Tests'}</span>
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {testResults.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  Click "Run Tests" to test ALB connectivity using our HTTP client
                </div>
              ) : (
                testResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(result.status)}
                      <div>
                        <h3 className="font-medium">{result.service}</h3>
                        <p className="text-sm text-gray-600">
                          {result.status === 'loading' && 'Testing connection...'}
                          {result.status === 'success' && `Connected - ${result.responseTime}ms`}
                          {result.status === 'error' && `Error: ${result.error}`}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(result.status)}>
                      {getStatusText(result.status)}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Raw Data Display */}
        {testResults.some(result => result.status === 'success') && (
          <Card>
            <CardHeader>
              <CardTitle>Raw Response Data</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {testResults
                  .filter(result => result.status === 'success')
                  .map((result, index) => (
                    <div key={index} className="border rounded p-4">
                      <h4 className="font-medium mb-2">{result.service}</h4>
                      <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto max-h-40">
                        {JSON.stringify(result.data, null, 2)}
                      </pre>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Error Details */}
        {testResults.some(result => result.status === 'error') && (
          <Card>
            <CardHeader>
              <CardTitle>Error Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {testResults
                  .filter(result => result.status === 'error')
                  .map((result, index) => (
                    <div key={index} className="border rounded p-4 bg-red-50">
                      <h4 className="font-medium text-red-800 mb-2">{result.service}</h4>
                      <p className="text-sm text-red-600">{result.error}</p>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Service Layer Test */}
        <Card>
          <CardHeader>
            <CardTitle>Service Layer Test</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-gray-600 space-y-2">
              <p><strong>Base URL:</strong> http://lb-prod-662633078.us-east-1.elb.amazonaws.com</p>
              <p><strong>Timeout:</strong> 10 seconds</p>
              <p><strong>Headers:</strong> Content-Type: application/json</p>
              <p><strong>Error Handling:</strong> Normalized error messages from backend</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}