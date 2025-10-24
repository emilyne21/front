import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useLocation } from 'react-router-dom'
import { Page } from '../../components/common/Page'
// DataTable and SearchBar not used in this component
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'
import { Input } from '../../components/ui/input'
import { Label } from '../../components/ui/label'
import { Button } from '../../components/ui/button'
import { getDisponibilidad } from '../../services/orchestratorApi'
import { Search, Package, MapPin, TrendingUp, AlertTriangle } from 'lucide-react'
import { formatNumber } from '../../lib/utils'
import type { IDisponibilidadFilters, IDisponibilidadItem } from '../../types/orchestrator'

export const Disponibilidad: React.FC = () => {
  const location = useLocation()
  const [filters, setFilters] = useState<IDisponibilidadFilters>({
    producto: location.state?.producto || '',
    keyword: '',
    distrito: '',
    stock_minimo: 1
  })

  // Fetch disponibilidad
  const { data: disponibilidadResponse, isLoading, error } = useQuery({
    queryKey: ['disponibilidad', filters],
    queryFn: () => getDisponibilidad(filters),
    enabled: !!(filters.producto || filters.keyword || filters.distrito)
  })

  const disponibilidadData = disponibilidadResponse?.items || []

  const handleSearch = () => {
    // Trigger refetch by updating a dummy state
    setFilters(prev => ({ ...prev }))
  }

  const getStockStatus = (stock: number, stockMinimo: number) => {
    if (stock === 0) return { status: 'out', color: 'text-red-600 bg-red-100', icon: AlertTriangle }
    if (stock < stockMinimo) return { status: 'low', color: 'text-yellow-600 bg-yellow-100', icon: AlertTriangle }
    return { status: 'ok', color: 'text-green-600 bg-green-100', icon: TrendingUp }
  }

  const getTotalStock = (item: IDisponibilidadItem) => {
    return item.sucursales.reduce((total, suc) => total + suc.stock_actual, 0)
  }

  const getSucursalesConStock = (item: IDisponibilidadItem) => {
    return item.sucursales.filter(suc => suc.stock_actual > 0).length
  }

  return (
    <Page 
      title="Consulta de Disponibilidad" 
      description="Verificar disponibilidad de productos en las sucursales"
    >
      <div className="space-y-6">
        {/* Search Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-5 w-5" />
              <span>Filtros de Búsqueda</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="producto">ID Producto</Label>
                  <Input
                    id="producto"
                    value={filters.producto || ''}
                    onChange={(e) => setFilters(prev => ({ ...prev, producto: e.target.value }))}
                    placeholder="ID específico del producto"
                  />
                </div>

                <div>
                  <Label htmlFor="keyword">Búsqueda por Texto</Label>
                  <Input
                    id="keyword"
                    value={filters.keyword || ''}
                    onChange={(e) => setFilters(prev => ({ ...prev, keyword: e.target.value }))}
                    placeholder="Buscar por nombre de producto"
                  />
                </div>

                <div>
                  <Label htmlFor="distrito">Distrito</Label>
                  <Input
                    id="distrito"
                    value={filters.distrito || ''}
                    onChange={(e) => setFilters(prev => ({ ...prev, distrito: e.target.value }))}
                    placeholder="Filtrar por distrito"
                  />
                </div>

                <div>
                  <Label htmlFor="stock_minimo">Stock Mínimo</Label>
                  <Input
                    id="stock_minimo"
                    type="number"
                    min="0"
                    value={filters.stock_minimo || 1}
                    onChange={(e) => setFilters(prev => ({ ...prev, stock_minimo: Number(e.target.value) }))}
                    placeholder="Stock mínimo requerido"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSearch} className="w-full md:w-auto">
                  <Search className="h-4 w-4 mr-2" />
                  Buscar Disponibilidad
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {disponibilidadData && disponibilidadData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>
                Resultados de Disponibilidad ({disponibilidadData.length} productos)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {disponibilidadData.map((item, index) => {
                  const totalStock = getTotalStock(item)
                  const sucursalesConStock = getSucursalesConStock(item)
                  const stockStatus = getStockStatus(totalStock, filters.stock_minimo || 1)
                  const StatusIcon = stockStatus.icon

                  return (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Package className="h-5 w-5 text-gray-500" />
                          <div>
                            <h3 className="font-medium text-lg">{item.producto.nombre}</h3>
                            <p className="text-sm text-gray-600 font-mono">ID: {item.producto._id}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <StatusIcon className="h-5 w-5" />
                          <Badge className={stockStatus.color}>
                            {stockStatus.status === 'out' ? 'Sin Stock' : 
                             stockStatus.status === 'low' ? 'Stock Bajo' : 'Disponible'}
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <div className="text-2xl font-bold text-blue-600">{formatNumber(totalStock)}</div>
                          <div className="text-sm text-gray-600">Stock Total</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <div className="text-2xl font-bold text-green-600">{sucursalesConStock}</div>
                          <div className="text-sm text-gray-600">Sucursales con Stock</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded">
                          <div className="text-2xl font-bold text-purple-600">{item.sucursales.length}</div>
                          <div className="text-sm text-gray-600">Total Sucursales</div>
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-2">Sucursal</th>
                              <th className="text-right py-2">Stock</th>
                              <th className="text-center py-2">Estado</th>
                            </tr>
                          </thead>
                          <tbody>
                            {item.sucursales.map((sucursal, sucIndex) => {
                              const sucStockStatus = getStockStatus(sucursal.stock_actual, filters.stock_minimo || 1)
                              const SucStatusIcon = sucStockStatus.icon
                              
                              return (
                                <tr key={sucIndex} className="border-b">
                                  <td className="py-2">
                                    <div className="flex items-center space-x-2">
                                      <MapPin className="h-4 w-4 text-gray-400" />
                                      <span>Sucursal {sucursal.id_sucursal}</span>
                                    </div>
                                  </td>
                                  <td className="text-right py-2 font-mono">
                                    {formatNumber(sucursal.stock_actual)}
                                  </td>
                                  <td className="text-center py-2">
                                    <Badge className={sucStockStatus.color} variant="outline">
                                      <SucStatusIcon className="h-3 w-3 mr-1" />
                                      {sucStockStatus.status === 'out' ? 'Sin Stock' : 
                                       sucStockStatus.status === 'low' ? 'Bajo' : 'OK'}
                                    </Badge>
                                  </td>
                                </tr>
                              )
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* No Results */}
        {disponibilidadData && disponibilidadData.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron productos</h3>
              <p className="text-gray-600">
                No hay productos disponibles con los criterios de búsqueda especificados.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Loading State */}
        {isLoading && (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Buscando disponibilidad...</p>
            </CardContent>
          </Card>
        )}

        {/* Error State */}
        {error && (
          <Card>
            <CardContent className="p-8 text-center">
              <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-red-300" />
              <h3 className="text-lg font-medium text-red-900 mb-2">Error en la búsqueda</h3>
              <p className="text-red-600">
                No se pudo obtener la información de disponibilidad. Intente nuevamente.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Instructions */}
        {!disponibilidadData && !isLoading && !error && (
          <Card>
            <CardContent className="p-8 text-center">
              <Search className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Consulta de Disponibilidad</h3>
              <p className="text-gray-600 mb-4">
                Use los filtros de arriba para buscar la disponibilidad de productos en las sucursales.
              </p>
              <div className="text-sm text-gray-500 space-y-1">
                <p>• Busque por ID específico de producto</p>
                <p>• O busque por nombre de producto</p>
                <p>• Filtre por distrito si es necesario</p>
                <p>• Establezca un stock mínimo requerido</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Page>
  )
}
