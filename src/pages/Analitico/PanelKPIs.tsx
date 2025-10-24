import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Page } from '../../components/common/Page'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert'
import { 
  kpiStockout, 
  kpiCobertura
} from '../../api/analitico'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts'
import { 
  BarChart3, 
  AlertTriangle, 
  Calendar,
  RefreshCw,
  Database
} from 'lucide-react'
import { formatNumber } from '../../lib/utils'
import type { IStockOutFilters, ICoberturaFilters } from '../../types/analytics'

// COLORS constant removed as it's not used

export const PanelKPIs: React.FC = () => {
  const [stockoutFilters, setStockoutFilters] = useState<IStockOutFilters>({
    distrito: '',
    page: 1,
    limit: 20
  })
  
  const [coberturaFilters, setCoberturaFilters] = useState<ICoberturaFilters>({
    page: 1,
    limit: 20
  })

  // Fetch all analytics data
  const { data: stockoutResponse, isLoading: loadingStockout, error: errorStockout } = useQuery({
    queryKey: ['kpi-stockout', stockoutFilters],
    queryFn: () => kpiStockout(stockoutFilters)
  })

  const { data: coberturaResponse, isLoading: loadingCobertura, error: errorCobertura } = useQuery({
    queryKey: ['kpi-cobertura', coberturaFilters],
    queryFn: () => kpiCobertura(coberturaFilters)
  })

  const stockoutData = stockoutResponse?.data || []
  const coberturaData = coberturaResponse?.data || []

  const hasError = errorStockout || errorCobertura
  const isLoading = loadingStockout || loadingCobertura

  const handleRefresh = () => {
    // Trigger refetch by updating filters
    setStockoutFilters(prev => ({ ...prev }))
    setCoberturaFilters(prev => ({ ...prev }))
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded shadow-lg">
          <p className="font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {formatNumber(entry.value)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <Page 
      title="Panel de KPIs Analíticos" 
      description="Métricas y análisis del sistema de inventario"
    >
      <div className="space-y-6">
        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5" />
                <span>Filtros de Análisis</span>
              </span>
              <Button onClick={handleRefresh} disabled={isLoading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                Actualizar
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="distrito">Distrito</Label>
                <Input
                  id="distrito"
                  value={stockoutFilters.distrito || ''}
                  onChange={(e) => setStockoutFilters(prev => ({ ...prev, distrito: e.target.value || undefined }))}
                  placeholder="Filtrar por distrito"
                />
              </div>
              <div>
                <Label htmlFor="producto">Producto</Label>
                <Input
                  id="producto"
                  value={stockoutFilters.producto || ''}
                  onChange={(e) => setStockoutFilters(prev => ({ ...prev, producto: e.target.value || undefined }))}
                  placeholder="Filtrar por producto"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Error State */}
        {hasError && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error en los datos analíticos</AlertTitle>
            <AlertDescription>
              No se pudieron cargar algunos datos analíticos. Esto puede deberse a que el bucket de Athena no está configurado.
              <br />
              <strong>Configuración requerida:</strong> Bucket ATHENA_OUTPUT en AWS
            </AlertDescription>
          </Alert>
        )}


        {/* Stockout Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Análisis de Stockout</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingStockout ? (
              <div className="h-64 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : errorStockout ? (
              <div className="h-64 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Database className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>Datos no disponibles</p>
                </div>
              </div>
            ) : stockoutData && stockoutData.length > 0 ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stockoutData.slice(0, 6).map((item, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm truncate">{item.nombre_producto}</h4>
                        <Badge 
                          variant="outline"
                          className={item.en_alerta ? 'text-red-600' : 'text-yellow-600'}
                        >
                          {item.stock_total_distrito} unidades
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 font-mono">{item.id_producto}</p>
                      <p className="text-xs text-gray-500">{item.distrito}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Umbral: {item.umbral_reposicion}
                      </p>
                    </div>
                  ))}
                </div>
                
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={stockoutData.slice(0, 10)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="id_producto" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="stock_total_distrito" fill="#ff6b6b" name="Stock Total" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <AlertTriangle className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>No hay datos de stockout disponibles</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>


        {/* Cobertura de Stock */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Cobertura de Stock (Días)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingCobertura ? (
              <div className="h-64 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : errorCobertura ? (
              <div className="h-64 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Database className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>Datos no disponibles</p>
                </div>
              </div>
            ) : coberturaData && coberturaData.length > 0 ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {coberturaData.slice(0, 9).map((item, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm truncate">{item.nombre_producto}</h4>
                        <Badge 
                          variant="outline"
                          className={
                            (item.dias_cobertura_estimados || 0) > 30 ? 'text-green-600' :
                            (item.dias_cobertura_estimados || 0) > 7 ? 'text-yellow-600' :
                            'text-red-600'
                          }
                        >
                          {item.dias_cobertura_estimados || 0} días
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 font-mono">{item.id_producto}</p>
                      <p className="text-xs text-gray-500">{item.nombre_sucursal}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Stock: {item.stock_actual} | Demanda: {item.demanda_promedio_diaria || 'N/A'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Calendar className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>No hay datos de cobertura disponibles</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Page>
  )
}
