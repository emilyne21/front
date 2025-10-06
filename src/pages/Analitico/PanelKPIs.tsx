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
  kpiFillRate, 
  topQuiebres, 
  kpiCobertura 
} from '../../api/analitico'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts'
import { 
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  Calendar,
  RefreshCw,
  Database
} from 'lucide-react'
import { formatDate, formatNumber } from '../../lib/utils'
import type { AnaliticoFilters } from '../../types'

// COLORS constant removed as it's not used

export const PanelKPIs: React.FC = () => {
  const [filters, setFilters] = useState<AnaliticoFilters>({
    distrito: '',
    desde: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    hasta: new Date().toISOString().split('T')[0],
    limite: 20
  })

  // Fetch all analytics data
  const { data: stockoutData, isLoading: loadingStockout, error: errorStockout } = useQuery({
    queryKey: ['kpi-stockout', filters],
    queryFn: () => kpiStockout(filters)
  })

  const { data: fillRateData, isLoading: loadingFillRate, error: errorFillRate } = useQuery({
    queryKey: ['kpi-fillrate', filters],
    queryFn: () => kpiFillRate(filters)
  })

  const { data: quiebresData, isLoading: loadingQuiebres, error: errorQuiebres } = useQuery({
    queryKey: ['top-quiebres', filters],
    queryFn: () => topQuiebres(filters)
  })

  const { data: coberturaData, isLoading: loadingCobertura, error: errorCobertura } = useQuery({
    queryKey: ['kpi-cobertura'],
    queryFn: () => kpiCobertura()
  })

  const hasError = errorStockout || errorFillRate || errorQuiebres || errorCobertura
  const isLoading = loadingStockout || loadingFillRate || loadingQuiebres || loadingCobertura

  const handleRefresh = () => {
    // Trigger refetch by updating filters
    setFilters(prev => ({ ...prev }))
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="distrito">Distrito</Label>
                <Input
                  id="distrito"
                  value={filters.distrito || ''}
                  onChange={(e) => setFilters(prev => ({ ...prev, distrito: e.target.value || undefined }))}
                  placeholder="Filtrar por distrito"
                />
              </div>
              <div>
                <Label htmlFor="desde">Desde</Label>
                <Input
                  id="desde"
                  type="date"
                  value={filters.desde || ''}
                  onChange={(e) => setFilters(prev => ({ ...prev, desde: e.target.value || undefined }))}
                />
              </div>
              <div>
                <Label htmlFor="hasta">Hasta</Label>
                <Input
                  id="hasta"
                  type="date"
                  value={filters.hasta || ''}
                  onChange={(e) => setFilters(prev => ({ ...prev, hasta: e.target.value || undefined }))}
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

        {/* Fill Rate Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Fill Rate por Día</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingFillRate ? (
              <div className="h-64 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : errorFillRate ? (
              <div className="h-64 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Database className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>Datos no disponibles</p>
                </div>
              </div>
            ) : fillRateData && fillRateData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={fillRateData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="fecha" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="fill_rate" 
                    stroke="#8884d8" 
                    strokeWidth={2}
                    name="Fill Rate (%)"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>No hay datos de fill rate disponibles</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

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
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stockoutData.slice(0, 10)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="producto" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="stockout_dias" fill="#ff6b6b" name="Días de Stockout" />
                </BarChart>
              </ResponsiveContainer>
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

        {/* Top Quiebres */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Top Quiebres de Stock</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingQuiebres ? (
              <div className="h-64 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : errorQuiebres ? (
              <div className="h-64 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Database className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>Datos no disponibles</p>
                </div>
              </div>
            ) : quiebresData && quiebresData.length > 0 ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {quiebresData.slice(0, 6).map((item, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm truncate">{item.nombre}</h4>
                        <Badge variant="outline">{item.quiebres}</Badge>
                      </div>
                      <p className="text-xs text-gray-600 font-mono">{item.producto}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Último: {item.ultimo_quiebre ? formatDate(item.ultimo_quiebre) : 'N/A'}
                      </p>
                    </div>
                  ))}
                </div>
                
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={quiebresData.slice(0, 10)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="producto" />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="quiebres" fill="#8884d8" name="Quiebres" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>No hay datos de quiebres disponibles</p>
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
                        <h4 className="font-medium text-sm truncate">{item.nombre}</h4>
                        <Badge 
                          variant="outline"
                          className={
                            (item.dias_stock || 0) > 30 ? 'text-green-600' :
                            (item.dias_stock || 0) > 7 ? 'text-yellow-600' :
                            'text-red-600'
                          }
                        >
                          {item.dias_stock || 0} días
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 font-mono">{item.producto}</p>
                      <p className="text-xs text-gray-500">{item.distrito}</p>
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
